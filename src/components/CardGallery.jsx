import React from 'react';
import { Eye, Download, Share2 } from 'lucide-react';

export default function CardGallery({ cards = [] }) {
  const sampleCards = [
    {
      id: 1,
      recipientName: 'Sarah',
      theme: 'elegant',
      preview: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      message: 'Happy Birthday Sarah! ✨'
    },
    {
      id: 2,
      recipientName: 'Michael',
      theme: 'playful',
      preview: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
      message: 'Hey Michael! 🎉'
    },
    {
      id: 3,
      recipientName: 'Emma',
      theme: 'vintage',
      preview: 'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)',
      message: 'Dear Emma 🌹'
    }
  ];

  const displayCards = cards.length > 0 ? cards : sampleCards;

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-text">Recent Cards</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {displayCards.map(card => (
          <div key={card.id} className="card overflow-hidden group hover:shadow-cardHover transition-shadow">
            <div 
              className="h-32 flex items-center justify-center text-white font-semibold"
              style={{ background: card.preview }}
            >
              {card.message}
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium">{card.recipientName}</span>
                <span className="text-xs text-textMuted capitalize">{card.theme}</span>
              </div>
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="flex-1 text-xs py-2 px-3 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors flex items-center justify-center gap-1">
                  <Eye className="w-3 h-3" />
                  View
                </button>
                <button className="flex-1 text-xs py-2 px-3 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-1">
                  <Download className="w-3 h-3" />
                  Save
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}