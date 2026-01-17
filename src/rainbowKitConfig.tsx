"use client";

import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { anvil, baseSepolia, base} from "wagmi/chains";

export const config = getDefaultConfig({
  appName: "Comfypay",
  projectId: process.env.NEXT_PUBLIC_WALLET_CONNECT_ID!,
  chains: [anvil, baseSepolia, base],
  ssr: false,
});
