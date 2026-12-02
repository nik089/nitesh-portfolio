import { promises as dns } from "node:dns";
import { checkEmailSyntax } from "@/lib/email-validation";

// Server-side email check for the contact form: syntax + disposable list + the domain must accept mail (MX record).
export const runtime = "nodejs";

const DNS_TIMEOUT_MS = 4000;

function withTimeout<T>(p: Promise<T>, ms: number) {
  return Promise.race([p, new Promise<never>((_, reject) => setTimeout(() => reject(new Error("timeout")), ms))]);
}

// Fallback resolver for machines whose system DNS isn't reachable from Node (e.g. some VPN / local DNS setups).
const publicResolver = new dns.Resolver({ timeout: 3000, tries: 1 });
publicResolver.setServers(["1.1.1.1", "8.8.8.8"]);

type MxLookup = (domain: string) => Promise<{ exchange: string }[]>;

async function lookup(resolve: MxLookup, domain: string): Promise<"yes" | "no" | "unknown"> {
  try {
    const mx = await withTimeout(resolve(domain), DNS_TIMEOUT_MS);
    // A single "null MX" (exchange ".") means the domain explicitly accepts no mail (RFC 7505).
    const usable = mx.filter((r) => r.exchange && r.exchange !== ".");
    return usable.length > 0 ? "yes" : "no";
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code === "ENOTFOUND" || code === "ENODATA" || code === "EBADNAME") return "no";
    return "unknown"; // refused / timeout / server failure: resolver trouble, not an answer about the domain
  }
}

async function domainAcceptsMail(domain: string): Promise<"yes" | "no" | "unknown"> {
  const first = await lookup((d) => dns.resolveMx(d), domain);
  if (first !== "unknown") return first;
  // Only the domain name is sent to the public resolver, never the full email address.
  return lookup((d) => publicResolver.resolveMx(d), domain);
}

export async function POST(request: Request) {
  let email = "";
  try {
    const body = (await request.json()) as { email?: unknown };
    email = typeof body.email === "string" ? body.email : "";
  } catch {
    return Response.json({ ok: false, reason: "Invalid request." }, { status: 400 });
  }

  const syntax = checkEmailSyntax(email);
  if (!syntax.ok) return Response.json(syntax);

  const domain = syntax.email.split("@")[1];
  const mail = await domainAcceptsMail(domain);
  if (mail === "no") {
    return Response.json({ ok: false, reason: `“${domain}” can't receive email. Please check the address.` });
  }

  return Response.json({ ok: true, email: syntax.email });
}
