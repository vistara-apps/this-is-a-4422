import React from 'react';

export default function CardPreview({ card, message, className = '' }) {
  if (!card) return null;

  return (
    <div className={`bg-white rounded-lg shadow-lg overflow-hidden ${className}`} data-card-preview>
      {/* Card Canvas */}
      <div 
        className="relative w-full aspect-[3/4] bg-gradient-to-br from-gray-100 to-gray-200"
        style={{
          backgroundImage: card.backgroundUrl ? `url(${card.backgroundUrl})` : undefined,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Overlay for better text visibility */}
        <div className="absolute inset-0 bg-black/20"></div>
        
        {/* Card Elements */}
        <div className="relative w-full h-full">
          {card.elements?.map((element, index) => (
            <div
              key={index}
              className="absolute"
              style={{
                left: `${(element.position?.x || 0) / 400 * 100}%`,
                top: `${(element.position?.y || 0) / 600 * 100}%`,
                transform: 'translate(-50%, -50%)',
                ...element.style
              }}
            >
              {element.type === 'text' && (
                <div
                  style={{
                    fontSize: element.style?.fontSize || '24px',
                    fontFamily: element.style?.fontFamily || 'Inter, sans-serif',
                    color: element.style?.color || '#000000',
                    textAlign: element.style?.textAlign || 'center',
                    fontWeight: element.style?.fontWeight || 'normal',
                    textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
                  }}
                >
                  {element.content}
                </div>
              )}
              {element.type === 'decoration' && (
                <div
                  style={{
                    fontSize: element.style?.fontSize || '32px',
                    filter: 'drop-shadow(2px 2px 4px rgba(0,0,0,0.3))'
                  }}
                >
                  {element.content}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Message Section */}
      {message && (
        <div className="p-4 bg-white border-t border-gray-200">
          <p className="text-sm text-gray-700 leading-relaxed italic">
            "{message}"
          </p>
        </div>
      )}

      {/* Card Info */}
      <div className="px-4 py-2 bg-gray-50 border-t border-gray-200">
        <div className="flex justify-between items-center text-xs text-gray-500">
          <span>Style: {card.style}</span>
          <span>Theme: {card.theme}</span>
        </div>
      </div>
    </div>
  );
}