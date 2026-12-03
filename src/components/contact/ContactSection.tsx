"use client";

import { useState, useEffect, useCallback } from "react";
import { m } from "framer-motion";
import { Check, Mail, MapPin, Send, Download, MessageCircle, AlertCircle, RefreshCw } from "lucide-react";
import { SiGithub as Github } from "react-icons/si";
import { FaLinkedin as Linkedin } from "react-icons/fa";
import { checkEmailSyntax } from "@/lib/email-validation";
import Toast, { type ToastData } from "@/components/ui/Toast";

type EmailStatus = "idle" | "checking" | "valid" | "invalid";

// Web3Forms access key — get yours free at https://web3forms.com
const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "YOUR_ACCESS_KEY_HERE";

export default function ContactSection() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<ToastData | null>(null);
  const showToast = (t: Omit<ToastData, "id">) => setToast({ ...t, id: Date.now() });
  const closeToast = useCallback(() => setToast(null), []);
  const [captchaInput, setCaptchaInput] = useState("");
  const [isCaptchaValid, setIsCaptchaValid] = useState(false);
  const [captchaError, setCaptchaError] = useState("");
  const [emailStatus, setEmailStatus] = useState<EmailStatus>("idle");
  const [emailError, setEmailError] = useState("");
  const [emailSuggestion, setEmailSuggestion] = useState("");

  /** Returns the cleaned email if it passes every check, otherwise null (and shows why). */
  const validateEmail = async (raw: string): Promise<string | null> => {
    setEmailSuggestion("");
    const local = checkEmailSyntax(raw);
    if (!local.ok) {
      setEmailStatus("invalid");
      setEmailError(local.reason);
      setEmailSuggestion(local.suggestion ?? "");
      return null;
    }
    setEmailStatus("checking");
    setEmailError("");
    try {
      const res = await fetch("/api/validate-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: local.email }),
      });
      const result = (await res.json()) as { ok: boolean; email?: string; reason?: string; suggestion?: string };
      if (!result.ok) {
        setEmailStatus("invalid");
        setEmailError(result.reason || "Please check your email address.");
        setEmailSuggestion(result.suggestion ?? "");
        return null;
      }
      setEmailStatus("valid");
      return result.email ?? local.email;
    } catch {
      // Validation service unreachable: the local checks already passed, so let a real person through.
      setEmailStatus("valid");
      return local.email;
    }
  };

  // Dynamically import and load captcha (canvas-based, needs DOM)
  useEffect(() => {
    import("react-simple-captcha").then(({ loadCaptchaEnginge }) => {
      loadCaptchaEnginge(6);
    });
  }, []);

  const handleCaptchaChange = (value: string) => {
    setCaptchaInput(value);
    setCaptchaError("");
    // Validate on-the-fly
    import("react-simple-captcha").then(({ validateCaptcha }) => {
      if (value.length >= 6) {
        const isValid = validateCaptcha(value, false);
        setIsCaptchaValid(isValid);
        if (!isValid && value.length >= 6) {
          setCaptchaError("CAPTCHA does not match. Try again.");
        }
      } else {
        setIsCaptchaValid(false);
      }
    });
  };

  const reloadCaptcha = () => {
    import("react-simple-captcha").then(({ loadCaptchaEnginge }) => {
      loadCaptchaEnginge(6);
      setCaptchaInput("");
      setIsCaptchaValid(false);
      setCaptchaError("");
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const checkedEmail = await validateEmail(formState.email);
    if (!checkedEmail) {
      setIsSubmitting(false);
      showToast({ type: "error", title: "Please check your email address", message: "Use a real email so I can reply to you." });
      document.getElementById("contact-email")?.focus();
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: formState.name,
          email: checkedEmail,
          message: formState.message,
          subject: `Portfolio Contact: ${formState.name}`,
          from_name: "Portfolio Contact Form",
        }),
      });

      const result = await response.json();

      if (result.success) {
        showToast({ type: "success", title: "Message sent!", message: "Thanks for reaching out. I'll get back to you soon." });
        setFormState({ name: "", email: "", message: "" });
        setEmailStatus("idle");
        reloadCaptcha();
      } else {
        showToast({
          type: "error",
          title: "Message not sent",
          message: "Something went wrong on my side. Please try again, or email me at nikyadav085@gmail.com.",
        });
      }
    } catch {
      // Fallback to mailto if Web3Forms API fails
      const mailtoUrl = `mailto:nikyadav085@gmail.com?subject=${encodeURIComponent(`Portfolio Contact from ${formState.name}`)}&body=${encodeURIComponent(`Name: ${formState.name}\nEmail: ${checkedEmail}\n\nMessage:\n${formState.message}`)}`;
      window.location.href = mailtoUrl;
      showToast({
        type: "info",
        title: "Opening your email app",
        message: "The form couldn't reach the server, so your message was moved into a new email for you to send.",
      });
    }

    setIsSubmitting(false);
  };

  const handleWhatsApp = () => {
    const message = formState.message
      ? `Hi Nitesh, I'm ${formState.name || "someone"}. ${formState.message}`
      : "Hi Nitesh, I visited your portfolio and would like to connect!";
    window.open(`https://wa.me/919457181747?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <section id="contact" className="px-4 py-14 sm:px-6 md:py-16">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-10">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="font-heading text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
            Let&apos;s Connect
          </h2>
          <p className="mt-4 text-base text-[var(--text-secondary)]">
            Hiring for a senior frontend role, or have a project in mind? I&apos;d love to hear from you.
          </p>
        </m.div>

        {/* Quick links */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a href="https://wa.me/919457181747?text=Hi%20Nitesh%2C%20I%20visited%20your%20portfolio!" target="_blank" rel="noreferrer"
            className="terminal-chip hover:border-[rgba(37,211,102,0.4)] hover:bg-[rgba(37,211,102,0.05)]">
            <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />WhatsApp
          </a>
          <a href="mailto:nikyadav085@gmail.com" className="terminal-chip hover:border-[rgba(0,212,255,0.3)]">
            <Mail className="h-3.5 w-3.5 text-[var(--primary)]" />nikyadav085@gmail.com
          </a>
          <a href="https://github.com/nik089" target="_blank" rel="noreferrer" className="terminal-chip hover:border-[rgba(0,212,255,0.3)]">
            <Github className="h-3.5 w-3.5 text-[var(--text-secondary)]" />GitHub
          </a>
          <a href="https://linkedin.com/in/niteshydv7" target="_blank" rel="noreferrer" className="terminal-chip hover:border-[rgba(0,119,181,0.3)]">
            <Linkedin className="h-3.5 w-3.5 text-[#0077b5]" />LinkedIn
          </a>
          <span className="terminal-chip">
            <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />Noida, India
          </span>
          <a href="/Nitesh_Yadav_Senior_Frontend_Developer.pdf" download="Nitesh_Yadav_Senior_Frontend_Developer.pdf" className="terminal-chip hover:border-[rgba(52,211,153,0.3)]">
            <Download className="h-3.5 w-3.5 text-[var(--accent)]" />Resume
          </a>
        </div>

        {/* Terminal Contact Form */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="terminal-window w-full"
        >
          <div className="terminal-header justify-between">
            <div className="flex items-center gap-2">
              <span className="terminal-dot bg-[#ff5f57]" />
              <span className="terminal-dot bg-[#febc2e]" />
              <span className="terminal-dot bg-[#28c840]" />
            </div>
            <span className="font-mono text-xs text-[var(--text-muted)]">Send a message</span>
            <span className="w-12" />
          </div>

          <form onSubmit={handleSubmit} className="relative z-10 space-y-5 px-5 py-6">

            <div>
              <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Name</label>
              <input
                type="text"
                required
                value={formState.name}
                onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                placeholder="your_name"
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--glass-panel)] px-4 py-3 font-mono text-sm text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-secondary)] focus:border-[rgba(0,212,255,0.3)]"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Email</label>
              <input
                id="contact-email"
                type="email"
                required
                autoComplete="email"
                value={formState.email}
                onChange={(e) => {
                  setFormState((s) => ({ ...s, email: e.target.value }));
                  if (emailStatus !== "idle") {
                    setEmailStatus("idle");
                    setEmailError("");
                    setEmailSuggestion("");
                  }
                }}
                onBlur={(e) => {
                  if (e.target.value.trim()) void validateEmail(e.target.value);
                }}
                aria-invalid={emailStatus === "invalid"}
                aria-describedby="contact-email-status"
                placeholder="your@email.com"
                className={`w-full rounded-lg border bg-[var(--glass-panel)] px-4 py-3 font-mono text-sm text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-secondary)] ${
                  emailStatus === "invalid"
                    ? "border-[#f87171] focus:border-[#f87171]"
                    : emailStatus === "valid"
                      ? "border-[rgba(52,211,153,0.5)] focus:border-[rgba(52,211,153,0.7)]"
                      : "border-[var(--border)] focus:border-[rgba(0,212,255,0.3)]"
                }`}
              />
              <div id="contact-email-status" aria-live="polite" className="mt-1.5 min-h-[1.25rem] text-xs">
                {emailStatus === "checking" && <span className="text-[var(--text-muted)]">Checking email…</span>}
                {emailStatus === "valid" && (
                  <span className="inline-flex items-center gap-1 text-[var(--accent)]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" /> Email looks good
                  </span>
                )}
                {emailStatus === "invalid" && (
                  <span className="inline-flex flex-wrap items-center gap-1 text-[#f87171]">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" /> {emailError}
                    {emailSuggestion && (
                      <button
                        type="button"
                        onClick={() => {
                          setFormState((s) => ({ ...s, email: emailSuggestion }));
                          void validateEmail(emailSuggestion);
                        }}
                        className="font-semibold text-[var(--primary)] underline underline-offset-2"
                      >
                        Use {emailSuggestion}?
                      </button>
                    )}
                  </span>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Message</label>
              <textarea
                required
                rows={5}
                value={formState.message}
                onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                placeholder="Tell me about your project..."
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--glass-panel)] px-4 py-3 font-mono text-sm text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-secondary)] focus:border-[rgba(0,212,255,0.3)] resize-none"
              />
            </div>

            {/* CAPTCHA */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Verify you&apos;re human</label>
              <div className="flex items-center gap-3">
                <div className="captcha-container rounded-lg border border-[var(--border)] bg-[var(--glass-panel-hover)] px-3 py-2 [&_canvas]:!rounded [&_canvas]:!bg-transparent" id="captcha-wrapper">
                  <div id="reload_href" style={{ display: "none" }} />
                  <canvas id="canv" width="200" height="50" />
                </div>
                <button
                  type="button"
                  onClick={reloadCaptcha}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--primary)] hover:border-[rgba(0,212,255,0.3)] transition-all"
                  title="Reload CAPTCHA"
                  aria-label="Reload CAPTCHA"
                >
                  <RefreshCw className="h-4 w-4" />
                </button>
              </div>
              <input
                type="text"
                value={captchaInput}
                onChange={(e) => handleCaptchaChange(e.target.value)}
                placeholder="type the captcha above"
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--glass-panel)] px-4 py-3 font-mono text-sm text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-secondary)] focus:border-[rgba(0,212,255,0.3)]"
              />
              {captchaError && (
                <p className="flex items-center gap-1 font-mono text-xs text-red-400">
                  <AlertCircle className="h-3 w-3" />{captchaError}
                </p>
              )}
              {isCaptchaValid && (
                <p className="flex items-center gap-1 font-mono text-xs text-[var(--accent)]">
                  <Check className="h-3 w-3" />CAPTCHA verified
                </p>
              )}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                disabled={isSubmitting || !isCaptchaValid || emailStatus === "invalid" || emailStatus === "checking"}
                className="magnetic-btn flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--primary)] to-[var(--primary-light)] px-6 py-3.5 text-sm font-semibold text-[var(--bg)] disabled:opacity-60"
              >
                {isSubmitting ? (
                  <><Send className="h-4 w-4 animate-pulse" />Sending...</>
                ) : (
                  <><Send className="h-4 w-4" />Send message</>
                )}
              </button>

              <button
                type="button"
                onClick={handleWhatsApp}
                className="magnetic-btn flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(37,211,102,0.2)]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </button>
            </div>
          </form>
        </m.div>
        <Toast toast={toast} onClose={closeToast} />
      </div>
    </section>
  );
}
