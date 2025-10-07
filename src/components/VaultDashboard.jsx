import React, { useState } from 'react';
import { Wallet, Plus, TrendingUp, Calendar, DollarSign, ArrowUpRight, AlertCircle } from 'lucide-react';
import { format } from 'date-fns';
import { useWallet } from '../hooks/useWallet';
import { WalletConnectionButton } from './WalletConnection';

export default function VaultDashboard({ balance, scheduledGifts, onAddFunds }) {
  const [showAddFunds, setShowAddFunds] = useState(false);
  const [fundAmount, setFundAmount] = useState('');
  const { isConnected, address, balance: walletBalance, isOnCorrectChain } = useWallet();

  // Calculate upcoming commitments (next 30 days)
  const upcomingCommitments = scheduledGifts
    .filter(gift => gift.status === 'scheduled')
    .reduce((total, gift) => total + parseFloat(gift.cryptoAmount || 0), 0);

  // Mock data for spending analytics
  const monthlySpending = [
    { month: 'Jan', amount: 125 },
    { month: 'Feb', amount: 89 },
    { month: 'Mar', amount: 156 },
    { month: 'Apr', amount: 78 },
    { month: 'May', amount: 234 }
  ];

  const recentTransactions = [
    { id: 1, recipient: 'Sarah Chen', amount: 25, date: '2024-01-15', type: 'Birthday Gift' },
    { id: 2, recipient: 'Michael Rodriguez', amount: 50, date: '2024-01-10', type: 'Anniversary' },
    { id: 3, recipient: 'Vault Deposit', amount: 200, date: '2024-01-08', type: 'Deposit', isDeposit: true }
  ];

  const handleAddFunds = (e) => {
    e.preventDefault();
    if (fundAmount && parseFloat(fundAmount) > 0) {
      onAddFunds(parseFloat(fundAmount));
      setFundAmount('');
      setShowAddFunds(false);
    }
  };

  return (
    <div className="py-6 space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-text mb-2">Gift Vault</h2>
        <p className="text-textMuted">Manage your gifting budget</p>
      </div>

      {/* Wallet Connection Status */}
      {!isConnected && (
        <div className="card p-6 border-warning/20 bg-warning/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <AlertCircle className="w-5 h-5 text-warning" />
              <div>
                <p className="font-medium text-text">Connect Your Wallet</p>
                <p className="text-sm text-textMuted">Connect your wallet to manage funds on Base network</p>
              </div>
            </div>
            <WalletConnectionButton />
          </div>
        </div>
      )}

      {isConnected && !isOnCorrectChain && (
        <div className="card p-6 border-red-200 bg-red-50">
          <div className="flex items-center space-x-3">
            <AlertCircle className="w-5 h-5 text-red-500" />
            <div>
              <p className="font-medium text-red-800">Wrong Network</p>
              <p className="text-sm text-red-600">Please switch to Base network to use GiftChain</p>
            </div>
          </div>
        </div>
      )}

      {/* Balance Card */}
      <div className="card p-6 bg-gradient-to-r from-primary to-primary/80 text-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-white/80 text-sm">Vault Balance</p>
            <p className="text-3xl font-bold">${balance.toFixed(2)}</p>
            <p className="text-white/80 text-sm">USDC</p>
            {isConnected && walletBalance && (
              <p className="text-white/60 text-xs mt-1">
                Wallet: {parseFloat(walletBalance.formatted).toFixed(4)} {walletBalance.symbol}
              </p>
            )}
          </div>
          <Wallet className="w-8 h-8 text-white/80" />
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-white/20">
          <div>
            <p className="text-white/80 text-sm">Upcoming Commitments</p>
            <p className="text-lg font-semibold">${upcomingCommitments.toFixed(2)}</p>
          </div>
          <button
            onClick={() => setShowAddFunds(true)}
            className="bg-white text-primary px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors flex items-center"
          >
            <Plus className="w-4 h-4 mr-1" />
            Add Funds
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-textMuted text-sm">Scheduled Gifts</p>
              <p className="text-2xl font-bold text-text">{scheduledGifts.length}</p>
            </div>
            <Calendar className="w-6 h-6 text-primary" />
          </div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-textMuted text-sm">This Month</p>
              <p className="text-2xl font-bold text-text">$234</p>
            </div>
            <TrendingUp className="w-6 h-6 text-accent" />
          </div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-textMuted text-sm">Avg Gift</p>
              <p className="text-2xl font-bold text-text">$47</p>
            </div>
            <DollarSign className="w-6 h-6 text-warning" />
          </div>
        </div>
      </div>

      {/* Spending Chart (Simplified) */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-text mb-4">Monthly Spending</h3>
        <div className="space-y-3">
          {monthlySpending.map(month => (
            <div key={month.month} className="flex items-center justify-between">
              <span className="text-textMuted text-sm w-12">{month.month}</span>
              <div className="flex-1 mx-4">
                <div className="bg-surface rounded-full h-2 overflow-hidden">
                  <div 
                    className="bg-primary h-full rounded-full transition-all duration-300"
                    style={{ width: `${(month.amount / 250) * 100}%` }}
                  />
                </div>
              </div>
              <span className="text-text text-sm font-medium w-12 text-right">${month.amount}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text">Recent Activity</h3>
          <button className="text-primary text-sm font-medium hover:underline">
            View All
          </button>
        </div>
        
        <div className="space-y-3">
          {recentTransactions.map(tx => (
            <div key={tx.id} className="flex items-center justify-between py-2">
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  tx.isDeposit ? 'bg-accent/10' : 'bg-primary/10'
                }`}>
                  {tx.isDeposit ? (
                    <ArrowUpRight className="w-4 h-4 text-accent" />
                  ) : (
                    <DollarSign className="w-4 h-4 text-primary" />
                  )}
                </div>
                <div>
                  <p className="text-text font-medium text-sm">{tx.recipient}</p>
                  <p className="text-textMuted text-xs">{tx.type}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-medium text-sm ${
                  tx.isDeposit ? 'text-accent' : 'text-text'
                }`}>
                  {tx.isDeposit ? '+' : '-'}${tx.amount}
                </p>
                <p className="text-textMuted text-xs">{format(new Date(tx.date), 'MMM d')}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Funds Modal */}
      {showAddFunds && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-text mb-4">Add Funds to Vault</h3>
            
            <form onSubmit={handleAddFunds} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Amount (USDC)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="1"
                  value={fundAmount}
                  onChange={(e) => setFundAmount(e.target.value)}
                  className="input-field"
                  placeholder="Enter amount..."
                  autoFocus
                />
              </div>
              
              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => setShowAddFunds(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary flex-1"
                  disabled={!fundAmount || parseFloat(fundAmount) <= 0}
                >
                  Add Funds
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}