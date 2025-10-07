import React, { useState } from 'react';
import { X, Gift, Video, Image, DollarSign, Sparkles } from 'lucide-react';
import AICardGenerator from './AICardGenerator';

export default function GiftScheduler({ occasion, recipient, onSchedule, onSaveCard, onClose }) {
  const [activeTab, setActiveTab] = useState('crypto');
  const [showCardGenerator, setShowCardGenerator] = useState(false);
  const [savedCards, setSavedCards] = useState([]);
  const [giftData, setGiftData] = useState({
    giftType: 'crypto',
    cryptoAmount: '25',
    cryptoToken: 'USDC',
    videoMessage: false,
    nftCard: false,
    digitalCard: null,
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

  const handleCardSave = (cardData) => {
    // Save card globally
    const savedCard = onSaveCard?.(cardData);
    
    // Update local gift data
    setGiftData(prev => ({ 
      ...prev, 
      digitalCard: savedCard || cardData,
      giftType: 'digital_card'
    }));
    
    setShowCardGenerator(false);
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
            onClick={() => setActiveTab('card')}
            className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
              activeTab === 'card'
                ? 'text-primary border-b-2 border-primary bg-primary/5'
                : 'text-textMuted hover:text-text'
            }`}
          >
            <Sparkles className="w-4 h-4 mx-auto mb-1" />
            AI Card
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

          {/* AI Card Tab */}
          {activeTab === 'card' && (
            <div className="space-y-4">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-text mb-2">AI Birthday Card</h3>
                <p className="text-sm text-textMuted mb-6">
                  Create a personalized digital birthday card with AI-generated designs and messages
                </p>
              </div>

              {giftData.digitalCard ? (
                <div className="bg-surface rounded-lg p-4 border border-border">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-text">Card Created</h4>
                    <button
                      type="button"
                      onClick={() => setShowCardGenerator(true)}
                      className="text-primary hover:text-primary/80 text-sm font-medium"
                    >
                      Edit Card
                    </button>
                  </div>
                  <div className="bg-white rounded border p-3 mb-3">
                    <div className="text-xs text-textMuted mb-1">Preview:</div>
                    <div className="text-sm text-text">
                      {giftData.digitalCard.message?.substring(0, 100)}
                      {giftData.digitalCard.message?.length > 100 ? '...' : ''}
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-textMuted">Template:</span>
                    <span className="text-text">{giftData.digitalCard.template?.name || 'Custom'}</span>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowCardGenerator(true)}
                  className="w-full btn-primary flex items-center justify-center py-4"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Create AI Birthday Card
                </button>
              )}

              {/* Card Features */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-surface rounded-lg p-3 text-center">
                  <div className="text-2xl mb-2">🎨</div>
                  <div className="text-xs font-medium text-text">AI Design</div>
                  <div className="text-xs text-textMuted">Custom templates</div>
                </div>
                <div className="bg-surface rounded-lg p-3 text-center">
                  <div className="text-2xl mb-2">✍️</div>
                  <div className="text-xs font-medium text-text">AI Message</div>
                  <div className="text-xs text-textMuted">Personalized text</div>
                </div>
                <div className="bg-surface rounded-lg p-3 text-center">
                  <div className="text-2xl mb-2">🎯</div>
                  <div className="text-xs font-medium text-text">Customizable</div>
                  <div className="text-xs text-textMuted">Colors & fonts</div>
                </div>
                <div className="bg-surface rounded-lg p-3 text-center">
                  <div className="text-2xl mb-2">📱</div>
                  <div className="text-xs font-medium text-text">Shareable</div>
                  <div className="text-xs text-textMuted">Download & share</div>
                </div>
              </div>

              {/* Beta Notice */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-xs text-blue-800 font-medium">
                  ✨ New Feature: AI-powered birthday cards with personalized messages and designs!
                </p>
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

          {/* Summary */}
          <div className="bg-surface rounded-lg p-4">
            <h4 className="font-medium text-text mb-2">Summary</h4>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-textMuted">Gift Type:</span>
                <span className="text-text capitalize">
                  {activeTab === 'card' ? 'Digital Card' : activeTab}
                </span>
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
              {activeTab === 'card' && giftData.digitalCard && (
                <>
                  <div className="flex justify-between">
                    <span className="text-textMuted">Template:</span>
                    <span className="text-text">{giftData.digitalCard.template?.name || 'Custom'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-textMuted">Message:</span>
                    <span className="text-text">Personalized</span>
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
                    : activeTab === 'card' 
                    ? 'Free'
                    : giftData.budget}
                </span>
              </div>
            </div>
          </div>

          {/* Actions */}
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
                (activeTab === 'card' && !giftData.digitalCard) ||
                (activeTab === 'physical' && !giftData.physicalGiftCategory)
              }
            >
              Schedule Gift
            </button>
          </div>
        </form>
      </div>

      {/* AI Card Generator Modal */}
      {showCardGenerator && (
        <AICardGenerator
          occasion={occasion}
          recipient={recipient}
          onClose={() => setShowCardGenerator(false)}
          onSave={handleCardSave}
        />
      )}
    </div>
  );
}