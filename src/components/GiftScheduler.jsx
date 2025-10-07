import React, { useState } from 'react';
import { X, Gift, Video, Image, DollarSign, Wallet } from 'lucide-react';
import { Transaction, TransactionButton, TransactionStatus, TransactionStatusLabel, TransactionStatusAction } from '@coinbase/onchainkit/transaction';
import { useAccount } from 'wagmi';
import AIGiftSuggestions from './AIGiftSuggestions';

export default function GiftScheduler({ occasion, recipient, onSchedule, onClose }) {
  const { address, isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState('crypto');
  const [showAISuggestions, setShowAISuggestions] = useState(false);
  const [giftData, setGiftData] = useState({
    giftType: 'crypto',
    cryptoAmount: '25',
    cryptoToken: 'USDC',
    videoMessage: false,
    nftCard: false,
    physicalGiftCategory: '',
    budget: 50
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSchedule({
      ...giftData,
      executionDate: occasion.occasionDate,
      status: 'scheduled'
    });
  };

  const cryptoTokens = [
    { symbol: 'USDC', name: 'USD Coin', icon: '💰' },
    { symbol: 'ETH', name: 'Ethereum', icon: '⟠' }
  ];

  const physicalCategories = [
    { id: 'books', name: 'Books', icon: '📚' },
    { id: 'coffee', name: 'Coffee & Tea', icon: '☕' },
    { id: 'plants', name: 'Plants', icon: '🌱' },
    { id: 'tech', name: 'Tech Accessories', icon: '🔌' },
    { id: 'fashion', name: 'Fashion', icon: '👕' }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h3 className="text-lg font-semibold text-text">Schedule Gift</h3>
            <p className="text-sm text-textMuted">
              {occasion.name} • {recipient.name}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-surface rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-textMuted" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border">
          <button
            onClick={() => setActiveTab('crypto')}
            className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
              activeTab === 'crypto'
                ? 'text-primary border-b-2 border-primary bg-primary/5'
                : 'text-textMuted hover:text-text'
            }`}
          >
            <DollarSign className="w-4 h-4 mx-auto mb-1" />
            Crypto
          </button>
          <button
            onClick={() => setActiveTab('physical')}
            className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
              activeTab === 'physical'
                ? 'text-primary border-b-2 border-primary bg-primary/5'
                : 'text-textMuted hover:text-text'
            }`}
          >
            <Gift className="w-4 h-4 mx-auto mb-1" />
            Physical
          </button>
          <button
            onClick={() => setActiveTab('ai')}
            className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
              activeTab === 'ai'
                ? 'text-primary border-b-2 border-primary bg-primary/5'
                : 'text-textMuted hover:text-text'
            }`}
          >
            <Wallet className="w-4 h-4 mx-auto mb-1" />
            AI Ideas
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Crypto Tab */}
          {activeTab === 'crypto' && (
            <div className="space-y-4">
              {/* Token Selection */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Token
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {cryptoTokens.map(token => (
                    <button
                      key={token.symbol}
                      type="button"
                      onClick={() => setGiftData(prev => ({ ...prev, cryptoToken: token.symbol }))}
                      className={`p-3 rounded-lg border transition-colors text-left ${
                        giftData.cryptoToken === token.symbol
                          ? 'border-primary bg-primary/5 text-primary'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <span className="text-lg">{token.icon}</span>
                        <div>
                          <p className="font-medium text-sm">{token.symbol}</p>
                          <p className="text-xs text-textMuted">{token.name}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Amount */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Amount ({giftData.cryptoToken})
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="1"
                  value={giftData.cryptoAmount}
                  onChange={(e) => setGiftData(prev => ({ ...prev, cryptoAmount: e.target.value }))}
                  className="input-field"
                  placeholder="25.00"
                />
                <div className="flex space-x-2 mt-2">
                  {[10, 25, 50, 100].map(amount => (
                    <button
                      key={amount}
                      type="button"
                      onClick={() => setGiftData(prev => ({ ...prev, cryptoAmount: amount.toString() }))}
                      className="px-3 py-1 text-xs bg-surface hover:bg-border rounded-full transition-colors"
                    >
                      ${amount}
                    </button>
                  ))}
                </div>
              </div>

              {/* Video Message */}
              <div className="flex items-center justify-between p-3 bg-surface rounded-lg">
                <div className="flex items-center space-x-3">
                  <Video className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium text-text">Video Message</p>
                    <p className="text-xs text-textMuted">Record a personal message</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={giftData.videoMessage}
                    onChange={(e) => setGiftData(prev => ({ ...prev, videoMessage: e.target.checked }))}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>

              {/* NFT Card */}
              <div className="flex items-center justify-between p-3 bg-surface rounded-lg">
                <div className="flex items-center space-x-3">
                  <Image className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium text-text">NFT Greeting Card</p>
                    <p className="text-xs text-textMuted">Mint a special card</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={giftData.nftCard}
                    onChange={(e) => setGiftData(prev => ({ ...prev, nftCard: e.target.checked }))}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          )}

          {/* Physical Tab */}
          {activeTab === 'physical' && (
            <div className="space-y-4">
              {/* Category Selection */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Gift Category
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {physicalCategories.map(category => (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => setGiftData(prev => ({ ...prev, physicalGiftCategory: category.id }))}
                      className={`p-3 rounded-lg border transition-colors text-center ${
                        giftData.physicalGiftCategory === category.id
                          ? 'border-primary bg-primary/5 text-primary'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <span className="text-2xl block mb-1">{category.icon}</span>
                      <p className="text-xs font-medium">{category.name}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Budget */}
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Budget Range
                </label>
                <input
                  type="range"
                  min="10"
                  max="200"
                  step="10"
                  value={giftData.budget}
                  onChange={(e) => setGiftData(prev => ({ ...prev, budget: parseInt(e.target.value) }))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-textMuted mt-1">
                  <span>$10</span>
                  <span className="font-medium text-text">${giftData.budget}</span>
                  <span>$200</span>
                </div>
              </div>

              {/* Beta Notice */}
              <div className="bg-warning/10 border border-warning/20 rounded-lg p-3">
                <p className="text-xs text-warning font-medium">
                  🚧 Physical gifts are in beta. We'll confirm the specific item 7 days before the occasion.
                </p>
              </div>
            </div>
          )}

          {/* AI Suggestions Tab */}
          {activeTab === 'ai' && (
            <div className="space-y-4">
              <AIGiftSuggestions
                recipient={recipient}
                budget={giftData.budget}
                onAddGift={(suggestion) => {
                  setGiftData(prev => ({
                    ...prev,
                    physicalGiftCategory: suggestion.category.toLowerCase(),
                    budget: suggestion.price,
                    giftType: 'physical'
                  }));
                  setActiveTab('physical');
                }}
              />
            </div>
          )}

          {/* Summary */}
          {activeTab !== 'ai' && (
            <div className="bg-surface rounded-lg p-4">
              <h4 className="font-medium text-text mb-2">Summary</h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-textMuted">Gift Type:</span>
                  <span className="text-text capitalize">{activeTab}</span>
                </div>
              {activeTab === 'crypto' && (
                <>
                  <div className="flex justify-between">
                    <span className="text-textMuted">Amount:</span>
                    <span className="text-text">{giftData.cryptoAmount} {giftData.cryptoToken}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-textMuted">Fee (3%):</span>
                    <span className="text-text">${(parseFloat(giftData.cryptoAmount) * 0.03).toFixed(2)}</span>
                  </div>
                </>
              )}
              {activeTab === 'physical' && (
                <div className="flex justify-between">
                  <span className="text-textMuted">Budget:</span>
                  <span className="text-text">~${giftData.budget}</span>
                </div>
              )}
                <div className="flex justify-between font-medium pt-2 border-t border-border">
                  <span className="text-text">Total:</span>
                  <span className="text-text">
                    ${activeTab === 'crypto' 
                      ? (parseFloat(giftData.cryptoAmount) * 1.03).toFixed(2)
                      : giftData.budget}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          {activeTab !== 'ai' && (
            <div className="flex space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary flex-1"
              disabled={
                (activeTab === 'crypto' && !giftData.cryptoAmount) ||
                (activeTab === 'physical' && !giftData.physicalGiftCategory)
              }
            >
              Schedule Gift
            </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}