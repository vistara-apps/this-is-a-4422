import React from 'react'
import {
  Transaction,
  TransactionButton,
  TransactionSponsor,
  TransactionStatus,
  TransactionStatusAction,
  TransactionStatusLabel,
} from '@coinbase/onchainkit/transaction'
import { useAccount } from 'wagmi'

export default function TransactionComponent({ 
  calls, 
  onSuccess, 
  onError, 
  children,
  className = "btn-primary"
}) {
  const { address } = useAccount()

  if (!address) {
    return (
      <button className="btn-secondary" disabled>
        Connect Wallet First
      </button>
    )
  }

  return (
    <Transaction
      calls={calls}
      onSuccess={onSuccess}
      onError={onError}
    >
      <TransactionButton className={className}>
        {children}
      </TransactionButton>
      <TransactionSponsor />
      <TransactionStatus>
        <TransactionStatusLabel />
        <TransactionStatusAction />
      </TransactionStatus>
    </Transaction>
  )
}