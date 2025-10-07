import { useAccount, useBalance, useDisconnect } from 'wagmi'
import { base } from 'wagmi/chains'

export function useWallet() {
  const { address, isConnected, chainId } = useAccount()
  const { disconnect } = useDisconnect()
  
  const { data: balance, isLoading: balanceLoading } = useBalance({
    address,
    chainId: base.id,
  })

  const isOnCorrectChain = chainId === base.id

  return {
    address,
    isConnected,
    isOnCorrectChain,
    balance,
    balanceLoading,
    disconnect,
    chainId,
  }
}