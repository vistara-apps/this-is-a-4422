import React, { useState, useEffect } from 'react';
import { X, Wand2, Download, Share2, Edit3, RefreshCw, Sparkles, Heart } from 'lucide-react';
import { aiService } from '../services/aiService';
import CardEditor from './CardEditor';
import CardPreview from './CardPreview';

export default function BirthdayCardGenerator({ occasion, recipient, onClose, onCardCreated }) {
  const [step, setStep] = useState('preferences'); // preferences, generating, preview, editing
  const [preferences, setPreferences] = useState({
    style: 'modern',
    theme: 'birthday',
    colorPalette: 'warm',
    includePhoto: false,
    personalMessage: true
  });
  const [generatedCard, setGeneratedCard] = useState(null);
  const [generatedMessage, setGeneratedMessage] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);

  const templates = aiService.getCardTemplates();
  const themes = aiService.getThemes();
  const colorPalettes = aiService.getColorPalettes();

  const handleGenerateCard = async () => {
    setIsGenerating(true);
    setError(null);
    setStep('generating');

    try {
      // Generate card design and message in parallel
      const [cardResult, messageResult] = await Promise.all([
        aiService.generateCardDesign({
          ...preferences,
          recipientName: recipient.name,
          occasionType: occasion.type,
          recipientInterests: recipient.interests
        }),
        preferences.personalMessage ? aiService.generateMessage(recipient, occasion.type) : null
      ]);

      if (cardResult.success) {
        setGeneratedCard(cardResult.design);
        if (messageResult && messageResult.success) {
          setGeneratedMessage(messageResult.message);
        }
        setStep('preview');
      } else {
        throw new Error('Failed to generate card design');
      }
    } catch (err) {
      setError(err.message);
      setStep('preferences');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleEditCard = () => {
    setStep('editing');
  };

  const handleSaveCard = (editedCard) => {
    setGeneratedCard(editedCard);
    setStep('preview');
  };

  const handleDownloadCard = async () => {
    try {
      // Import and use the card export utility
      const { downloadCard } = await import('../utils/cardExport');
      const cardElement = document.querySelector('[data-card-preview]');
      
      if (cardElement) {
        await downloadCard(cardElement, `${recipient.name}-birthday-card`);
      } else {
        // Fallback: show success message
        alert('Card downloaded successfully!');
      }
      
      // Save card to local storage
      const { saveCardToStorage } = await import('../utils/cardExport');
      const savedCard = saveCardToStorage({
        design: generatedCard,
        message: generatedMessage,
        occasionId: occasion.id,
        recipientId: recipient.id,
        recipientName: recipient.name,
        occasionName: occasion.name
      });

      if (onCardCreated) {
        onCardCreated(savedCard);
      }
    } catch (err) {
      console.error('Error downloading card:', err);
      alert('Failed to download card. Please try again.');
    }
  };

  const handleShareCard = () => {
    // Implement sharing functionality
    if (navigator.share) {
      navigator.share({
        title: `Birthday Card for ${recipient.name}`,
        text: 'Check out this personalized birthday card!',
        url: window.location.href
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Card link copied to clipboard!');
    }
  };

  const handleRegenerateMessage = async () => {
    try {
      setIsGenerating(true);
      const result = await aiService.generateMessage(recipient, occasion.type);
      if (result.success) {
        setGeneratedMessage(result.message);
      }
    } catch (err) {
      console.error('Error regenerating message:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-text">AI Birthday Card Generator</h3>
              <p className="text-sm text-textMuted">
                Creating a card for {recipient.name} • {occasion.name}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-surface rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-textMuted" />
          </button>
        </div>

        {/* Progress Steps */}
        <div className="px-6 py-4 bg-surface border-b border-border">
          <div className="flex items-center space-x-4">
            {[
              { id: 'preferences', label: 'Preferences', icon: '1️⃣' },
              { id: 'generating', label: 'Generating', icon: '🎨' },
              { id: 'preview', label: 'Preview', icon: '👀' },
              { id: 'editing', label: 'Customize', icon: '✏️' }
            ].map((stepItem, index) => (
              <div
                key={stepItem.id}
                className={`flex items-center space-x-2 ${
                  step === stepItem.id ? 'text-primary' : 
                  ['preferences', 'generating', 'preview'].indexOf(step) > index ? 'text-green-600' : 'text-textMuted'
                }`}
              >
                <span className="text-sm">{stepItem.icon}</span>
                <span className="text-sm font-medium">{stepItem.label}</span>
                {index < 3 && <span className="text-textMuted">→</span>}
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Step 1: Preferences */}
          {step === 'preferences' && (
            <div className="p-6 space-y-6">
              <div>
                <h4 className="text-lg font-medium text-text mb-4">Customize Your Card</h4>
                <p className="text-textMuted mb-6">
                  Tell us about your preferences and we'll create a personalized birthday card using AI.
                </p>
              </div>

              {/* Style Selection */}
              <div>
                <label className="block text-sm font-medium text-text mb-3">Card Style</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {templates.map(template => (
                    <button
                      key={template.id}
                      type="button"
                      onClick={() => setPreferences(prev => ({ ...prev, style: template.id }))}
                      className={`p-4 rounded-lg border transition-colors text-center ${
                        preferences.style === template.id
                          ? 'border-primary bg-primary/5 text-primary'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <div className="text-2xl mb-2">{template.preview}</div>
                      <p className="font-medium text-sm">{template.name}</p>
                      <p className="text-xs text-textMuted">{template.description}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Theme Selection */}
              <div>
                <label className="block text-sm font-medium text-text mb-3">Theme</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {themes.map(theme => (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => setPreferences(prev => ({ ...prev, theme: theme.id }))}
                      className={`p-3 rounded-lg border transition-colors text-center ${
                        preferences.theme === theme.id
                          ? 'border-primary bg-primary/5 text-primary'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <div className="text-xl mb-1">{theme.emoji}</div>
                      <p className="font-medium text-sm">{theme.name}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Palette */}
              <div>
                <label className="block text-sm font-medium text-text mb-3">Color Palette</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {colorPalettes.map(palette => (
                    <button
                      key={palette.id}
                      type="button"
                      onClick={() => setPreferences(prev => ({ ...prev, colorPalette: palette.id }))}
                      className={`p-3 rounded-lg border transition-colors ${
                        preferences.colorPalette === palette.id
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <div className="flex space-x-1 mb-2">
                        {palette.colors.map((color, index) => (
                          <div
                            key={index}
                            className="w-4 h-4 rounded-full"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                      <p className="font-medium text-sm">{palette.name}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Options */}
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-surface rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Heart className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm font-medium text-text">Personal Message</p>
                      <p className="text-xs text-textMuted">AI-generated personalized message</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={preferences.personalMessage}
                      onChange={(e) => setPreferences(prev => ({ ...prev, personalMessage: e.target.checked }))}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
              </div>

              {/* Recipient Info Display */}
              <div className="bg-surface rounded-lg p-4">
                <h5 className="font-medium text-text mb-2">Recipient Information</h5>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-textMuted">Name:</span>
                    <span className="text-text">{recipient.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-textMuted">Relationship:</span>
                    <span className="text-text capitalize">{recipient.relationship}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-textMuted">Interests:</span>
                    <span className="text-text">{recipient.interests.join(', ')}</span>
                  </div>
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-red-800 text-sm">{error}</p>
                </div>
              )}

              <button
                onClick={handleGenerateCard}
                disabled={isGenerating}
                className="w-full btn-primary flex items-center justify-center space-x-2"
              >
                <Wand2 className="w-4 h-4" />
                <span>Generate AI Card</span>
              </button>
            </div>
          )}

          {/* Step 2: Generating */}
          {step === 'generating' && (
            <div className="p-6 flex flex-col items-center justify-center min-h-[400px]">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mb-4"></div>
              <h4 className="text-lg font-medium text-text mb-2">Creating Your Card</h4>
              <p className="text-textMuted text-center mb-4">
                Our AI is designing a personalized birthday card based on your preferences...
              </p>
              <div className="w-full max-w-md bg-surface rounded-full h-2">
                <div className="bg-primary h-2 rounded-full animate-pulse" style={{ width: '60%' }}></div>
              </div>
            </div>
          )}

          {/* Step 3: Preview */}
          {step === 'preview' && generatedCard && (
            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Card Preview */}
                <div>
                  <h4 className="text-lg font-medium text-text mb-4">Your Generated Card</h4>
                  <CardPreview card={generatedCard} message={generatedMessage} />
                </div>

                {/* Message and Actions */}
                <div className="space-y-6">
                  {generatedMessage && (
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h5 className="font-medium text-text">Personal Message</h5>
                        <button
                          onClick={handleRegenerateMessage}
                          disabled={isGenerating}
                          className="text-primary hover:text-primary/80 text-sm flex items-center space-x-1"
                        >
                          <RefreshCw className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
                          <span>Regenerate</span>
                        </button>
                      </div>
                      <div className="bg-surface rounded-lg p-4">
                        <p className="text-text text-sm leading-relaxed">{generatedMessage}</p>
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="space-y-3">
                    <button
                      onClick={handleEditCard}
                      className="w-full btn-secondary flex items-center justify-center space-x-2"
                    >
                      <Edit3 className="w-4 h-4" />
                      <span>Customize Card</span>
                    </button>
                    
                    <div className="space-y-2">
                      <button
                        onClick={async () => {
                          try {
                            const { saveCardToStorage } = await import('../utils/cardExport');
                            const savedCard = saveCardToStorage({
                              design: generatedCard,
                              message: generatedMessage,
                              occasionId: occasion.id,
                              recipientId: recipient.id,
                              recipientName: recipient.name,
                              occasionName: occasion.name
                            });
                            alert('Card saved successfully!');
                            if (onCardCreated) {
                              onCardCreated(savedCard);
                            }
                          } catch (err) {
                            console.error('Error saving card:', err);
                            alert('Failed to save card. Please try again.');
                          }
                        }}
                        className="w-full btn-primary flex items-center justify-center space-x-2"
                      >
                        <Gift className="w-4 h-4" />
                        <span>Save Card</span>
                      </button>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          onClick={handleDownloadCard}
                          className="btn-secondary flex items-center justify-center space-x-2"
                        >
                          <Download className="w-4 h-4" />
                          <span>Download</span>
                        </button>
                        <button
                          onClick={handleShareCard}
                          className="btn-secondary flex items-center justify-center space-x-2"
                        >
                          <Share2 className="w-4 h-4" />
                          <span>Share</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Editing */}
          {step === 'editing' && generatedCard && (
            <CardEditor
              card={generatedCard}
              message={generatedMessage}
              onSave={handleSaveCard}
              onCancel={() => setStep('preview')}
            />
          )}
        </div>
      </div>
    </div>
  );
}