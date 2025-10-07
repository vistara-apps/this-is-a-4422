import React, { useState, useRef, useEffect } from 'react';
import { X, Wand2, Download, Share2, Edit3, Palette, Type, Image as ImageIcon, Sparkles } from 'lucide-react';
import { fabric } from 'fabric';
import html2canvas from 'html2canvas';
import CardEditor from './CardEditor';
import CardTemplates from './CardTemplates';
import AIMessageGenerator from './AIMessageGenerator';

export default function AICardGenerator({ occasion, recipient, onClose, onSave }) {
  const [step, setStep] = useState('template'); // template, customize, preview
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [cardData, setCardData] = useState({
    template: null,
    message: '',
    aiMessage: '',
    colors: { primary: '#6366f1', secondary: '#f59e0b', background: '#ffffff' },
    fonts: { title: 'Inter', message: 'Inter' },
    elements: [],
    recipientName: recipient?.name || '',
    occasionType: occasion?.type || 'birthday'
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [showEditor, setShowEditor] = useState(false);
  const canvasRef = useRef(null);
  const fabricCanvas = useRef(null);

  useEffect(() => {
    if (canvasRef.current && !fabricCanvas.current) {
      fabricCanvas.current = new fabric.Canvas(canvasRef.current, {
        width: 400,
        height: 600,
        backgroundColor: cardData.colors.background
      });
    }

    return () => {
      if (fabricCanvas.current) {
        fabricCanvas.current.dispose();
        fabricCanvas.current = null;
      }
    };
  }, []);

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template);
    setCardData(prev => ({
      ...prev,
      template,
      colors: template.colors,
      elements: template.elements
    }));
    setStep('customize');
  };

  const generateAIMessage = async () => {
    setIsGenerating(true);
    try {
      // Mock AI message generation - in real app, this would call OpenAI API
      const messages = [
        `Happy Birthday ${recipient.name}! 🎉 Hope your special day is filled with joy, laughter, and all your favorite things. You deserve all the happiness in the world!`,
        `Wishing you the most amazing birthday, ${recipient.name}! 🎂 May this new year of life bring you incredible adventures and beautiful memories.`,
        `Happy Birthday to someone truly special! 🌟 ${recipient.name}, may your day be as wonderful as you are and your year ahead be filled with blessings.`,
        `It's your birthday, ${recipient.name}! 🎈 Time to celebrate another year of your awesomeness. Hope it's absolutely fantastic!`
      ];
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const randomMessage = messages[Math.floor(Math.random() * messages.length)];
      setCardData(prev => ({ ...prev, aiMessage: randomMessage, message: randomMessage }));
    } catch (error) {
      console.error('Error generating AI message:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExport = async (format = 'png') => {
    if (format === 'png' && canvasRef.current) {
      try {
        const canvas = await html2canvas(canvasRef.current.parentElement, {
          backgroundColor: null,
          scale: 2
        });
        
        const link = document.createElement('a');
        link.download = `birthday-card-${recipient.name.replace(/\s+/g, '-').toLowerCase()}.png`;
        link.href = canvas.toDataURL();
        link.click();
      } catch (error) {
        console.error('Error exporting card:', error);
      }
    }
  };

  const handleShare = async () => {
    if (navigator.share && canvasRef.current) {
      try {
        const canvas = await html2canvas(canvasRef.current.parentElement, {
          backgroundColor: null,
          scale: 2
        });
        
        canvas.toBlob(async (blob) => {
          const file = new File([blob], `birthday-card-${recipient.name}.png`, { type: 'image/png' });
          await navigator.share({
            title: `Birthday Card for ${recipient.name}`,
            text: `Check out this personalized birthday card!`,
            files: [file]
          });
        });
      } catch (error) {
        console.error('Error sharing card:', error);
      }
    }
  };

  const handleSave = () => {
    const savedCard = {
      id: `card-${Date.now()}`,
      recipientId: recipient.id,
      occasionId: occasion.id,
      cardData,
      createdAt: new Date().toISOString(),
      type: 'ai-generated'
    };
    
    onSave?.(savedCard);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg w-full max-w-6xl max-h-[95vh] overflow-hidden flex">
        {/* Sidebar */}
        <div className="w-80 border-r border-border flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-text">AI Card Generator</h3>
              <button
                onClick={onClose}
                className="p-2 hover:bg-surface rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-textMuted" />
              </button>
            </div>
            <div className="text-sm text-textMuted">
              <p>{occasion.name}</p>
              <p>{recipient.name}</p>
            </div>
          </div>

          {/* Steps */}
          <div className="flex-1 overflow-y-auto">
            {step === 'template' && (
              <CardTemplates
                occasionType={occasion.type}
                onSelectTemplate={handleTemplateSelect}
              />
            )}

            {step === 'customize' && (
              <div className="p-6 space-y-6">
                {/* AI Message Generation */}
                <div className="space-y-3">
                  <h4 className="font-medium text-text flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-primary" />
                    AI Message
                  </h4>
                  <button
                    onClick={generateAIMessage}
                    disabled={isGenerating}
                    className="w-full btn-primary flex items-center justify-center"
                  >
                    {isGenerating ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Generating...
                      </>
                    ) : (
                      <>
                        <Wand2 className="w-4 h-4 mr-2" />
                        Generate Message
                      </>
                    )}
                  </button>
                  
                  {cardData.aiMessage && (
                    <div className="bg-surface rounded-lg p-3">
                      <p className="text-sm text-text">{cardData.aiMessage}</p>
                    </div>
                  )}
                </div>

                {/* Custom Message */}
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-text">
                    Personal Message
                  </label>
                  <textarea
                    value={cardData.message}
                    onChange={(e) => setCardData(prev => ({ ...prev, message: e.target.value }))}
                    className="input-field min-h-[100px] resize-none"
                    placeholder="Write your personal message..."
                  />
                </div>

                {/* Color Customization */}
                <div className="space-y-3">
                  <h4 className="font-medium text-text flex items-center">
                    <Palette className="w-4 h-4 mr-2" />
                    Colors
                  </h4>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs text-textMuted mb-1">Primary</label>
                      <input
                        type="color"
                        value={cardData.colors.primary}
                        onChange={(e) => setCardData(prev => ({
                          ...prev,
                          colors: { ...prev.colors, primary: e.target.value }
                        }))}
                        className="w-full h-8 rounded border border-border cursor-pointer"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-textMuted mb-1">Secondary</label>
                      <input
                        type="color"
                        value={cardData.colors.secondary}
                        onChange={(e) => setCardData(prev => ({
                          ...prev,
                          colors: { ...prev.colors, secondary: e.target.value }
                        }))}
                        className="w-full h-8 rounded border border-border cursor-pointer"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-textMuted mb-1">Background</label>
                      <input
                        type="color"
                        value={cardData.colors.background}
                        onChange={(e) => setCardData(prev => ({
                          ...prev,
                          colors: { ...prev.colors, background: e.target.value }
                        }))}
                        className="w-full h-8 rounded border border-border cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                {/* Advanced Editor */}
                <button
                  onClick={() => setShowEditor(true)}
                  className="w-full btn-secondary flex items-center justify-center"
                >
                  <Edit3 className="w-4 h-4 mr-2" />
                  Advanced Editor
                </button>
              </div>
            )}
          </div>

          {/* Actions */}
          {step === 'customize' && (
            <div className="p-6 border-t border-border space-y-3">
              <button
                onClick={() => setStep('preview')}
                className="w-full btn-primary"
                disabled={!cardData.message}
              >
                Preview Card
              </button>
              <button
                onClick={() => setStep('template')}
                className="w-full btn-secondary"
              >
                Change Template
              </button>
            </div>
          )}

          {step === 'preview' && (
            <div className="p-6 border-t border-border space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => handleExport('png')}
                  className="btn-secondary flex items-center justify-center"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </button>
                <button
                  onClick={handleShare}
                  className="btn-secondary flex items-center justify-center"
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </button>
              </div>
              <button
                onClick={handleSave}
                className="w-full btn-primary"
              >
                Save Card
              </button>
              <button
                onClick={() => setStep('customize')}
                className="w-full btn-secondary"
              >
                Edit More
              </button>
            </div>
          )}
        </div>

        {/* Main Canvas Area */}
        <div className="flex-1 flex items-center justify-center bg-gray-50 p-8">
          <div className="relative">
            {selectedTemplate ? (
              <div 
                className="relative bg-white rounded-lg shadow-lg overflow-hidden"
                style={{ 
                  width: '400px', 
                  height: '600px',
                  backgroundColor: cardData.colors.background 
                }}
              >
                {/* Template Preview */}
                <div className="absolute inset-0 p-8 flex flex-col justify-between">
                  {/* Header */}
                  <div className="text-center">
                    <h1 
                      className="text-3xl font-bold mb-2"
                      style={{ color: cardData.colors.primary }}
                    >
                      Happy Birthday!
                    </h1>
                    <p 
                      className="text-xl"
                      style={{ color: cardData.colors.secondary }}
                    >
                      {recipient.name}
                    </p>
                  </div>

                  {/* Decorative Elements */}
                  <div className="flex justify-center">
                    <div 
                      className="w-32 h-32 rounded-full flex items-center justify-center text-6xl"
                      style={{ backgroundColor: `${cardData.colors.primary}20` }}
                    >
                      🎂
                    </div>
                  </div>

                  {/* Message */}
                  <div className="text-center">
                    <p 
                      className="text-sm leading-relaxed"
                      style={{ color: cardData.colors.primary }}
                    >
                      {cardData.message}
                    </p>
                  </div>
                </div>

                {/* Hidden canvas for fabric.js */}
                <canvas
                  ref={canvasRef}
                  className="absolute inset-0 opacity-0 pointer-events-none"
                />
              </div>
            ) : (
              <div className="w-96 h-96 border-2 border-dashed border-border rounded-lg flex items-center justify-center">
                <div className="text-center text-textMuted">
                  <ImageIcon className="w-12 h-12 mx-auto mb-2" />
                  <p>Select a template to get started</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Advanced Editor Modal */}
      {showEditor && (
        <CardEditor
          cardData={cardData}
          onUpdate={setCardData}
          onClose={() => setShowEditor(false)}
        />
      )}
    </div>
  );
}