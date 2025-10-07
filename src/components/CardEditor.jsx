import React, { useState, useRef, useEffect } from 'react';
import { Save, X, Type, Image, Palette, Move, RotateCcw } from 'lucide-react';

export default function CardEditor({ card, message, onSave, onCancel }) {
  const [editedCard, setEditedCard] = useState(card);
  const [editedMessage, setEditedMessage] = useState(message);
  const [selectedElement, setSelectedElement] = useState(null);
  const [tool, setTool] = useState('select'); // select, text, decoration
  const canvasRef = useRef(null);

  const tools = [
    { id: 'select', name: 'Select', icon: Move },
    { id: 'text', name: 'Text', icon: Type },
    { id: 'decoration', name: 'Emoji', icon: Image },
    { id: 'color', name: 'Colors', icon: Palette }
  ];

  const handleElementClick = (index, event) => {
    event.stopPropagation();
    setSelectedElement(index);
  };

  const handleCanvasClick = (event) => {
    if (tool === 'text' || tool === 'decoration') {
      const rect = canvasRef.current.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 400;
      const y = ((event.clientY - rect.top) / rect.height) * 600;

      const newElement = {
        type: tool,
        content: tool === 'text' ? 'New Text' : '🎉',
        style: {
          fontSize: tool === 'text' ? '24px' : '32px',
          fontFamily: 'Inter, sans-serif',
          color: '#FFFFFF',
          textAlign: 'center',
          fontWeight: tool === 'text' ? 'bold' : 'normal'
        },
        position: { x, y }
      };

      setEditedCard(prev => ({
        ...prev,
        elements: [...prev.elements, newElement]
      }));
      setSelectedElement(editedCard.elements.length);
    } else {
      setSelectedElement(null);
    }
  };

  const handleElementUpdate = (index, updates) => {
    setEditedCard(prev => ({
      ...prev,
      elements: prev.elements.map((element, i) => 
        i === index ? { ...element, ...updates } : element
      )
    }));
  };

  const handleElementDelete = (index) => {
    setEditedCard(prev => ({
      ...prev,
      elements: prev.elements.filter((_, i) => i !== index)
    }));
    setSelectedElement(null);
  };

  const handleSave = () => {
    onSave({
      ...editedCard,
      message: editedMessage
    });
  };

  const backgroundColors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
    '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9'
  ];

  const textColors = [
    '#FFFFFF', '#000000', '#FF6B6B', '#4ECDC4', '#45B7D1',
    '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8', '#F7DC6F'
  ];

  const emojis = [
    '🎉', '🎂', '🎈', '🎊', '🌟', '✨', '💖', '🎁', '🌈', '🦄',
    '🎵', '🎶', '🌺', '🌸', '🌻', '🍰', '🥳', '🎭', '🎨', '💫'
  ];

  return (
    <div className="flex h-full">
      {/* Toolbar */}
      <div className="w-64 bg-surface border-r border-border p-4 space-y-4">
        {/* Tools */}
        <div>
          <h5 className="font-medium text-text mb-3">Tools</h5>
          <div className="grid grid-cols-2 gap-2">
            {tools.map(toolItem => {
              const Icon = toolItem.icon;
              return (
                <button
                  key={toolItem.id}
                  onClick={() => setTool(toolItem.id)}
                  className={`p-2 rounded-lg border text-center transition-colors ${
                    tool === toolItem.id
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <Icon className="w-4 h-4 mx-auto mb-1" />
                  <span className="text-xs">{toolItem.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Element Properties */}
        {selectedElement !== null && editedCard.elements[selectedElement] && (
          <div>
            <h5 className="font-medium text-text mb-3">Properties</h5>
            <div className="space-y-3">
              {editedCard.elements[selectedElement].type === 'text' && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-textMuted mb-1">Text</label>
                    <input
                      type="text"
                      value={editedCard.elements[selectedElement].content}
                      onChange={(e) => handleElementUpdate(selectedElement, { content: e.target.value })}
                      className="w-full px-2 py-1 text-sm border border-border rounded"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-textMuted mb-1">Font Size</label>
                    <input
                      type="range"
                      min="12"
                      max="48"
                      value={parseInt(editedCard.elements[selectedElement].style?.fontSize) || 24}
                      onChange={(e) => handleElementUpdate(selectedElement, {
                        style: { ...editedCard.elements[selectedElement].style, fontSize: `${e.target.value}px` }
                      })}
                      className="w-full"
                    />
                  </div>
                </>
              )}

              {editedCard.elements[selectedElement].type === 'decoration' && (
                <div>
                  <label className="block text-xs font-medium text-textMuted mb-1">Emoji</label>
                  <div className="grid grid-cols-5 gap-1">
                    {emojis.map(emoji => (
                      <button
                        key={emoji}
                        onClick={() => handleElementUpdate(selectedElement, { content: emoji })}
                        className={`p-1 text-lg rounded hover:bg-primary/10 ${
                          editedCard.elements[selectedElement].content === emoji ? 'bg-primary/20' : ''
                        }`}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-textMuted mb-1">Color</label>
                <div className="grid grid-cols-5 gap-1">
                  {textColors.map(color => (
                    <button
                      key={color}
                      onClick={() => handleElementUpdate(selectedElement, {
                        style: { ...editedCard.elements[selectedElement].style, color }
                      })}
                      className={`w-6 h-6 rounded border-2 ${
                        editedCard.elements[selectedElement].style?.color === color 
                          ? 'border-primary' : 'border-gray-300'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              <button
                onClick={() => handleElementDelete(selectedElement)}
                className="w-full px-3 py-1 text-xs bg-red-100 text-red-700 rounded hover:bg-red-200"
              >
                Delete Element
              </button>
            </div>
          </div>
        )}

        {/* Background Colors */}
        {tool === 'color' && (
          <div>
            <h5 className="font-medium text-text mb-3">Background</h5>
            <div className="grid grid-cols-5 gap-2">
              {backgroundColors.map(color => (
                <button
                  key={color}
                  onClick={() => setEditedCard(prev => ({ ...prev, backgroundColor: color }))}
                  className="w-8 h-8 rounded border-2 border-gray-300 hover:border-primary"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Message Editor */}
        <div>
          <h5 className="font-medium text-text mb-3">Message</h5>
          <textarea
            value={editedMessage}
            onChange={(e) => setEditedMessage(e.target.value)}
            className="w-full px-2 py-2 text-sm border border-border rounded resize-none"
            rows="4"
            placeholder="Enter your personal message..."
          />
        </div>
      </div>

      {/* Canvas */}
      <div className="flex-1 p-4">
        <div className="flex justify-between items-center mb-4">
          <h4 className="text-lg font-medium text-text">Card Editor</h4>
          <div className="flex space-x-2">
            <button
              onClick={() => setEditedCard(card)}
              className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 flex items-center space-x-1"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
            <button
              onClick={onCancel}
              className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200 flex items-center space-x-1"
            >
              <X className="w-3 h-3" />
              <span>Cancel</span>
            </button>
            <button
              onClick={handleSave}
              className="px-3 py-1 text-sm bg-primary text-white rounded hover:bg-primary/90 flex items-center space-x-1"
            >
              <Save className="w-3 h-3" />
              <span>Save</span>
            </button>
          </div>
        </div>

        {/* Card Canvas */}
        <div className="flex justify-center">
          <div 
            ref={canvasRef}
            className="relative w-80 h-[480px] bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg shadow-lg cursor-crosshair overflow-hidden"
            style={{
              backgroundImage: editedCard.backgroundUrl ? `url(${editedCard.backgroundUrl})` : undefined,
              backgroundColor: editedCard.backgroundColor,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
            onClick={handleCanvasClick}
          >
            {/* Overlay for better visibility */}
            <div className="absolute inset-0 bg-black/20"></div>
            
            {/* Card Elements */}
            <div className="relative w-full h-full">
              {editedCard.elements?.map((element, index) => (
                <div
                  key={index}
                  className={`absolute cursor-pointer hover:ring-2 hover:ring-primary/50 ${
                    selectedElement === index ? 'ring-2 ring-primary' : ''
                  }`}
                  style={{
                    left: `${(element.position?.x || 0) / 400 * 100}%`,
                    top: `${(element.position?.y || 0) / 600 * 100}%`,
                    transform: 'translate(-50%, -50%)',
                    ...element.style
                  }}
                  onClick={(e) => handleElementClick(index, e)}
                >
                  {element.type === 'text' && (
                    <div
                      style={{
                        fontSize: element.style?.fontSize || '24px',
                        fontFamily: element.style?.fontFamily || 'Inter, sans-serif',
                        color: element.style?.color || '#000000',
                        textAlign: element.style?.textAlign || 'center',
                        fontWeight: element.style?.fontWeight || 'normal',
                        textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
                        whiteSpace: 'nowrap'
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

            {/* Tool Instructions */}
            <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
              {tool === 'select' && 'Click elements to select and edit'}
              {tool === 'text' && 'Click to add text'}
              {tool === 'decoration' && 'Click to add emoji'}
              {tool === 'color' && 'Use sidebar to change colors'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}