import React from 'react';
import {
  Transaction,
  TransactionButton,
  TransactionSponsor,
  TransactionStatus,
  TransactionStatusAction,
  TransactionStatusLabel,
} from '@coinbase/onchainkit/transaction';
import { useAccount } from 'wagmi';

export default function TransactionComponent({ 
  calls, 
  onSuccess, 
  onError, 
  buttonText = "Send Transaction",
  className = ""
}) {
  const { address } = useAccount();

  if (!address) {
    return (
      <div className="text-center p-4">
        <p className="text-textMuted">Please connect your wallet to make transactions</p>
      </div>
    );
  }

  return (
    <div className={`space-y-4 ${className}`}>
      <Transaction
        calls={calls}
        onSuccess={onSuccess}
        onError={onError}
        chainId={8453} // Base mainnet
      >
        <TransactionButton 
          className="btn-primary w-full"
          text={buttonText}
        />
        <TransactionSponsor />
        <TransactionStatus>
          <TransactionStatusLabel />
          <TransactionStatusAction />
        </TransactionStatus>
      </Transaction>
    </div>
  );
}