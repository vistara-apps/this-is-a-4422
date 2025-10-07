import React, { useState, useRef, useEffect } from 'react';
import { X, Type, Palette, Move, RotateCw, Trash2, Plus, Image as ImageIcon } from 'lucide-react';
import { fabric } from 'fabric';

export default function CardEditor({ cardData, onUpdate, onClose }) {
  const [activeTab, setActiveTab] = useState('text');
  const [selectedElement, setSelectedElement] = useState(null);
  const canvasRef = useRef(null);
  const fabricCanvas = useRef(null);

  useEffect(() => {
    if (canvasRef.current && !fabricCanvas.current) {
      fabricCanvas.current = new fabric.Canvas(canvasRef.current, {
        width: 400,
        height: 600,
        backgroundColor: cardData.colors.background
      });

      // Add initial elements
      loadCardElements();

      // Handle object selection
      fabricCanvas.current.on('selection:created', (e) => {
        setSelectedElement(e.selected[0]);
      });

      fabricCanvas.current.on('selection:updated', (e) => {
        setSelectedElement(e.selected[0]);
      });

      fabricCanvas.current.on('selection:cleared', () => {
        setSelectedElement(null);
      });
    }

    return () => {
      if (fabricCanvas.current) {
        fabricCanvas.current.dispose();
        fabricCanvas.current = null;
      }
    };
  }, []);

  const loadCardElements = () => {
    if (!fabricCanvas.current) return;

    // Clear canvas
    fabricCanvas.current.clear();
    fabricCanvas.current.backgroundColor = cardData.colors.background;

    // Add title
    const title = new fabric.Text('Happy Birthday!', {
      left: 200,
      top: 80,
      fontFamily: 'Inter',
      fontSize: 32,
      fontWeight: 'bold',
      fill: cardData.colors.primary,
      textAlign: 'center',
      originX: 'center',
      originY: 'center'
    });
    fabricCanvas.current.add(title);

    // Add recipient name
    const name = new fabric.Text(cardData.recipientName, {
      left: 200,
      top: 130,
      fontFamily: 'Inter',
      fontSize: 24,
      fill: cardData.colors.secondary,
      textAlign: 'center',
      originX: 'center',
      originY: 'center'
    });
    fabricCanvas.current.add(name);

    // Add emoji decoration
    const emoji = new fabric.Text('🎂', {
      left: 200,
      top: 300,
      fontSize: 80,
      textAlign: 'center',
      originX: 'center',
      originY: 'center'
    });
    fabricCanvas.current.add(emoji);

    // Add message
    if (cardData.message) {
      const message = new fabric.Textbox(cardData.message, {
        left: 200,
        top: 450,
        width: 300,
        fontFamily: 'Inter',
        fontSize: 16,
        fill: cardData.colors.primary,
        textAlign: 'center',
        originX: 'center',
        originY: 'center'
      });
      fabricCanvas.current.add(message);
    }

    fabricCanvas.current.renderAll();
  };

  const addTextElement = () => {
    if (!fabricCanvas.current) return;

    const text = new fabric.Text('New Text', {
      left: 200,
      top: 200,
      fontFamily: 'Inter',
      fontSize: 20,
      fill: cardData.colors.primary,
      originX: 'center',
      originY: 'center'
    });

    fabricCanvas.current.add(text);
    fabricCanvas.current.setActiveObject(text);
    fabricCanvas.current.renderAll();
  };

  const addShape = (shapeType) => {
    if (!fabricCanvas.current) return;

    let shape;
    const options = {
      left: 200,
      top: 200,
      fill: cardData.colors.secondary,
      originX: 'center',
      originY: 'center'
    };

    switch (shapeType) {
      case 'circle':
        shape = new fabric.Circle({ ...options, radius: 30 });
        break;
      case 'rectangle':
        shape = new fabric.Rect({ ...options, width: 60, height: 40 });
        break;
      case 'triangle':
        shape = new fabric.Triangle({ ...options, width: 60, height: 60 });
        break;
      default:
        return;
    }

    fabricCanvas.current.add(shape);
    fabricCanvas.current.setActiveObject(shape);
    fabricCanvas.current.renderAll();
  };

  const updateSelectedElement = (property, value) => {
    if (!selectedElement || !fabricCanvas.current) return;

    selectedElement.set(property, value);
    fabricCanvas.current.renderAll();
  };

  const deleteSelectedElement = () => {
    if (!selectedElement || !fabricCanvas.current) return;

    fabricCanvas.current.remove(selectedElement);
    setSelectedElement(null);
    fabricCanvas.current.renderAll();
  };

  const handleSave = () => {
    if (!fabricCanvas.current) return;

    // Export canvas data
    const canvasData = fabricCanvas.current.toJSON();
    const updatedCardData = {
      ...cardData,
      canvasData
    };

    onUpdate(updatedCardData);
    onClose();
  };

  const tabs = [
    { id: 'text', label: 'Text', icon: Type },
    { id: 'shapes', label: 'Shapes', icon: Move },
    { id: 'colors', label: 'Colors', icon: Palette }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-[60]">
      <div className="bg-white rounded-lg w-full max-w-6xl max-h-[95vh] overflow-hidden flex">
        {/* Sidebar */}
        <div className="w-80 border-r border-border flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-border">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-text">Card Editor</h3>
              <button
                onClick={onClose}
                className="p-2 hover:bg-surface rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-textMuted" />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-border">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'text-primary border-b-2 border-primary bg-primary/5'
                      : 'text-textMuted hover:text-text'
                  }`}
                >
                  <Icon className="w-4 h-4 mx-auto mb-1" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === 'text' && (
              <div className="space-y-4">
                <button
                  onClick={addTextElement}
                  className="w-full btn-primary flex items-center justify-center"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Text
                </button>

                {selectedElement && selectedElement.type === 'text' && (
                  <div className="space-y-4 pt-4 border-t border-border">
                    <h4 className="font-medium text-text">Edit Text</h4>
                    
                    <div>
                      <label className="block text-sm font-medium text-text mb-2">
                        Text Content
                      </label>
                      <textarea
                        value={selectedElement.text}
                        onChange={(e) => updateSelectedElement('text', e.target.value)}
                        className="input-field min-h-[80px] resize-none"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text mb-2">
                        Font Size
                      </label>
                      <input
                        type="range"
                        min="12"
                        max="72"
                        value={selectedElement.fontSize}
                        onChange={(e) => updateSelectedElement('fontSize', parseInt(e.target.value))}
                        className="w-full"
                      />
                      <div className="text-xs text-textMuted mt-1">
                        {selectedElement.fontSize}px
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text mb-2">
                        Color
                      </label>
                      <input
                        type="color"
                        value={selectedElement.fill}
                        onChange={(e) => updateSelectedElement('fill', e.target.value)}
                        className="w-full h-10 rounded border border-border cursor-pointer"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <button
                        onClick={() => updateSelectedElement('fontWeight', 'normal')}
                        className={`px-3 py-2 text-sm rounded ${
                          selectedElement.fontWeight === 'normal' 
                            ? 'bg-primary text-white' 
                            : 'bg-surface text-text'
                        }`}
                      >
                        Normal
                      </button>
                      <button
                        onClick={() => updateSelectedElement('fontWeight', 'bold')}
                        className={`px-3 py-2 text-sm rounded font-bold ${
                          selectedElement.fontWeight === 'bold' 
                            ? 'bg-primary text-white' 
                            : 'bg-surface text-text'
                        }`}
                      >
                        Bold
                      </button>
                      <button
                        onClick={() => updateSelectedElement('fontStyle', 
                          selectedElement.fontStyle === 'italic' ? 'normal' : 'italic'
                        )}
                        className={`px-3 py-2 text-sm rounded italic ${
                          selectedElement.fontStyle === 'italic' 
                            ? 'bg-primary text-white' 
                            : 'bg-surface text-text'
                        }`}
                      >
                        Italic
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'shapes' && (
              <div className="space-y-4">
                <h4 className="font-medium text-text">Add Shapes</h4>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => addShape('circle')}
                    className="aspect-square border border-border rounded-lg hover:border-primary/50 transition-colors flex items-center justify-center"
                  >
                    <div className="w-8 h-8 bg-primary/20 rounded-full"></div>
                  </button>
                  <button
                    onClick={() => addShape('rectangle')}
                    className="aspect-square border border-border rounded-lg hover:border-primary/50 transition-colors flex items-center justify-center"
                  >
                    <div className="w-10 h-6 bg-primary/20 rounded"></div>
                  </button>
                  <button
                    onClick={() => addShape('triangle')}
                    className="aspect-square border border-border rounded-lg hover:border-primary/50 transition-colors flex items-center justify-center"
                  >
                    <div className="w-0 h-0 border-l-[16px] border-r-[16px] border-b-[20px] border-l-transparent border-r-transparent border-b-primary/20"></div>
                  </button>
                </div>

                {selectedElement && selectedElement.type !== 'text' && (
                  <div className="space-y-4 pt-4 border-t border-border">
                    <h4 className="font-medium text-text">Edit Shape</h4>
                    
                    <div>
                      <label className="block text-sm font-medium text-text mb-2">
                        Fill Color
                      </label>
                      <input
                        type="color"
                        value={selectedElement.fill}
                        onChange={(e) => updateSelectedElement('fill', e.target.value)}
                        className="w-full h-10 rounded border border-border cursor-pointer"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text mb-2">
                        Opacity
                      </label>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.1"
                        value={selectedElement.opacity}
                        onChange={(e) => updateSelectedElement('opacity', parseFloat(e.target.value))}
                        className="w-full"
                      />
                      <div className="text-xs text-textMuted mt-1">
                        {Math.round(selectedElement.opacity * 100)}%
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'colors' && (
              <div className="space-y-4">
                <h4 className="font-medium text-text">Card Colors</h4>
                
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Background Color
                  </label>
                  <input
                    type="color"
                    value={cardData.colors.background}
                    onChange={(e) => {
                      const newColors = { ...cardData.colors, background: e.target.value };
                      onUpdate({ ...cardData, colors: newColors });
                      if (fabricCanvas.current) {
                        fabricCanvas.current.backgroundColor = e.target.value;
                        fabricCanvas.current.renderAll();
                      }
                    }}
                    className="w-full h-10 rounded border border-border cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Primary Color
                  </label>
                  <input
                    type="color"
                    value={cardData.colors.primary}
                    onChange={(e) => {
                      const newColors = { ...cardData.colors, primary: e.target.value };
                      onUpdate({ ...cardData, colors: newColors });
                    }}
                    className="w-full h-10 rounded border border-border cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Secondary Color
                  </label>
                  <input
                    type="color"
                    value={cardData.colors.secondary}
                    onChange={(e) => {
                      const newColors = { ...cardData.colors, secondary: e.target.value };
                      onUpdate({ ...cardData, colors: newColors });
                    }}
                    className="w-full h-10 rounded border border-border cursor-pointer"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Selected Element Actions */}
          {selectedElement && (
            <div className="p-6 border-t border-border">
              <div className="flex space-x-3">
                <button
                  onClick={() => updateSelectedElement('angle', (selectedElement.angle || 0) + 15)}
                  className="flex-1 btn-secondary flex items-center justify-center"
                >
                  <RotateCw className="w-4 h-4 mr-2" />
                  Rotate
                </button>
                <button
                  onClick={deleteSelectedElement}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center justify-center"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </button>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="p-6 border-t border-border space-y-3">
            <button
              onClick={handleSave}
              className="w-full btn-primary"
            >
              Save Changes
            </button>
            <button
              onClick={onClose}
              className="w-full btn-secondary"
            >
              Cancel
            </button>
          </div>
        </div>

        {/* Canvas Area */}
        <div className="flex-1 flex items-center justify-center bg-gray-50 p-8">
          <div className="relative">
            <canvas
              ref={canvasRef}
              className="border border-border rounded-lg shadow-lg bg-white"
            />
          </div>
        </div>
      </div>
    </div>
  );
}