import React from 'react';
import { OnchainKitProvider } from '@coinbase/onchainkit';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { WagmiProvider } from 'wagmi';
import { base } from 'viem/chains';
import { http, createConfig } from 'wagmi';
import { coinbaseWallet, metaMask, walletConnect } from 'wagmi/connectors';

// Create wagmi config for BASE network
const config = createConfig({
  chains: [base],
  connectors: [
    coinbaseWallet({
      appName: 'GiftChain',
      appLogoUrl: 'https://giftchain-ch34.vercel.app/favicon.ico',
    }),
    metaMask(),
    walletConnect({
      projectId: process.env.VITE_WALLET_CONNECT_PROJECT_ID || 'your-project-id',
    }),
  ],
  transports: {
    [base.id]: http(),
  },
});

// Create a client for React Query
const queryClient = new QueryClient();

export function OnchainProviders({ children }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <OnchainKitProvider
          apiKey={process.env.VITE_ONCHAINKIT_API_KEY || 'your-api-key'}
          chain={base}
          config={{
            appearance: {
              mode: 'auto',
              theme: 'default',
            },
          }}
        >
          {children}
        </OnchainKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}