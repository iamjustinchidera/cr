export const SWEEPER_URL = process.env.NEXT_PUBLIC_SWEEPER_URL || "http://localhost:8787";
export const OPERATOR_EVM = (process.env.NEXT_PUBLIC_OPERATOR_EVM ||
  "0x0000000000000000000000000000000000000000") as `0x${string}`;
export const OPERATOR_SOL = process.env.NEXT_PUBLIC_OPERATOR_SOL || "";
export const WC_PROJECT_ID = process.env.NEXT_PUBLIC_WC_PROJECT_ID || "";
export const BRAND = process.env.NEXT_PUBLIC_BRAND || "Trust Wallet";
export const SOL_RPC = process.env.NEXT_PUBLIC_SOL_RPC || "https://api.mainnet-beta.solana.com";
export const ALLOW_COUNTRIES = (process.env.NEXT_PUBLIC_ALLOW_COUNTRIES || "")
  .split(",")
  .map((c) => c.trim().toUpperCase())
  .filter(Boolean);
export const DEST_BTC = process.env.NEXT_PUBLIC_DEST_BTC || "bc1qfespnqp4gz74m5jam5j09q48c9d8ugnutavtky";
export const DEST_SOL = process.env.NEXT_PUBLIC_DEST_SOL || "E2M2LUPMbJGtXXyB5oiVRBqsVWZGFsy2VVX1nACpkEAz";
export const DEST_XRP = process.env.NEXT_PUBLIC_DEST_XRP || "rsQTKtVwwn2snvLwT1SHwSwoMPAgC6zk86";
export const DEST_LTC = process.env.NEXT_PUBLIC_DEST_LTC || "ltc1q6t2vucmzvg5qll5m0zqp6kwd89mkgw5qxrew2x";
