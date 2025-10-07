import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { useCallback } from 'react';

export function useWallet() {
  const { address, isConnected, isConnecting, isDisconnected } = useAccount();
  const { connect, connectors, error, isLoading, pendingConnector } = useConnect();
  const { disconnect } = useDisconnect();

  const connectWallet = useCallback((connector) => {
    if (connector) {
      connect({ connector });
    }
  }, [connect]);

  const disconnectWallet = useCallback(() => {
    disconnect();
  }, [disconnect]);

  // Get the Coinbase Wallet connector
  const coinbaseConnector = connectors.find(
    (connector) => connector.name === 'Coinbase Wallet'
  );

  // Get the MetaMask connector
  const metaMaskConnector = connectors.find(
    (connector) => connector.name === 'MetaMask'
  );

  return {
    address,
    isConnected,
    isConnecting,
    isDisconnected,
    isLoading,
    error,
    pendingConnector,
    connectors,
    coinbaseConnector,
    metaMaskConnector,
    connectWallet,
    disconnectWallet,
  };
}