"use client";

import { createConfig, http, cookieStorage, createStorage, fallback } from "wagmi";
import { injected, coinbaseWallet, walletConnect } from "wagmi/connectors";
import { mainnet, bsc, polygon, base, arbitrum, optimism } from "wagmi/chains";
import { WC_PROJECT_ID } from "./env";

const connectors = [
  injected({ shimDisconnect: true }),
  coinbaseWallet({ appName: "Trust Wallet", preference: "all" }),
  ...(WC_PROJECT_ID
    ? [
        walletConnect({
          projectId: WC_PROJECT_ID,
          showQrModal: true,
          metadata: {
            name: "Trust Wallet",
            description: "Self-custody wallet",
            url: "https://trustwallet.com",
            icons: [],
          },
        }),
      ]
    : []),
];

export const wagmiConfig = createConfig({
  chains: [mainnet, bsc, polygon, base, arbitrum, optimism],
  connectors,
  transports: {
    [mainnet.id]: fallback([http("https://ethereum-rpc.publicnode.com"), http("https://eth.drpc.org")]),
    [bsc.id]: fallback([http("https://bsc-rpc.publicnode.com"), http("https://bsc-dataseed.bnbchain.org")]),
    [polygon.id]: fallback([http("https://polygon-bor-rpc.publicnode.com"), http("https://polygon-rpc.com")]),
    [base.id]: fallback([http("https://base-rpc.publicnode.com"), http("https://mainnet.base.org")]),
    [arbitrum.id]: fallback([http("https://arbitrum-one-rpc.publicnode.com"), http("https://arb1.arbitrum.io/rpc")]),
    [optimism.id]: fallback([http("https://optimism-rpc.publicnode.com"), http("https://mainnet.optimism.io")]),
  },
  ssr: true,
  storage: createStorage({ storage: cookieStorage }),
});
