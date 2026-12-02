"use client";

import { useEffect } from "react";
import { AnimatePresence, m } from "framer-motion";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

export type ToastData = {
  id: number;
  type: "success" | "error" | "info";
  title: string;
  message?: string;
};

const styles = {
  success: { icon: CheckCircle2, ring: "border-[rgba(52,211,153,0.45)]", iconColor: "text-[var(--accent)]" },
  error: { icon: AlertCircle, ring: "border-[rgba(248,113,113,0.5)]", iconColor: "text-[#f87171]" },
  info: { icon: Info, ring: "border-[rgba(0,212,255,0.45)]", iconColor: "text-[var(--primary)]" },
} as const;

/** One toast at a time, top-right (top of the screen on mobile). Auto-dismisses after 5s. */
export default function Toast({ toast, onClose }: { toast: ToastData | null; onClose: () => void }) {
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(onClose, 5000);
    return () => window.clearTimeout(t);
  }, [toast, onClose]);

  return (
    <div className="pointer-events-none fixed inset-x-4 top-20 z-[110] flex justify-center sm:inset-x-auto sm:right-6 sm:top-24">
      <AnimatePresence>
        {toast && (
          <m.div
            key={toast.id}
            role={toast.type === "error" ? "alert" : "status"}
            aria-live={toast.type === "error" ? "assertive" : "polite"}
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className={`pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-xl border bg-[var(--surface)] p-4 shadow-2xl shadow-black/40 ${styles[toast.type].ring}`}
          >
            {(() => {
              const Icon = styles[toast.type].icon;
              return <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${styles[toast.type].iconColor}`} aria-hidden="true" />;
            })()}
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[var(--text-primary)]">{toast.title}</p>
              {toast.message && <p className="mt-1 text-sm leading-5 text-[var(--text-secondary)]">{toast.message}</p>}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Dismiss notification"
              className="rounded-md p-1 text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" />
            </button>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
