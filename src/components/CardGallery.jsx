import React, { useState } from 'react';
import { Eye, Download, Share2, Edit3, Trash2, X } from 'lucide-react';
import html2canvas from 'html2canvas';

export default function CardGallery({ cards = [], onEdit, onDelete, onClose }) {
  const [selectedCard, setSelectedCard] = useState(null);

  const handleExport = async (card) => {
    try {
      // Create a temporary preview element
      const previewElement = document.createElement('div');
      previewElement.style.position = 'absolute';
      previewElement.style.left = '-9999px';
      previewElement.style.width = '400px';
      previewElement.style.height = '600px';
      previewElement.style.backgroundColor = card.cardData.colors.background;
      previewElement.style.padding = '32px';
      previewElement.style.display = 'flex';
      previewElement.style.flexDirection = 'column';
      previewElement.style.justifyContent = 'space-between';
      previewElement.style.fontFamily = 'Inter, sans-serif';

      previewElement.innerHTML = `
        <div style="text-align: center;">
          <h1 style="font-size: 32px; font-weight: bold; margin-bottom: 8px; color: ${card.cardData.colors.primary};">
            Happy Birthday!
          </h1>
          <p style="font-size: 20px; color: ${card.cardData.colors.secondary};">
            ${card.cardData.recipientName}
          </p>
        </div>
        <div style="text-align: center;">
          <div style="width: 128px; height: 128px; border-radius: 50%; background-color: ${card.cardData.colors.primary}20; display: flex; align-items: center; justify-content: center; margin: 0 auto; font-size: 64px;">
            🎂
          </div>
        </div>
        <div style="text-align: center;">
          <p style="font-size: 16px; line-height: 1.5; color: ${card.cardData.colors.primary};">
            ${card.cardData.message}
          </p>
        </div>
      `;

      document.body.appendChild(previewElement);

      const canvas = await html2canvas(previewElement, {
        backgroundColor: card.cardData.colors.background,
        scale: 2
      });

      document.body.removeChild(previewElement);

      const link = document.createElement('a');
      link.download = `birthday-card-${card.cardData.recipientName.replace(/\s+/g, '-').toLowerCase()}.png`;
      link.href = canvas.toDataURL();
      link.click();
    } catch (error) {
      console.error('Error exporting card:', error);
    }
  };

  const handleShare = async (card) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Birthday Card for ${card.cardData.recipientName}`,
          text: `Check out this personalized birthday card!`,
          url: window.location.href
        });
      } catch (error) {
        console.error('Error sharing card:', error);
      }
    }
  };

  if (cards.length === 0) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg w-full max-w-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-text">Card Gallery</h3>
            <button
              onClick={onClose}
              className="p-2 hover:bg-surface rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-textMuted" />
            </button>
          </div>
          
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="text-2xl">🎨</div>
            </div>
            <h4 className="font-medium text-text mb-2">No Cards Yet</h4>
            <p className="text-textMuted">Create your first AI birthday card to see it here!</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg w-full max-w-6xl max-h-[95vh] overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-text">Card Gallery</h3>
            <button
              onClick={onClose}
              className="p-2 hover:bg-surface rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-textMuted" />
            </button>
          </div>
          <p className="text-sm text-textMuted mt-1">{cards.length} saved cards</p>
        </div>

        <div className="flex h-[calc(95vh-120px)]">
          {/* Card List */}
          <div className="w-80 border-r border-border overflow-y-auto">
            <div className="p-4 space-y-3">
              {cards.map((card) => (
                <div
                  key={card.id}
                  className={`p-4 rounded-lg border cursor-pointer transition-all ${
                    selectedCard?.id === card.id
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                  onClick={() => setSelectedCard(card)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-text truncate">
                      {card.cardData.recipientName}'s Card
                    </h4>
                    <div className="flex space-x-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onEdit?.(card);
                        }}
                        className="p-1 hover:bg-surface rounded text-textMuted hover:text-text"
                      >
                        <Edit3 className="w-3 h-3" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDelete?.(card.id);
                        }}
                        className="p-1 hover:bg-surface rounded text-textMuted hover:text-red-500"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-textMuted mb-2">
                    {new Date(card.createdAt).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-text line-clamp-2">
                    {card.cardData.message?.substring(0, 80)}
                    {card.cardData.message?.length > 80 ? '...' : ''}
                  </p>
                  <div className="flex space-x-1 mt-2">
                    <div 
                      className="w-3 h-3 rounded-full border border-white"
                      style={{ backgroundColor: card.cardData.colors.primary }}
                    />
                    <div 
                      className="w-3 h-3 rounded-full border border-white"
                      style={{ backgroundColor: card.cardData.colors.secondary }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card Preview */}
          <div className="flex-1 flex items-center justify-center bg-gray-50 p-8">
            {selectedCard ? (
              <div className="relative">
                <div 
                  className="relative bg-white rounded-lg shadow-lg overflow-hidden"
                  style={{ 
                    width: '400px', 
                    height: '600px',
                    backgroundColor: selectedCard.cardData.colors.background 
                  }}
                >
                  <div className="absolute inset-0 p-8 flex flex-col justify-between">
                    {/* Header */}
                    <div className="text-center">
                      <h1 
                        className="text-3xl font-bold mb-2"
                        style={{ color: selectedCard.cardData.colors.primary }}
                      >
                        Happy Birthday!
                      </h1>
                      <p 
                        className="text-xl"
                        style={{ color: selectedCard.cardData.colors.secondary }}
                      >
                        {selectedCard.cardData.recipientName}
                      </p>
                    </div>

                    {/* Decorative Elements */}
                    <div className="flex justify-center">
                      <div 
                        className="w-32 h-32 rounded-full flex items-center justify-center text-6xl"
                        style={{ backgroundColor: `${selectedCard.cardData.colors.primary}20` }}
                      >
                        🎂
                      </div>
                    </div>

                    {/* Message */}
                    <div className="text-center">
                      <p 
                        className="text-sm leading-relaxed"
                        style={{ color: selectedCard.cardData.colors.primary }}
                      >
                        {selectedCard.cardData.message}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="absolute -bottom-16 left-0 right-0 flex justify-center space-x-3">
                  <button
                    onClick={() => handleExport(selectedCard)}
                    className="btn-secondary flex items-center"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </button>
                  <button
                    onClick={() => handleShare(selectedCard)}
                    className="btn-secondary flex items-center"
                  >
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </button>
                  <button
                    onClick={() => onEdit?.(selectedCard)}
                    className="btn-primary flex items-center"
                  >
                    <Edit3 className="w-4 h-4 mr-2" />
                    Edit
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center text-textMuted">
                <Eye className="w-12 h-12 mx-auto mb-2" />
                <p>Select a card to preview</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}