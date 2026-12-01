"use client";

import { Sheet, TokenIcon, Chevron } from "./ui";

export type EvmOpt = { id: string; name: string; icon?: string };
export type SolOpt = { name: string; ready: boolean; url: string };

export function Picker({
  open,
  onClose,
  evm,
  sol,
  btcReady,
  wcConfigured,
  onPick,
  onCopyBtc,
}: {
  open: boolean;
  onClose: () => void;
  evm: EvmOpt[];
  sol: SolOpt[];
  btcReady: boolean;
  wcConfigured: boolean;
  onPick: (kind: "evm" | "wc" | "sol" | "btc", value?: string) => void;
  onCopyBtc: () => void;
}) {
  return (
    <Sheet open={open} onClose={onClose} label="Connect wallet">
      <div className="px-1 pb-1 pt-1">
        <div className="text-[19px] font-semibold tracking-tight">Connect a wallet</div>
        <p className="mt-1 text-[12.5px] text-white/45">
          Use WalletConnect on a phone. Installed extensions appear first.
        </p>
      </div>

      <button
        onClick={() => onPick("wc")}
        className="tap mt-3 flex w-full items-center gap-3 rounded-2xl bg-white/[0.075] p-3 text-left"
      >
        <TokenIcon symbol="WC" hue="#3B99FC" size={38} />
        <div className="flex-1">
          <div className="text-[14px] font-semibold">WalletConnect</div>
          <div className="text-[11.5px] text-white/40">
            {wcConfigured ? "Scan with any mobile wallet" : "Needs NEXT_PUBLIC_WC_PROJECT_ID"}
          </div>
        </div>
        <Chevron className="h-4 w-4 text-white/30" />
      </button>

      {evm.length > 0 && (
        <>
          <div className="px-1 pb-1 pt-4 text-[11px] font-semibold uppercase tracking-wider text-white/35">
            Installed
          </div>
          <div className="space-y-1.5">
            {evm.map((c) => (
              <button
                key={c.id}
                onClick={() => onPick("evm", c.id)}
                className="tap flex w-full items-center gap-3 rounded-2xl bg-white/[0.055] p-3 text-left"
              >
                {c.icon ? (
                  <img src={c.icon} alt="" className="h-[38px] w-[38px] rounded-full bg-white/10" />
                ) : (
                  <TokenIcon
                    symbol={/trust/i.test(c.name) ? "TRUST" : /metamask/i.test(c.name) ? "MM" : c.name.slice(0, 1).toUpperCase()}
                    hue={/trust/i.test(c.name) ? "#3375BB" : "#4a5568"}
                    size={38}
                  />
                )}
                <div className="flex-1">
                  <div className="text-[14px] font-semibold">{c.name}</div>
                  <div className="text-[11.5px] text-white/40">Browser extension</div>
                </div>
                <Chevron className="h-4 w-4 text-white/30" />
              </button>
            ))}
          </div>
        </>
      )}

      <div className="px-1 pb-1 pt-4 text-[11px] font-semibold uppercase tracking-wider text-white/35">
        Solana
      </div>
      <div className="space-y-1.5">
        {sol.map((w) => (
          <div key={w.name} className="flex items-center gap-3 rounded-2xl bg-white/[0.055] p-3">
            <TokenIcon symbol={w.name === "Phantom" ? "PH" : "SF"} hue={w.name === "Phantom" ? "#AB9FF2" : "#FFBB3A"} size={38} />
            <div className="flex-1">
              <div className="text-[14px] font-semibold">{w.name}</div>
              <div className="text-[11.5px] text-white/40">{w.ready ? "Installed" : "Not installed"}</div>
            </div>
            {w.ready ? (
              <button onClick={() => onPick("sol", w.name)} className="tap rounded-full bg-white/12 px-3 py-1.5 text-[11.5px] font-bold">
                Connect
              </button>
            ) : (
              <a href={w.url} target="_blank" rel="noreferrer" className="tap rounded-full bg-white/12 px-3 py-1.5 text-[11.5px] font-bold">
                Get
              </a>
            )}
          </div>
        ))}
      </div>

      <div className="px-1 pb-1 pt-4 text-[11px] font-semibold uppercase tracking-wider text-white/35">
        Bitcoin
      </div>
      <div className="flex items-center gap-3 rounded-2xl bg-white/[0.055] p-3">
        <TokenIcon symbol="UN" hue="#F7931A" size={38} />
        <div className="flex-1">
          <div className="text-[14px] font-semibold">Unisat</div>
          <div className="text-[11.5px] text-white/40">{btcReady ? "Installed" : "Not installed"}</div>
        </div>
        {btcReady ? (
          <button onClick={() => onPick("btc")} className="tap rounded-full bg-white/12 px-3 py-1.5 text-[11.5px] font-bold">
            Connect
          </button>
        ) : (
          <button onClick={onCopyBtc} className="tap rounded-full bg-white/12 px-3 py-1.5 text-[11.5px] font-bold">
            Copy address
          </button>
        )}
      </div>

      <p className="mt-4 px-1 text-[11px] leading-snug text-white/30">
        Never enter your secret recovery phrase. Approvals are signed on-device.
      </p>
    </Sheet>
  );
}
