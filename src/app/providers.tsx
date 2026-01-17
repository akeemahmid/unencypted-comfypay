"use client";

import { type ReactNode } from "react";
import { config } from "@/rainbowKitConfig";

import { WagmiProvider } from "wagmi";
import {  RainbowKitProvider } from "@rainbow-me/rainbowkit";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "@rainbow-me/rainbowkit/styles.css";

const queryClient = new QueryClient();

export function Providers({ children }: { children: ReactNode }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider>
      
        {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}


    //  <div className="sticky top-0 z-40 shadow-2xl border-b-1 border-[#FFFFFF1A]">
    //   <nav className="flex justify-between items-center p-4  mx-auto container bg-[#19191966] ">
    //         <div>Comfypay</div>
    //         <ConnectButton/>

    //       </nav></div>