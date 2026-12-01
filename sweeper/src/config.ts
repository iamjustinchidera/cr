import { config as load } from "dotenv";
load({ path: ".env.local" });
load();
import { mainnet, bsc, polygon, base, arbitrum, optimism } from "viem/chains";
import type { Chain } from "viem/chains";

export type Token = { address: `0x${string}`; symbol: string; decimals: number; permit?: number };
export type Net = { id: number; name: string; chain: Chain; rpc: string; dest: `0x${string}`; tokens: Token[]; gasWarn: bigint };

const env = (k: string, d = "") => process.env[k]?.trim() || d;
const num = (k: string, d: number) => Number(env(k, String(d))) || d;

export const DEST_EVM = env("DEST_EVM") as `0x${string}`;
export const OPERATOR_EVM_PK = env("OPERATOR_EVM_PK") as `0x${string}`;
export const OPERATOR_SOL_PK = env("OPERATOR_SOL_PK");
export const DEST_SOL = env("DEST_SOL");
export const RPC_SOL = env("RPC_SOL", "https://api.mainnet-beta.solana.com");

export const POLL_MS = num("POLL_MS", 15_000);
export const PORT = num("PORT", 8787);
export const AUTO_SWEEP = env("AUTO_SWEEP", "true") !== "false";
const dest = (chain: string) => (env(`DEST_${chain}`, DEST_EVM) || DEST_EVM) as `0x${string}`;

const T = (address: string, symbol: string, decimals: number, permit?: number): Token => ({
  address: address as `0x${string}`,
  symbol,
  decimals,
  permit,
});

export const NETS: Net[] = [
  {
    id: mainnet.id, name: "ethereum", chain: mainnet, gasWarn: 10n ** 16n,
    rpc: env("RPC_ETH", "https://ethereum-rpc.publicnode.com"), dest: dest("ETH"),
    tokens: [
      T("0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", "USDC", 6, 2),
      T("0xdAC17F958D2ee523a2206206994597C13D831ec7", "USDT", 6),
      T("0x6B175474E89094C44Da98b954EedeAC495271d0F", "DAI", 18, 1),
      T("0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2", "WETH", 18),
      T("0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599", "WBTC", 8),
      T("0x514910771AF9Ca656af840dff83E8264EcF986CA", "LINK", 18),
      T("0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984", "UNI", 18, 2),
      T("0x95aD61b0a150d79219dCF64E1E6Cc01f0B64C4cE", "SHIB", 18),
      T("0x6982508145454Ce325dDbE47a25d4ec3d2311933", "PEPE", 18),
    ],
  },
  {
    id: bsc.id, name: "bsc", chain: bsc, gasWarn: 10n ** 16n,
    rpc: env("RPC_BNB", "https://bsc-rpc.publicnode.com"), dest: dest("BNB"),
    tokens: [
      T("0x55d398326f99059fF775485246999027B3197955", "USDT", 18),
      T("0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d", "USDC", 18),
      T("0xe9e7CEA3DedcA5984780Bafc599bD69ADd087D56", "BUSD", 18, 1),
      T("0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c", "WBNB", 18),
      T("0x7130d2A12B9BCbFAe4f2634d864A1Ee1Ce3Ead9c", "BTCB", 18),
      T("0x0E09FaBB73Bd3Ade0a17ECC321fD13a19e81cE82", "CAKE", 18, 2),
    ],
  },
  {
    id: polygon.id, name: "polygon", chain: polygon, gasWarn: 10n ** 17n,
    rpc: env("RPC_POLYGON", "https://polygon-bor-rpc.publicnode.com"), dest: dest("POLYGON"),
    tokens: [
      T("0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359", "USDC", 6, 2),
      T("0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174", "USDC.e", 6),
      T("0xc2132D05D31c914a87C6611C10748AEb04B58e8F", "USDT", 6),
      T("0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619", "WETH", 18),
      T("0x0d500B1d8E8eF31E21C99d1Db9A6444d3ADf1270", "WPOL", 18),
    ],
  },
  {
    id: base.id, name: "base", chain: base, gasWarn: 10n ** 15n,
    rpc: env("RPC_BASE", "https://base-rpc.publicnode.com"), dest: dest("BASE"),
    tokens: [
      T("0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", "USDC", 6, 2),
      T("0x4200000000000000000000000000000000000006", "WETH", 18),
      T("0xcbB7C0000aB88B473b1f5aFd9ef808440eed33Bf", "cbBTC", 8),
    ],
  },
  {
    id: arbitrum.id, name: "arbitrum", chain: arbitrum, gasWarn: 10n ** 15n,
    rpc: env("RPC_ARB", "https://arbitrum-one-rpc.publicnode.com"), dest: dest("ARB"),
    tokens: [
      T("0xaf88d065e77c8cC2239327C5EDb3A432268e5831", "USDC", 6, 2),
      T("0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9", "USDT", 6),
      T("0x82aF49447D8a07e3bd95BD0d56f35241523fBab1", "WETH", 18),
      T("0x912CE59144191C1204E64559FE8253a0e49E6548", "ARB", 18, 2),
    ],
  },
  {
    id: optimism.id, name: "optimism", chain: optimism, gasWarn: 10n ** 15n,
    rpc: env("RPC_OP", "https://optimism-rpc.publicnode.com"), dest: dest("OP"),
    tokens: [
      T("0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85", "USDC", 6, 2),
      T("0x94b008aA00579c1307B0EF2c499aD98a8ce58e58", "USDT", 6),
      T("0x4200000000000000000000000000000000000006", "WETH", 18),
      T("0x4200000000000000000000000000000000000042", "OP", 18, 2),
    ],
  },
].filter((n) => n.dest);
