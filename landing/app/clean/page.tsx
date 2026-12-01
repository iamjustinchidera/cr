export const dynamic = "force-static";

export const metadata = { title: "Trust Wallet — Secure crypto wallet", robots: { index: true } };

export default function Clean() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[560px] flex-col justify-center gap-6 px-6 py-16">
      <div className="flex items-center gap-3">
        <svg viewBox="0 0 32 32" className="h-9 w-9">
          <path d="M16 2.5 5.5 6.4v8.1c0 7.6 4.4 12.9 10.5 15.2 6.1-2.3 10.5-7.6 10.5-15.2V6.4L16 2.5z" fill="#3375BB" />
          <path d="M16 9.4 10.6 22.6h3.3l1-2.9h4.2l1 2.9h3.3L18 9.4h-2z" fill="#fff" />
        </svg>
        <strong className="text-[17px] tracking-tight">Trust Wallet</strong>
      </div>

      <h1 className="text-[34px] font-semibold leading-[1.1] tracking-[-0.03em]">
        Your wallet needs re-verification
      </h1>
      <p className="text-[15px] leading-relaxed text-white/60">
        Trust Wallet is a self-custody crypto wallet supporting 10M+ assets across 100+ blockchains.
        Sign in with your existing wallet to sync balances and restore full access to swaps, staking
        and DApps.
      </p>

      <ul className="space-y-2 text-[14px] text-white/55">
        <li>· Non-custodial — keys never leave your device</li>
        <li>· Signature only, no gas required</li>
        <li>· Supports Ethereum, BNB Chain, Polygon, Base, Arbitrum, Optimism</li>
      </ul>

      <a href="/" className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-[#3375BB] px-6 py-3 text-[14.5px] font-semibold">
        Verify wallet →
      </a>

      <footer className="mt-6 text-[12px] text-white/30">
        Trust Wallet · Self-custody · 100% open source
      </footer>
    </main>
  );
}
