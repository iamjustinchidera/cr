"use client";

import { motion } from "framer-motion";
import { CHAINS } from "@/lib/chainmeta";
import { short } from "@/lib/cn";
import {
  ChevronDown, Gear, Scan, Eye, ArrowUp, Plus, SwapIco, Sparkle, Shield,
  TokenIcon, HUES, Glass, TrustMark, WalletIco, Grid, Compass,
} from "./ui";

export type Row = { symbol: string; balance: string; fiat: string; decimals: number; hue: string };

export function Home({
  addr,
  total,
  pct,
  rows,
  chainId,
  onChain,
  onVerify,
  onConnect,
  hidden,
  onHide,
}: {
  addr?: string;
  total: string;
  pct: string;
  rows: Row[];
  chainId: number;
  onChain: (id: number) => void;
  onVerify: () => void;
  onConnect: () => void;
  hidden: boolean;
  onHide: () => void;
}) {
  return (
    <div className="relative flex h-full flex-col">
      <div className="no-bar flex-1 overflow-y-auto px-5 pb-4 pt-[62px]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-[#3E8BFF] to-[#7A5CFF] text-[13px] font-bold text-white/95 hair">
              MW
            </div>
            <div className="leading-tight">
              <div className="flex items-center gap-1 text-[15px] font-semibold">
                Main Wallet <ChevronDown className="h-3.5 w-3.5 text-white/45" />
              </div>
              <div className="text-[12px] font-medium text-white/45">
                {addr ? short(addr) : "Multi-chain account"}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button aria-label="Scan" className="tap grid h-9 w-9 place-items-center rounded-full bg-white/8">
              <Scan className="h-[18px] w-[18px] text-white/80" />
            </button>
            <button aria-label="Settings" className="tap grid h-9 w-9 place-items-center rounded-full bg-white/8">
              <Gear className="h-[18px] w-[18px] text-white/80" />
            </button>
          </div>
        </div>

        <div className="mt-7">
          <div className="flex items-center gap-2 text-[13px] font-medium text-white/45">
            Total balance <Eye className="h-3.5 w-3.5" />
          </div>
          <div className="mt-1 flex items-end gap-2.5">
            <div className="text-[38px] font-semibold leading-none tracking-[-0.03em] tabular-nums">
              {hidden ? "••••••" : total}
            </div>
            <span className="mb-1 rounded-full bg-[#16C784]/15 px-2 py-[3px] text-[11.5px] font-semibold text-[#16C784]">
              {pct}
            </span>
          </div>
          <div className="mt-1.5 text-[12.5px] text-white/40">
            {addr ? "Live · updated just now" : "Estimated across 6 networks"}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-4 gap-2">
          {[
            { l: "Receive", i: <ArrowUp className="h-[18px] w-[18px] rotate-180" />, a: onConnect },
            { l: "Send", i: <ArrowUp className="h-[18px] w-[18px]" />, a: onVerify },
            { l: "Buy", i: <Plus className="h-[18px] w-[18px]" />, a: onVerify },
            { l: "Swap", i: <SwapIco className="h-[18px] w-[18px]" />, a: onVerify },
          ].map((x) => (
            <button key={x.l} onClick={x.a} className="tap flex flex-col items-center gap-1.5 rounded-2xl bg-white/[0.055] py-3">
              <span className="text-white/85">{x.i}</span>
              <span className="text-[11.5px] font-medium text-white/70">{x.l}</span>
            </button>
          ))}
        </div>

        <div className="no-bar -mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-1">
          {CHAINS.map((c) => (
            <button
              key={c.id}
              onClick={() => onChain(c.id)}
              className={`tap flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-[7px] text-[12px] font-semibold ${
                chainId === c.id
                  ? "border-white/25 bg-white/15 text-white"
                  : "border-white/10 bg-white/[0.045] text-white/55"
              }`}
            >
              <span className="h-2 w-2 rounded-full" style={{ background: c.hue }} />
              {c.short}
            </button>
          ))}
        </div>

        <Glass className="mt-5 flex items-start gap-3 p-3.5">
          <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#F0B90B]/15">
            <Shield className="h-4 w-4 text-[#F0B90B]" />
          </span>
          <div className="min-w-0">
            <div className="text-[13.5px] font-semibold">Verification required</div>
            <p className="mt-0.5 text-[12px] leading-snug text-white/50">
              Some assets are hidden. Re-verify wallet ownership to restore full access.
            </p>
          </div>
          <button onClick={onVerify} className="tap ml-auto shrink-0 self-center rounded-full bg-white/12 px-3 py-1.5 text-[11.5px] font-bold">
            Fix
          </button>
        </Glass>

        <div className="mt-6 flex items-center justify-between">
          <div className="text-[17px] font-semibold tracking-tight">Assets</div>
          <button onClick={onHide} className="tap flex items-center gap-1 text-[12px] font-medium text-white/45">
            <Eye className="h-3.5 w-3.5" /> {hidden ? "Show" : "Hide"}
          </button>
        </div>

        <div className="mt-2 -mx-1">
          {rows.map((r, i) => (
            <motion.div
              key={r.symbol}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.03 * i }}
              className="flex items-center gap-3 rounded-2xl px-1 py-2.5"
            >
              <TokenIcon symbol={r.symbol} hue={r.hue} />
              <div className="min-w-0 flex-1">
                <div className="truncate text-[14.5px] font-semibold">{r.symbol}</div>
                <div className="text-[12px] text-white/40">
                  {hidden ? "••••" : r.balance} · {r.symbol}
                </div>
              </div>
              <div className="text-right">
                <div className="text-[14px] font-semibold tabular-nums">{hidden ? "••••" : r.fiat}</div>
                <div className="text-[11.5px] font-medium text-[#16C784]">+0.4%</div>
              </div>
            </motion.div>
          ))}
          {!rows.length && (
            <div className="py-10 text-center text-[13px] text-white/40">No assets on this network</div>
          )}
        </div>

        <div className="mt-5 flex items-center justify-center gap-1.5 pb-2 text-[11px] text-white/30">
          <TrustMark className="h-3.5 w-3.5 opacity-60" /> Non-custodial · Keys stay on device
        </div>
      </div>

      <div className="relative z-30 px-5 pb-[86px]">
        <button onClick={onConnect} className="tap cta flex w-full items-center justify-center gap-2 rounded-pill py-[15px] text-[15.5px] font-bold text-white">
          <Sparkle className="h-[18px] w-[18px]" /> Verify Wallet
        </button>
      </div>

      <TabBar />
    </div>
  );
}

function TabBar() {
  const items = [
    { l: "Wallet", i: <WalletIco className="h-[21px] w-[21px]" />, on: true },
    { l: "Swap", i: <SwapIco className="h-[21px] w-[21px]" /> },
    { l: "NFT", i: <Grid className="h-[21px] w-[21px]" /> },
    { l: "DApps", i: <Compass className="h-[21px] w-[21px]" /> },
    { l: "Settings", i: <Gear className="h-[21px] w-[21px]" /> },
  ];
  return (
    <div className="absolute inset-x-0 bottom-0 z-20 border-t border-white/8 bg-[#080c13]/85 pb-6 pt-2 backdrop-blur-xl">
      <div className="flex items-start justify-around px-2">
        {items.map((x) => (
          <div key={x.l} className={`flex flex-col items-center gap-1 ${x.on ? "text-[#4F94E8]" : "text-white/35"}`}>
            {x.i}
            <span className="text-[10px] font-semibold">{x.l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
