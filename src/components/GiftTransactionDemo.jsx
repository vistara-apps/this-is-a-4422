import React, { useState } from 'react';
import { parseEther } from 'viem';
import { useAccount } from 'wagmi';
import TransactionComponent from './TransactionComponent';
import { Gift, Send } from 'lucide-react';

export default function GiftTransactionDemo({ recipient, amount }) {
  const [isOpen, setIsOpen] = useState(false);
  const { address, isConnected } = useAccount();

  // Example transaction call for sending ETH
  const transactionCalls = [
    {
      to: recipient?.walletAddress || '0x0000000000000000000000000000000000000000',
      value: parseEther(amount?.toString() || '0.01'),
      data: '0x', // Empty data for simple ETH transfer
    },
  ];

  const handleSuccess = (response) => {
    console.log('Transaction successful:', response);
    setIsOpen(false);
    // Handle successful transaction (update UI, show confirmation, etc.)
  };

  const handleError = (error) => {
    console.error('Transaction failed:', error);
    // Handle transaction error (show error message, etc.)
  };

  if (!isConnected) {
    return (
      <div className="card p-4 text-center">
        <Gift className="w-8 h-8 text-gray-400 mx-auto mb-2" />
        <p className="text-textMuted">Connect your wallet to send crypto gifts</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="btn-primary w-full flex items-center justify-center space-x-2"
      >
        <Send className="w-4 h-4" />
        <span>Send Crypto Gift</span>
      </button>

      {isOpen && (
        <div className="card p-4 space-y-4">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-text mb-2">Send Gift</h3>
            <p className="text-sm text-textMuted">
              Sending {amount || '0.01'} ETH to {recipient?.name || 'recipient'}
            </p>
            <p className="text-xs text-textMuted font-mono mt-1">
              {recipient?.walletAddress?.slice(0, 6)}...{recipient?.walletAddress?.slice(-4)}
            </p>
          </div>

          <TransactionComponent
            calls={transactionCalls}
            onSuccess={handleSuccess}
            onError={handleError}
            buttonText="Send Gift"
          />

          <button
            onClick={() => setIsOpen(false)}
            className="btn-secondary w-full"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}