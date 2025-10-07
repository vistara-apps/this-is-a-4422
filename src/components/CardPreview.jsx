import React, { useState, useRef, useEffect } from 'react';
import { Edit3, Type, Palette, RotateCcw, Sparkles, Download, Share2 } from 'lucide-react';

export default function CardPreview({ card, recipientData, onEdit, onRegenerate, onDownload, onShare }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedMessage, setEditedMessage] = useState(card.message);
  const [selectedElement, setSelectedElement] = useState(null);
  const cardRef = useRef(null);

  useEffect(() => {
    setEditedMessage(card.message);
  }, [card.message]);

  const handleSaveEdit = () => {
    // Update the card with edited message
    card.message = editedMessage;
    setIsEditing(false);
    setSelectedElement(null);
  };

  const handleCancelEdit = () => {
    setEditedMessage(card.message);
    setIsEditing(false);
    setSelectedElement(null);
  };

  const renderCardElement = (element, index) => {
    const isSelected = selectedElement === index;
    
    switch (element.type) {
      case 'background':
        return (
          <div
            key={index}
            className="absolute inset-0 rounded-2xl"
            style={{
              background: element.style.backgroundImage || element.style.backgroundColor
            }}
          />
        );

      case 'title':
        return (
          <div
            key={index}
            className={`absolute transition-all duration-200 ${
              isSelected ? 'ring-2 ring-primary ring-offset-2' : ''
            }`}
            style={{
              top: element.style.marginTop,
              left: '50%',
              transform: 'translateX(-50%)',
              fontSize: element.style.fontSize,
              fontFamily: element.style.fontFamily,
              color: element.style.color,
              textAlign: element.style.textAlign,
              fontWeight: element.style.fontWeight,
              textShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
            onClick={() => isEditing && setSelectedElement(index)}
          >
            {element.content}
          </div>
        );

      case 'name':
        return (
          <div
            key={index}
            className={`absolute transition-all duration-200 ${
              isSelected ? 'ring-2 ring-primary ring-offset-2' : ''
            }`}
            style={{
              top: '120px',
              left: '50%',
              transform: 'translateX(-50%)',
              fontSize: element.style.fontSize,
              fontFamily: element.style.fontFamily,
              color: element.style.color,
              textAlign: element.style.textAlign,
              fontWeight: element.style.fontWeight,
              textShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
            onClick={() => isEditing && setSelectedElement(index)}
          >
            {element.content}
          </div>
        );

      case 'decorations':
        return (
          <div
            key={index}
            className={`absolute flex justify-center space-x-4 transition-all duration-200 ${
              isSelected ? 'ring-2 ring-primary ring-offset-2 rounded' : ''
            }`}
            style={{
              top: '180px',
              left: '50%',
              transform: 'translateX(-50%)',
              fontSize: element.style.fontSize
            }}
            onClick={() => isEditing && setSelectedElement(index)}
          >
            {element.content.map((decoration, i) => (
              <span
                key={i}
                className="animate-bounce"
                style={{ animationDelay: `${i * 0.1}s`, animationDuration: '2s' }}
              >
                {decoration}
              </span>
            ))}
          </div>
        );

      case 'message':
        return (
          <div
            key={index}
            className={`absolute transition-all duration-200 ${
              isSelected ? 'ring-2 ring-primary ring-offset-2' : ''
            }`}
            style={{
              top: '260px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: 'calc(100% - 60px)',
              fontSize: element.style.fontSize,
              fontFamily: element.style.fontFamily,
              color: element.style.color,
              textAlign: element.style.textAlign,
              lineHeight: element.style.lineHeight,
              padding: element.style.padding,
              backgroundColor: element.style.backgroundColor,
              borderRadius: element.style.borderRadius,
              border: element.style.border,
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}
            onClick={() => isEditing && setSelectedElement(index)}
          >
            {isEditing && selectedElement === index ? (
              <textarea
                value={editedMessage}
                onChange={(e) => setEditedMessage(e.target.value)}
                className="w-full h-32 bg-transparent border-none outline-none resize-none"
                style={{
                  fontSize: element.style.fontSize,
                  fontFamily: element.style.fontFamily,
                  color: element.style.color,
                  textAlign: element.style.textAlign,
                  lineHeight: element.style.lineHeight
                }}
                autoFocus
              />
            ) : (
              <div className="whitespace-pre-line">
                {editedMessage}
              </div>
            )}
          </div>
        );

      case 'bottomDecorations':
        return (
          <div
            key={index}
            className={`absolute flex justify-center space-x-3 transition-all duration-200 ${
              isSelected ? 'ring-2 ring-primary ring-offset-2 rounded' : ''
            }`}
            style={{
              bottom: '40px',
              left: '50%',
              transform: 'translateX(-50%)',
              fontSize: element.style.fontSize
            }}
            onClick={() => isEditing && setSelectedElement(index)}
          >
            {element.content.map((decoration, i) => (
              <span
                key={i}
                className="animate-pulse"
                style={{ animationDelay: `${i * 0.2}s`, animationDuration: '3s' }}
              >
                {decoration}
              </span>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Card Display */}
      <div className="flex justify-center">
        <div className="relative">
          {/* Card Container */}
          <div
            ref={cardRef}
            data-card-preview
            className={`relative bg-white rounded-2xl shadow-2xl transition-all duration-300 ${
              isEditing ? 'ring-4 ring-primary/20' : ''
            }`}
            style={{
              width: card.layout.cardSize.width,
              height: card.layout.cardSize.height
            }}
          >
            {card.layout.elements.map((element, index) => 
              renderCardElement(element, index)
            )}
          </div>

          {/* Edit Overlay */}
          {isEditing && (
            <div className="absolute inset-0 bg-black/10 rounded-2xl pointer-events-none" />
          )}
        </div>
      </div>

      {/* Card Info */}
      <div className="bg-surface rounded-lg p-4 border border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-text">
              Birthday Card for {recipientData.name}
            </h3>
            <p className="text-sm text-textMuted">
              Theme: {card.theme.name} • Generated: {new Date(card.metadata.generatedAt).toLocaleString()}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
              Age {recipientData.age}
            </span>
            <span className="px-2 py-1 bg-secondary/10 text-secondary text-xs rounded-full">
              AI Generated
            </span>
          </div>
        </div>
      </div>

      {/* Edit Controls */}
      {isEditing ? (
        <div className="bg-white rounded-lg p-4 border border-border space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-medium text-text">Edit Mode</h4>
            <div className="flex items-center space-x-2">
              <button
                onClick={handleCancelEdit}
                className="px-4 py-2 text-textMuted hover:text-text border border-border rounded-lg hover:bg-surface transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEdit}
                className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
              >
                Save Changes
              </button>
            </div>
          </div>

          <div className="text-sm text-textMuted">
            Click on any text element in the card to edit it. The message box is currently editable.
          </div>

          {selectedElement !== null && (
            <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
              <p className="text-sm text-primary font-medium">
                Editing: {card.layout.elements[selectedElement]?.type || 'Element'}
              </p>
              <p className="text-xs text-textMuted mt-1">
                Make your changes and click "Save Changes" when done.
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-wrap gap-3 justify-center">
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center space-x-2 px-4 py-2 border border-border rounded-lg hover:border-primary hover:text-primary transition-colors"
          >
            <Edit3 className="w-4 h-4" />
            <span>Edit Message</span>
          </button>
          
          <button
            onClick={onRegenerate}
            className="flex items-center space-x-2 px-4 py-2 border border-border rounded-lg hover:border-secondary hover:text-secondary transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            <span>Regenerate</span>
          </button>

          <button
            onClick={() => onDownload(cardRef.current)}
            className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Download</span>
          </button>

          <button
            onClick={() => onShare(cardRef.current)}
            className="flex items-center space-x-2 px-4 py-2 bg-secondary text-white rounded-lg hover:bg-secondary/90 transition-colors"
          >
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </button>
        </div>
      )}

      {/* Card Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-3 border border-border text-center">
          <div className="text-2xl font-bold text-primary">{card.decorations.length}</div>
          <div className="text-xs text-textMuted">Decorations</div>
        </div>
        <div className="bg-white rounded-lg p-3 border border-border text-center">
          <div className="text-2xl font-bold text-secondary">{recipientData.interests.length}</div>
          <div className="text-xs text-textMuted">Interests Used</div>
        </div>
        <div className="bg-white rounded-lg p-3 border border-border text-center">
          <div className="text-2xl font-bold text-primary">{card.message.split(' ').length}</div>
          <div className="text-xs text-textMuted">Words</div>
        </div>
        <div className="bg-white rounded-lg p-3 border border-border text-center">
          <div className="text-2xl font-bold text-secondary">{card.metadata.ageCategory}</div>
          <div className="text-xs text-textMuted">Age Category</div>
        </div>
      </div>
    </div>
  );
}