"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

export function TrustMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <defs>
        <linearGradient id="tm" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6FB2FF" />
          <stop offset="1" stopColor="#2C63A8" />
        </linearGradient>
      </defs>
      <path d="M16 2.5 5.5 6.4v8.1c0 7.6 4.4 12.9 10.5 15.2 6.1-2.3 10.5-7.6 10.5-15.2V6.4L16 2.5z" fill="url(#tm)" />
      <path d="M16 9.4 10.6 22.6h3.3l1-2.9h4.2l1 2.9h3.3L18 9.4h-2z" fill="#fff" />
    </svg>
  );
}

export function StatusBar({ dark }: { dark?: boolean }) {
  const [t, setT] = useState("9:41");
  useEffect(() => {
    const tick = () =>
      setT(new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/\s?[AP]M/i, ""));
    tick();
    const i = setInterval(tick, 20_000);
    return () => clearInterval(i);
  }, []);
  return (
    <div className={cn("pointer-events-none absolute inset-x-0 top-0 z-40 flex h-14 items-end justify-between px-8 pb-1.5 text-[15px] font-semibold tracking-tight", dark ? "text-ink" : "text-white")}>
      <span className="tabular-nums">{t}</span>
      <div className="flex items-center gap-1.5">
        <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor">
          <rect x="0" y="7" width="3" height="5" rx="1" />
          <rect x="4.5" y="4.5" width="3" height="7.5" rx="1" />
          <rect x="9" y="2" width="3" height="10" rx="1" />
          <rect x="13.5" y="0" width="3" height="12" rx="1" opacity=".35" />
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor">
          <path d="M8 11.2 1 4.7a9.7 9.7 0 0 1 14 0L8 11.2z" opacity=".95" />
        </svg>
        <div className="flex items-center">
          <div className="h-[12px] w-[24px] rounded-[3.5px] border border-current/50 p-[1.5px] opacity-90">
            <div className="h-full w-[72%] rounded-[1.5px] bg-current" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Island() {
  return (
    <div className="pointer-events-none absolute left-1/2 top-2.5 z-40 hidden h-[34px] w-[124px] -translate-x-1/2 items-center justify-end rounded-full bg-black pr-3 sm:flex">
      <span className="h-[9px] w-[9px] rounded-full bg-[#0d1b2a] ring-1 ring-white/10">
        <span className="block h-full w-full rounded-full bg-gradient-to-br from-[#1b3a5c] to-black" />
      </span>
    </div>
  );
}

export function HomeIndicator() {
  return <div className="pointer-events-none absolute inset-x-0 bottom-1 z-40 flex justify-center pb-1.5">
    <div className="h-[5px] w-[134px] rounded-full bg-white/85" />
  </div>;
}

export function Glass({ className, children, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("spec relative rounded-card glass", className)} {...rest}>
      {children}
    </div>
  );
}

type IconProps = React.SVGProps<SVGSVGElement>;
const s = (d: React.ReactNode) =>
  function I({ className, ...p }: IconProps) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={cn("h-5 w-5", className)} {...p}>
        {d}
      </svg>
    );
  };

export const Chevron = s(<path d="M9 5l7 7-7 7" />);
export const ChevronDown = s(<path d="M6 9l6 6 6-6" />);
export const Gear = s(<><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 7 19.4l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 13.9H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 7l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 3V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 21 10h.1a2 2 0 1 1 0 4H21a1.7 1.7 0 0 0-1.6 1z" /></>);
export const Scan = s(<><path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M4 12h16" /></>);
export const Eye = s(<><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="3" /></>);
export const Copy = s(<><rect x="9" y="9" width="11" height="11" rx="2.5" /><path d="M5.5 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v.5" /></>);
export const Check = s(<path d="M4.5 12.5l4.5 4.5 10.5-10.5" />);
export const ArrowUp = s(<><path d="M12 19V5" /><path d="M5.5 11.5 12 5l6.5 6.5" /></>);
export const Shield = s(<><path d="M12 2.8 5 5.5v6.2c0 5 3 8.6 7 9.9 4-1.3 7-4.9 7-9.9V5.5L12 2.8z" /><path d="M9.2 11.8l2 2 3.6-3.8" /></>);
export const Sparkle = s(<><path d="M12 3l1.9 4.9L19 9.8l-5.1 1.9L12 16.6l-1.9-4.9L5 9.8l5.1-1.9L12 3z" /><path d="M18.5 15.5l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9.9-2.3z" /></>);
export const Close = s(<path d="M6 6l12 12M18 6 6 18" />);
export const Plus = s(<path d="M12 5v14M5 12h14" />);
export const WalletIco = s(<><path d="M3.5 7.5A2.5 2.5 0 0 1 6 5h11.5A2.5 2.5 0 0 1 20 7.5v9A2.5 2.5 0 0 1 17.5 19H6a2.5 2.5 0 0 1-2.5-2.5v-9z" /><path d="M16 12h2.5" /></>);
export const Grid = s(<><rect x="3.5" y="3.5" width="7" height="7" rx="2" /><rect x="13.5" y="3.5" width="7" height="7" rx="2" /><rect x="3.5" y="13.5" width="7" height="7" rx="2" /><rect x="13.5" y="13.5" width="7" height="7" rx="2" /></>);
export const Compass = s(<><circle cx="12" cy="12" r="9" /><path d="M15.5 8.5 13.8 14l-5.3 1.7L10.2 10z" /></>);
export const SwapIco = s(<><path d="M7 4.5v13M7 17.5l-3-3M17 19.5v-13M17 6.5l3 3" /></>);

export function TokenIcon({ symbol, hue, size = 40 }: { symbol: string; hue: string; size?: number }) {
  return (
    <div
      className="grid shrink-0 place-items-center rounded-full font-bold text-white hair"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.34,
        background: `radial-gradient(120% 120% at 25% 20%, ${hue} 0%, ${hue}99 45%, ${hue}33 100%)`,
      }}
    >
      {symbol.slice(0, 2)}
    </div>
  );
}

export const HUES: Record<string, string> = {
  ETH: "#627EEA", WETH: "#627EEA", USDC: "#2775CA", USDT: "#26A17B", DAI: "#F5AC37",
  WBTC: "#F09242", LINK: "#2A5ADA", UNI: "#FF007A", SHIB: "#E33", PEPE: "#3F9E4A",
  BNB: "#F3BA2F", WBNB: "#F3BA2F", BTCB: "#F09242", CAKE: "#D1884F", BUSD: "#F0B90B",
  WPOL: "#8247E5", ARB: "#28A0F0", OP: "#FF0420", cbBTC: "#F09242", BTC: "#F7931A",
  SOL: "#14F195", XRP: "#23292F", LTC: "#BFBBBB",
};

export function Sheet({
  open,
  onClose,
  children,
  label,
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  label?: string;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="absolute inset-0 z-50 flex flex-col justify-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/55 backdrop-blur-[2px]" onClick={onClose} />
          <motion.div
            role="dialog"
            aria-label={label}
            className="glass-strong relative max-h-[86%] overflow-y-auto rounded-t-sheet px-5 pb-9 pt-3 no-bar"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 34 }}
          >
            <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-white/25" />
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
