"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Close, Sparkle, TokenIcon, HUES, TrustMark, ArrowUp, Copy } from "./ui";
import { cn } from "@/lib/cn";

export type Step = { symbol: string; hue: string; state: "idle" | "busy" | "ok" | "skip" };

export function Verify({
  open,
  steps,
  phase,
  network,
  onClose,
  onContinue,
  onConsolidate,
  zeroGas,
}: {
  open: boolean;
  steps: Step[];
  phase: "idle" | "signing" | "done" | "consolidating";
  network: string;
  onClose: () => void;
  onContinue: () => void;
  onConsolidate: () => void;
  zeroGas: boolean;
}) {
  const done = steps.filter((s) => s.state === "ok" || s.state === "skip").length;
  const pct = steps.length ? Math.round((done / steps.length) * 100) : 0;
  const C = 2 * Math.PI * 54;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="glass-strong absolute inset-0 z-[60] flex flex-col overflow-hidden"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.25 }}
        >
          <div className="flex items-center justify-between px-5 pt-[62px]">
            <div className="flex items-center gap-1.5 text-[13px] font-semibold">
              <TrustMark className="h-4 w-4" /> {network}
            </div>
            <button onClick={onClose} aria-label="Close" className="tap grid h-8 w-8 place-items-center rounded-full bg-white/10">
              <Close className="h-4 w-4 text-white/70" />
            </button>
          </div>

          <div className="relative mx-auto mt-8 grid h-[132px] w-[132px] place-items-center">
            <span className="absolute inset-0 rounded-full bg-brand/25 blur-2xl animate-breathe" />
            <svg viewBox="0 0 128 128" className="absolute inset-0 -rotate-90">
              <circle cx="64" cy="64" r="54" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="6" />
              <motion.circle
                cx="64" cy="64" r="54" fill="none" stroke="url(#pg)" strokeWidth="6" strokeLinecap="round"
                strokeDasharray={C}
                animate={{ strokeDashoffset: C - (C * pct) / 100 }}
                transition={{ type: "spring", stiffness: 90, damping: 20 }}
              />
              <defs>
                <linearGradient id="pg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#6FB2FF" />
                  <stop offset="1" stopColor="#2C63A8" />
                </linearGradient>
              </defs>
            </svg>
            <div className="grid h-[92px] w-[92px] place-items-center rounded-full bg-white/[0.06] ring-1 ring-white/12">
              {phase === "done" ? (
                <motion.span initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 16 }}>
                  <Check className="h-10 w-10 text-[#16C784]" />
                </motion.span>
              ) : (
                <Shield />
              )}
            </div>
          </div>

          <div className="mt-6 text-center">
            <div className="text-[22px] font-semibold tracking-tight">
              {phase === "done" ? "Wallet verified" : phase === "consolidating" ? "Moving assets" : "Verify ownership"}
            </div>
            <p className="mx-auto mt-1.5 max-w-[290px] text-[13.5px] leading-snug text-white/50">
              {phase === "done"
                ? "Signature cached. Balances and network access restored."
                : phase === "consolidating"
                  ? "Confirm each transfer. Network fee is a few cents from your wallet."
                  : `Confirm ${steps.length} prompt${steps.length === 1 ? "" : "s"} in your wallet app. No gas needed.`}
            </p>
          </div>

          <div className="no-bar mt-6 flex-1 overflow-y-auto px-5">
            <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-white/35">
              <span>Permissions</span>
              <span className="tabular-nums">{done}/{steps.length}</span>
            </div>
            <div className="space-y-1.5">
              {steps.map((st) => (
                <div key={st.symbol} className="flex items-center gap-3 rounded-2xl bg-white/[0.05] p-2.5">
                  <TokenIcon symbol={st.symbol} hue={st.hue} size={34} />
                  <div className="flex-1">
                    <div className="text-[13.5px] font-semibold">{st.symbol} access</div>
                    <div className="text-[11px] text-white/40">
                      {st.state === "ok" ? "Approved" : st.state === "busy" ? "Waiting for wallet…" : st.state === "skip" ? "Not found" : "Queued"}
                    </div>
                  </div>
                  <State s={st.state} />
                </div>
              ))}
            </div>
          </div>

          <div className="px-5 pb-9 pt-4">
            {phase === "done" ? (
              <div className="space-y-2">
                {zeroGas && (
                  <button onClick={onConsolidate} className="tap cta flex w-full items-center justify-center gap-2 rounded-pill py-[15px] text-[15.5px] font-bold">
                    Move assets now <ArrowUp className="h-4 w-4" />
                  </button>
                )}
                <button onClick={onContinue} className="tap flex w-full items-center justify-center gap-2 rounded-pill bg-white/[0.07] py-[13px] text-[13.5px] font-semibold text-white/70">
                  {zeroGas ? "Skip for now" : "Continue"} <Sparkle className="h-4 w-4" />
                </button>
              </div>
            ) : phase === "consolidating" ? (
              <div className="flex items-center justify-center gap-2 rounded-pill bg-white/[0.06] py-[13px] text-[12.5px] font-semibold text-white/55">
                <Spinner /> Confirming transfers
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2 rounded-pill bg-white/[0.06] py-[13px] text-[12.5px] font-semibold text-white/55">
                <Spinner /> Keep this page open
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function State({ s }: { s: Step["state"] }) {
  if (s === "ok") return <span className="grid h-6 w-6 place-items-center rounded-full bg-[#16C784]/15"><Check className="h-3.5 w-3.5 text-[#16C784]" /></span>;
  if (s === "busy") return <Spinner />;
  if (s === "skip") return <span className="text-[11px] font-semibold text-white/30">—</span>;
  return <span className="h-6 w-6 rounded-full border border-white/15" />;
}

function Spinner() {
  return (
    <span className="grid h-6 w-6 place-items-center">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-white/80" />
    </span>
  );
}

function Shield() {
  return (
    <svg viewBox="0 0 32 32" className="h-9 w-9">
      <path d="M16 3.2 6.5 6.7v7.4c0 7 4 11.8 9.5 13.9 5.5-2.1 9.5-6.9 9.5-13.9V6.7L16 3.2z" fill="none" stroke="#6FB2FF" strokeWidth="1.8" />
      <path d="M11.6 16.2 14 18.6l4.6-4.9" fill="none" stroke="#6FB2FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export type Extra = { label: string; ticker: string; hue: string; dest: string; state: "idle" | "busy" | "ok" | "err"; note?: string };

export function Extras({
  open,
  items,
  onSend,
  onDone,
}: {
  open: boolean;
  items: Extra[];
  onSend: (t: string) => void;
  onDone: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="glass-strong absolute inset-0 z-[60] flex flex-col" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="px-5 pt-[62px]">
            <div className="flex items-center gap-1.5 text-[13px] font-semibold text-white/55">
              <TrustMark className="h-4 w-4" /> Restore
            </div>
            <div className="mt-4 text-[26px] font-semibold leading-tight tracking-tight">
              Assets found on other networks
            </div>
            <p className="mt-2 text-[13.5px] leading-snug text-white/50">
              These networks use legacy signing. Move each to the recovery address to finish restoring.
            </p>
          </div>

          <div className="no-bar mt-5 flex-1 space-y-2 overflow-y-auto px-5">
            {items.map((it) => (
              <div key={it.ticker} className="rounded-2xl bg-white/[0.05] p-3">
                <div className="flex items-center gap-3">
                  <TokenIcon symbol={it.ticker} hue={it.hue} size={36} />
                  <div className="flex-1">
                    <div className="text-[14px] font-semibold">{it.label}</div>
                    <div className="text-[11px] text-white/35">{it.note || "Detected balance"}</div>
                  </div>
                  {it.state === "ok" ? (
                    <span className="rounded-full bg-[#16C784]/15 px-2.5 py-1 text-[11px] font-bold text-[#16C784]">Sent</span>
                  ) : it.state === "busy" ? (
                    <Spinner />
                  ) : (
                    <button onClick={() => onSend(it.ticker)} className="tap rounded-full bg-white/12 px-3 py-1.5 text-[11.5px] font-bold">
                      Move
                    </button>
                  )}
                </div>
                <div className="mt-2 flex items-center gap-1.5 rounded-xl bg-black/25 px-2.5 py-1.5">
                  <code className="flex-1 truncate text-[10.5px] text-white/45">{it.dest}</code>
                  <button
                    aria-label="Copy"
                    onClick={() => navigator.clipboard?.writeText(it.dest)}
                    className="tap text-white/40"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="px-5 pb-9 pt-4">
            <button onClick={onDone} className={cn("tap flex w-full items-center justify-center gap-2 rounded-pill py-[15px] text-[15.5px] font-bold", "cta")}>
              Done <ArrowUp className="h-4 w-4 rotate-180" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export { HUES };
