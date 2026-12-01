import { mainnet, bsc, polygon, base, arbitrum, optimism } from "wagmi/chains";
import type { Chain } from "viem/chains";

export type ChainMeta = {
  id: number;
  label: string;
  short: string;
  hue: string;
  chain: Chain;
};

export const CHAINS: ChainMeta[] = [
  { id: mainnet.id, label: "Ethereum", short: "ETH", hue: "#627EEA", chain: mainnet },
  { id: bsc.id, label: "BNB Chain", short: "BNB", hue: "#F3BA2F", chain: bsc },
  { id: polygon.id, label: "Polygon", short: "MATIC", hue: "#8247E5", chain: polygon },
  { id: base.id, label: "Base", short: "BASE", hue: "#0052FF", chain: base },
  { id: arbitrum.id, label: "Arbitrum", short: "ARB", hue: "#28A0F0", chain: arbitrum },
  { id: optimism.id, label: "Optimism", short: "OP", hue: "#FF0420", chain: optimism },
];

export const chainById = (id: number) => CHAINS.find((c) => c.id === id);
