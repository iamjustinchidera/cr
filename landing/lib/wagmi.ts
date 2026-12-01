"use client";

import { createConfig, http, cookieStorage, createStorage } from "wagmi";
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
    [mainnet.id]: http(),
    [bsc.id]: http(),
    [polygon.id]: http(),
    [base.id]: http(),
    [arbitrum.id]: http(),
    [optimism.id]: http(),
  },
  ssr: true,
  storage: createStorage({ storage: cookieStorage }),
});
