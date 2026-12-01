"use client";

import type { ReactElement } from "react";
import { cn } from "@/lib/cn";

const D = (bg: string, fg: string, d: string) =>
  ({ size = 40 }: { size?: number }) => (
    <svg viewBox="0 0 40 40" width={size} height={size} className="shrink-0">
      <circle cx="20" cy="20" r="20" fill={bg} />
      <path d={d} fill={fg} />
    </svg>
  );

const ETH = D("#627EEA", "#fff", "M20 7l8 12.6-8 4.7-8-4.7L20 7zm0 19.2 8-4.7-8 10.6-8-10.6 8 4.7z");
const USDC = D("#2775CA", "#fff", "M20 9a11 11 0 100 22 11 11 0 000-22zm0 18.4a7.4 7.4 0 110-14.8 7.4 7.4 0 010 14.8zM19 13.4h2v1.3c1.9.3 3 1.4 3.2 3h-2c-.2-.8-.8-1.3-2-1.3-1.4 0-2 .5-2 1.3 0 .7.5 1.1 1.8 1.4l1.3.2c2.2.5 3.2 1.5 3.2 3.3 0 1.9-1.3 3.1-3.5 3.4v1.3h-2v-1.3c-2-.3-3.2-1.5-3.4-3.2h2c.3 1 1 1.5 2.3 1.5 1.5 0 2.2-.6 2.2-1.4 0-.8-.6-1.2-1.9-1.5l-1.4-.3c-2.1-.5-3.1-1.5-3.1-3.2 0-1.9 1.3-3 3.3-3.3v-1.3z");
const USDT = D("#26A17B", "#fff", "M20 8a12 12 0 100 24 12 12 0 000-24zm5.8 8.3v2.6h-4.4v10.3h-2.9V18.9h-4.4v-2.6h11.7zM20 11.4c3.6 0 6.6.7 7.3 1.6H12.7c.7-.9 3.7-1.6 7.3-1.6z");
const DAI = D("#F5AC37", "#fff", "M20 7l9 13-9 13-9-13 9-13zm0 4.6L14 20l6 8.4 6-8.4-6-8.4z");
const BTC = D("#F7931A", "#fff", "M20 8.5a11.5 11.5 0 100 23 11.5 11.5 0 000-23zm3.2 9.8c.3 1.9-.5 2.9-2 3.4 1.9.4 2.8 1.5 2.4 3.5-.4 2.1-2 2.9-4.7 2.7l-.5 2.4-1.6-.3.5-2.4-1.3-.3-.5 2.4-1.6-.3.5-2.5-3.1-.7.6-1.9 1.2.3c.7.1 1-.1 1.1-.7l1.6-7.6c.1-.6-.2-.9-.8-1l-1.2-.3.5-1.8 3 .6.5-2.3 1.6.3-.5 2.4 1.3.3.5-2.4 1.6.3-.5 2.4c1.8.4 2.9 1.2 2.3 3.4zm-6.9.9l-.6 2.9c1.3.3 3.4.7 3.8-.9.4-1.5-1.4-1.8-3.2-2zm.9-3.6l-.5 2.6c1.1.2 2.8.5 3.2-.8.4-1.2-1.2-1.6-2.7-1.8z");
const BNB = D("#F3BA2F", "#fff", "M20 7l4 4-4 4-4-4 4-4zm-7 7l4 4-4 4-4-4 4-4zm14 0l4 4-4 4-4-4 4-4zm-7 6.5l4 4-4 4-4-4 4-4z");
const LINK = D("#2A5ADA", "#fff", "M20 7l9.5 5.5v15L20 33l-9.5-5.5v-15L20 7zm0 4l-6.2 3.6v10.8L20 29l6.2-3.6V14.6L20 11z");
const UNI = D("#FF007A", "#fff", "M18.6 10.4c.6 1.6.4 3-.4 4.4-1 1.6-2.6 2.4-3.8 3.9-1.7 2.1-1.5 4.9.5 6.5 1.3 1 2.9 1.2 4.3.7l-.6-1.9c-.9-.4-1.7-1.1-2-2.1-.5-1.8.4-3.3 2-4.4 2.1-1.4 4-2.6 4.2-5.4l-4.2-1.7zm4.3 2.2c-.2 2.2-1.6 3.3-3.4 4.6-1.9 1.3-2.4 2.4-2 3.7.3 1 1.2 1.6 2.3 1.8l2.6-8.6c.3-1 .4-1.5.5-1.5z");
const SHIB = D("#E33", "#fff", "M13.6 12.5c2.5 1 4.9 1 8.8 0 1 .9 1.6 2 1.8 3.2-3.3 1.2-5.4 1.6-12.4 0 .3-1.3.9-2.3 1.8-3.2zM16 19.5a2 2 0 110 4 2 2 0 010-4zm8 0a2 2 0 110 4 2 2 0 010-4zM14.5 26h11v2h-11z");
const PEPE = D("#3F9E4A", "#fff", "M14 12h3v3a3 3 0 013-3h3v4h-3a3 3 0 00-3 3v7h-3V12zm9 0h3v18h-3z");
const POL = D("#8247E5", "#fff", "M15 14l5-3 5 3v6l-5 3-5-3v-6zm5-1.6L16.6 14.6v4.8L20 21.6l3.4-2.2v-4.8L20 12.4zM10 18l4-2.4v2.2l-2 1.2v4.6l3 1.8 3-1.8v-2.2l2-1.2v3.4l-5 3-5-3V18z");
const ARB = D("#28A0F0", "#fff", "M14 26l3.5-12h2l1.6 5.6h2.4l1.6-5.6h2L24 26h-2l-1.5-5.3h-2.3L16 26h-2z");
const OP = D("#FF0420", "#fff", "M12 15h2.6c2.4 0 3.8 1.2 3.8 3.4 0 2.5-1.6 4.6-4.2 4.6h-1.4l-.7 3H10l2-11zm2.6 6c1.2 0 1.7-.8 1.7-2 0-.8-.5-1.3-1.3-1.3h-1l-.5 3.3h1.1zm5.6-6h3.7c2 0 3.2 1 3.2 2.8 0 1.5-.9 2.6-2.3 3 0 0 .9.9.9 2.2 0 .4-.1.9-.3 1.4h-2.4c.1-.4.2-.7.2-1 0-.7-.4-1-1.1-1h-1.5l-.7 3.9h-2.2l2-11zm2.4 5.6c.9 0 1.4-.5 1.4-1.4 0-.6-.4-1-1.1-1h-1.1l-.5 2.4h1.3z");
const CAKE = D("#D1884F", "#fff", "M13 19h14v-2h-2v-2h-3v2h-4v-2h-3v2h-2v2zm1 2h12v6H14v-6zm2 2v2h8v-2h-8z");
const BUSD = D("#F0B90B", "#fff", "M20 8.5a11.5 11.5 0 100 23 11.5 11.5 0 000-23zM16 13h5a3 3 0 013 3v0a3 3 0 01-3 3.4h-2V27h-3V13zm3 3.4v2.8h1.6a1.4 1.4 0 000-2.8H19z");
const SOL = D("#14F195", "#0b1020", "M14 12h11l-2.6 2.6H11.4L14 12zm-2.6 6h11L19.8 20.6H8.8L11.4 18zm-2.6 6h11L18.2 26.6H7.2L8.8 24z");
const XRP = D("#23292F", "#fff", "M13 12h2.4l3 3.2a2.6 2.6 0 003.2 0l3-3.2H27l-4.6 4.8a4.8 4.8 0 01-6.8 0L13 12zm0 16l4.6-4.8a4.8 4.8 0 016.8 0L29 28h-2.4l-3-3.2a2.6 2.6 0 00-3.2 0L17.4 28H13z");
const LTC = D("#BFBBBB", "#fff", "M21 12l-1.6 7 3-1.3.7 2.2-3.2 1.4-1 4.7h6l-.6 2.5h-9.6l1.4-6.2-2.6 1.1-.8-2.1 3.2-1.4 1.7-7.9H21z");
const TWT = D("#3375BB", "#fff", "M20 9l7 2.6v5.6c0 5.2-3.1 8.6-7 10-3.9-1.4-7-4.8-7-10v-5.6L20 9zm0 4.4l-4 8.6h2.5l.8-1.9h3l.8 1.9H25l-4-8.6h-1z");

