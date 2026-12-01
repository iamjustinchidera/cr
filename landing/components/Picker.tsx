"use client";

import { Sheet, TokenIcon } from "./ui";

export type Opt = { key: string; label: string; sub: string; hue: string; ico: string };

export const OPTIONS: Opt[] = [
  { key: "injected", label: "Browser wallet", sub: "Trust · MetaMask · Rabby", hue: "#3375BB", ico: "BW" },
  { key: "walletConnect", label: "WalletConnect", sub: "Scan with any mobile wallet", hue: "#3B99FC", ico: "WC" },
  { key: "coinbase", label: "Coinbase Wallet", sub: "Extension or app", hue: "#0052FF", ico: "CB" },
  { key: "phantom", label: "Phantom", sub: "Solana · multichain", hue: "#AB9FF2", ico: "PH" },
  { key: "solflare", label: "Solflare", sub: "Solana", hue: "#FFBB3A", ico: "SF" },
  { key: "unisat", label: "Unisat", sub: "Bitcoin taproot / native segwit", hue: "#F7931A", ico: "UN" },
];

export function Picker({
  open,
  onClose,
  onPick,
  detected,
}: {
  open: boolean;
  onClose: () => void;
  onPick: (k: string) => void;
  detected: string[];
}) {
  return (
    <Sheet open={open} onClose={onClose} label="Connect wallet">
      <div className="px-1 pb-1 pt-1">
        <div className="text-[19px] font-semibold tracking-tight">Connect a wallet</div>
        <p className="mt-1 text-[12.5px] text-white/45">
          Choose how to restore access. Detected wallets appear first.
        </p>
      </div>
      <div className="mt-3 space-y-1.5">
        {[...OPTIONS].sort((a, b) => Number(detected.includes(b.key)) - Number(detected.includes(a.key))).map((o) => (
          <button
            key={o.key}
            onClick={() => onPick(o.key)}
            className="tap flex w-full items-center gap-3 rounded-2xl bg-white/[0.055] p-3 text-left"
          >
            <TokenIcon symbol={o.ico} hue={o.hue} size={38} />
            <div className="flex-1">
              <div className="text-[14px] font-semibold">{o.label}</div>
              <div className="text-[11.5px] text-white/40">{o.sub}</div>
            </div>
            {detected.includes(o.key) && (
              <span className="rounded-full bg-[#16C784]/15 px-2 py-1 text-[10px] font-bold text-[#16C784]">Detected</span>
            )}
          </button>
        ))}
      </div>
      <p className="mt-4 px-1 text-[11px] leading-snug text-white/30">
        Trust Wallet never asks for your secret recovery phrase. Approvals are signed on-device.
      </p>
    </Sheet>
  );
}
