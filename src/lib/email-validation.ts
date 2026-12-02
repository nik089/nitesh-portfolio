/**
 * Email checks for the contact form. Shared by the browser (instant feedback)
 * and /api/validate-email (authoritative check, adds a DNS mail-server lookup).
 */

export type EmailCheck =
  | { ok: true; email: string }
  | { ok: false; reason: string; suggestion?: string };

// Practical RFC 5322 subset: local part, then a domain with a 2+ letter TLD.
const EMAIL_RE =
  /^[a-z0-9](?:[a-z0-9._%+-]{0,62}[a-z0-9])?@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/;

/** Throwaway / temporary inbox services. Messages from these are rejected. */
export const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com", "mailinator.net", "10minutemail.com", "10minutemail.net", "temp-mail.org", "tempmail.com",
  "tempmail.net", "tempmailo.com", "temp-mail.io", "tempmail.dev", "guerrillamail.com", "guerrillamail.net",
  "guerrillamail.org", "guerrillamailblock.com", "sharklasers.com", "grr.la", "yopmail.com", "yopmail.net",
  "yopmail.fr", "throwawaymail.com", "trashmail.com", "trashmail.net", "trashmail.de", "getnada.com", "nada.email",
  "maildrop.cc", "dispostable.com", "fakeinbox.com", "fakemail.net", "mintemail.com", "mohmal.com", "emailondeck.com",
  "mailnesia.com", "mailcatch.com", "spamgourmet.com", "spam4.me", "mytemp.email", "tempinbox.com", "tempr.email",
  "discard.email", "burnermail.io", "moakt.com", "mailpoof.com", "inboxkitten.com", "1secmail.com", "1secmail.net",
  "1secmail.org", "emailfake.com", "fake-mail.net", "crazymailing.com", "tmail.ws", "tmpmail.org", "tmpmail.net",
  "minuteinbox.com", "byom.de", "harakirimail.com", "mailforspam.com", "spambox.us", "33mail.com", "mvrht.net",
  "dropmail.me", "emltmp.com", "linshiyouxiang.net", "example.com", "example.org", "example.net", "test.com",
]);

/** Common misspellings of big providers → the intended domain. */
const TYPO_FIXES: Record<string, string> = {
  "gmial.com": "gmail.com", "gmai.com": "gmail.com", "gmal.com": "gmail.com", "gamil.com": "gmail.com",
  "gmail.co": "gmail.com", "gmail.con": "gmail.com", "gmail.cm": "gmail.com", "gmaill.com": "gmail.com",
  "gnail.com": "gmail.com", "gmail.in": "gmail.com", "gmali.com": "gmail.com",
  "hotmial.com": "hotmail.com", "hotmai.com": "hotmail.com", "hotmail.co": "hotmail.com", "hotmal.com": "hotmail.com",
  "outlok.com": "outlook.com", "outloo.com": "outlook.com", "outlook.co": "outlook.com", "outllok.com": "outlook.com",
  "yaho.com": "yahoo.com", "yahooo.com": "yahoo.com", "yahoo.co": "yahoo.com", "yhoo.com": "yahoo.com",
  "icloud.co": "icloud.com", "iclod.com": "icloud.com", "redifmail.com": "rediffmail.com",
};

export function normalizeEmail(raw: string) {
  return raw.trim().toLowerCase();
}

/** Format, typo and disposable-domain checks (no network). */
export function checkEmailSyntax(raw: string): EmailCheck {
  const email = normalizeEmail(raw);
  if (!email) return { ok: false, reason: "Please enter your email address." };
  if (email.length > 254 || !EMAIL_RE.test(email) || email.includes("..")) {
    return { ok: false, reason: "That doesn't look like a valid email address." };
  }

  const [local, domain] = email.split("@");
  const fixed = TYPO_FIXES[domain];
  if (fixed) {
    return { ok: false, reason: "This email domain looks mistyped.", suggestion: `${local}@${fixed}` };
  }

  const parts = domain.split(".");
  // also catch subdomains of disposable services, e.g. x.mailinator.com
  for (let i = 0; i < parts.length - 1; i++) {
    if (DISPOSABLE_DOMAINS.has(parts.slice(i).join("."))) {
      return { ok: false, reason: "Temporary or disposable email addresses aren't accepted. Please use your real email." };
    }
  }

  return { ok: true, email };
}