const MAP: Record<string, (p: { size?: number }) => ReactElement> = {
  ETH, WETH: ETH, USDC: USDC, "USDC.e": USDC, USDT, DAI, WBTC: BTC, cbBTC: BTC, BTCB: BTC, BTC,
  BNB, WBNB: BNB, LINK, UNI, SHIB, PEPE, WPOL: POL, POL, MATIC: POL, ARB, OP, CAKE, BUSD,
  SOL, XRP, LTC, TWT, BW: TWT, WC: D("#3B99FC", "#fff", "M14 16l4 4 4-4 4 4-8 8-8-8 4-4z"),
  CB: D("#0052FF", "#fff", "M20 10a10 10 0 100 20 10 10 0 000-20zm-5 8h10v4H15v-4z"),
  PH: D("#AB9FF2", "#fff", "M15 15a4 4 0 014-4h2a4 4 0 014 4v2c0 1.1-.9 2-2 2s-2-.9-2-2v-1h-4v1c0 1.1-.9 2-2 2s-2-.9-2-2v-2zm1 7h8v3h-8v-3z"),
  SF: D("#FFBB3A", "#fff", "M20 10l8 16h-4l-4-9-4 9h-4l8-16z"),
  UN: D("#F7931A", "#fff", "M14 14h2v5h8v-5h2v12h-2v-5h-8v5h-2V14z"),
};

export function TokenLogo({ symbol, size = 40, hue, className }: { symbol: string; size?: number; hue?: string; className?: string }) {
  const L = MAP[symbol];
  if (L) return <span className={cn("block", className)}><L size={size} /></span>;
  return (
    <span
      className={cn("grid shrink-0 place-items-center rounded-full font-bold text-white", className)}
      style={{ width: size, height: size, fontSize: size * 0.34, background: `radial-gradient(120% 120% at 25% 20%, ${hue || "#4a5568"} 0%, ${hue || "#2d3748"}99 45%, ${hue || "#1a202c"}33 100%)` }}
    >
      {symbol.slice(0, 2)}
    </span>
  );
}
