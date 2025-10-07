import React, { useState, useEffect } from 'react';
import { Trash2, Download, Share2, Eye } from 'lucide-react';
import { getSavedCards, deleteSavedCard } from '../utils/cardExport';
import CardPreview from './CardPreview';

export default function SavedCards() {
  const [savedCards, setSavedCards] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null);

  useEffect(() => {
    loadSavedCards();
  }, []);

  const loadSavedCards = () => {
    const cards = getSavedCards();
    setSavedCards(cards);
  };

  const handleDeleteCard = (cardId) => {
    if (window.confirm('Are you sure you want to delete this card?')) {
      deleteSavedCard(cardId);
      loadSavedCards();
      if (selectedCard?.id === cardId) {
        setSelectedCard(null);
      }
    }
  };

  const handleDownloadCard = async (card) => {
    try {
      const { downloadCard } = await import('../utils/cardExport');
      const cardElement = document.querySelector(`[data-card-id="${card.id}"]`);
      if (cardElement) {
        await downloadCard(cardElement, `${card.recipientName || 'birthday'}-card`);
      }
    } catch (err) {
      console.error('Error downloading card:', err);
      alert('Failed to download card. Please try again.');
    }
  };

  const handleShareCard = async (card) => {
    try {
      const { shareCard } = await import('../utils/cardExport');
      const cardElement = document.querySelector(`[data-card-id="${card.id}"]`);
      if (cardElement) {
        const result = await shareCard(cardElement, card);
        if (result.success) {
          if (result.method === 'clipboard') {
            alert('Card copied to clipboard!');
          } else if (result.method === 'download') {
            alert('Card downloaded!');
          }
        }
      }
    } catch (err) {
      console.error('Error sharing card:', err);
      alert('Failed to share card. Please try again.');
    }
  };

  if (savedCards.length === 0) {
    return (
      <div className="py-12 text-center">
        <div className="w-16 h-16 bg-surface rounded-lg flex items-center justify-center mx-auto mb-4">
          <Eye className="w-8 h-8 text-textMuted" />
        </div>
        <h3 className="text-lg font-semibold text-text mb-2">No Saved Cards</h3>
        <p className="text-textMuted">Create your first AI birthday card to see it here</p>
      </div>
    );
  }

  return (
    <div className="py-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-text mb-2">Saved Cards</h2>
        <p className="text-textMuted">Your personalized birthday cards</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {savedCards.map(card => (
          <div key={card.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
            {/* Card Preview */}
            <div className="relative">
              <div data-card-id={card.id}>
                <CardPreview 
                  card={card.design} 
                  message={card.message}
                  className="shadow-none"
                />
              </div>
              
              {/* Overlay Actions */}
              <div className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                <button
                  onClick={() => setSelectedCard(card)}
                  className="p-2 bg-white rounded-lg hover:bg-gray-100 transition-colors"
                  title="View Details"
                >
                  <Eye className="w-4 h-4 text-gray-700" />
                </button>
                <button
                  onClick={() => handleDownloadCard(card)}
                  className="p-2 bg-white rounded-lg hover:bg-gray-100 transition-colors"
                  title="Download"
                >
                  <Download className="w-4 h-4 text-gray-700" />
                </button>
                <button
                  onClick={() => handleShareCard(card)}
                  className="p-2 bg-white rounded-lg hover:bg-gray-100 transition-colors"
                  title="Share"
                >
                  <Share2 className="w-4 h-4 text-gray-700" />
                </button>
                <button
                  onClick={() => handleDeleteCard(card.id)}
                  className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Card Info */}
            <div className="p-4">
              <h3 className="font-semibold text-text mb-1">
                {card.recipientName ? `Card for ${card.recipientName}` : 'Birthday Card'}
              </h3>
              <p className="text-sm text-textMuted mb-2">
                Created {new Date(card.createdAt).toLocaleDateString()}
              </p>
              <div className="flex justify-between items-center text-xs text-textMuted">
                <span>Style: {card.design?.style || 'Custom'}</span>
                <span>Theme: {card.design?.theme || 'Birthday'}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Card Detail Modal */}
      {selectedCard && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-text">
                  {selectedCard.recipientName ? `Card for ${selectedCard.recipientName}` : 'Birthday Card'}
                </h3>
                <button
                  onClick={() => setSelectedCard(null)}
                  className="text-textMuted hover:text-text"
                >
                  ×
                </button>
              </div>

              <div className="mb-6">
                <CardPreview 
                  card={selectedCard.design} 
                  message={selectedCard.message}
                />
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => handleDownloadCard(selectedCard)}
                  className="btn-primary flex items-center space-x-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </button>
                <button
                  onClick={() => handleShareCard(selectedCard)}
                  className="btn-secondary flex items-center space-x-2"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </button>
                <button
                  onClick={() => handleDeleteCard(selectedCard.id)}
                  className="btn-secondary text-red-600 hover:bg-red-50 flex items-center space-x-2"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}