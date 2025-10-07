import React, { useState, useCallback } from 'react';
import { ArrowLeft, Sparkles, Download, Share2, Edit3 } from 'lucide-react';
import CardCustomizationForm from './CardCustomizationForm';
import AICardGenerator from './AICardGenerator';
import CardPreview from './CardPreview';

const STEPS = {
  CUSTOMIZE: 'customize',
  GENERATE: 'generate',
  PREVIEW: 'preview'
};

export default function BirthdayCardCreator({ onClose, recipient = null }) {
  const [currentStep, setCurrentStep] = useState(STEPS.CUSTOMIZE);
  const [recipientData, setRecipientData] = useState(recipient ? {
    name: recipient.name,
    age: recipient.age || 25,
    birthDate: recipient.birthDate || new Date(),
    relationship: recipient.relationship || { type: 'friend', closeness: 'casual' },
    interests: recipient.interests || [],
    preferences: recipient.preferences || {},
    personalityTraits: recipient.personalityTraits || []
  } : null);
  const [generatedCard, setGeneratedCard] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleCustomizationComplete = useCallback((data) => {
    setRecipientData(data);
    setCurrentStep(STEPS.GENERATE);
    setIsGenerating(true);
  }, []);

  const handleCardGenerated = useCallback((card) => {
    setGeneratedCard(card);
    setIsGenerating(false);
    setCurrentStep(STEPS.PREVIEW);
  }, []);

  const handleEditCard = useCallback(() => {
    setCurrentStep(STEPS.CUSTOMIZE);
  }, []);

  const handleRegenerateCard = useCallback(() => {
    setCurrentStep(STEPS.GENERATE);
    setIsGenerating(true);
  }, []);

  const handleDownloadCard = useCallback(async (cardElement) => {
    try {
      const html2canvas = (await import('html2canvas')).default;
      const canvas = await html2canvas(cardElement, {
        backgroundColor: null,
        scale: 2,
        useCORS: true
      });
      
      const link = document.createElement('a');
      link.download = `birthday-card-${recipientData.name.replace(/\s+/g, '-').toLowerCase()}.png`;
      link.href = canvas.toDataURL();
      link.click();
    } catch (error) {
      console.error('Error downloading card:', error);
      alert('Failed to download card. Please try again.');
    }
  }, [recipientData]);

  const handleShareCard = useCallback(async (cardElement) => {
    try {
      const html2canvas = (await import('html2canvas')).default;
      const canvas = await html2canvas(cardElement, {
        backgroundColor: null,
        scale: 2,
        useCORS: true
      });
      
      canvas.toBlob(async (blob) => {
        if (navigator.share && navigator.canShare({ files: [new File([blob], 'birthday-card.png', { type: 'image/png' })] })) {
          await navigator.share({
            title: `Birthday Card for ${recipientData.name}`,
            text: `Check out this personalized birthday card!`,
            files: [new File([blob], 'birthday-card.png', { type: 'image/png' })]
          });
        } else {
          // Fallback: copy to clipboard or download
          const item = new ClipboardItem({ 'image/png': blob });
          await navigator.clipboard.write([item]);
          alert('Card copied to clipboard!');
        }
      });
    } catch (error) {
      console.error('Error sharing card:', error);
      alert('Failed to share card. Please try again.');
    }
  }, [recipientData]);

  const getStepTitle = () => {
    switch (currentStep) {
      case STEPS.CUSTOMIZE:
        return 'Customize Birthday Card';
      case STEPS.GENERATE:
        return 'Generating Your Card';
      case STEPS.PREVIEW:
        return 'Your Birthday Card';
      default:
        return 'Birthday Card Creator';
    }
  };

  const getStepDescription = () => {
    switch (currentStep) {
      case STEPS.CUSTOMIZE:
        return 'Tell us about the birthday person to create a personalized card';
      case STEPS.GENERATE:
        return 'Our AI is creating a personalized birthday card just for them';
      case STEPS.PREVIEW:
        return 'Your personalized birthday card is ready!';
      default:
        return '';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-secondary p-6 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-white/20 rounded-lg">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold">{getStepTitle()}</h1>
                  <p className="text-white/80">{getStepDescription()}</p>
                </div>
              </div>
            </div>
            
            {/* Step Indicator */}
            <div className="flex items-center space-x-2">
              {Object.values(STEPS).map((step, index) => (
                <div
                  key={step}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    currentStep === step
                      ? 'bg-white'
                      : Object.values(STEPS).indexOf(currentStep) > index
                      ? 'bg-white/60'
                      : 'bg-white/30'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {currentStep === STEPS.CUSTOMIZE && (
            <CardCustomizationForm
              initialData={recipientData}
              onComplete={handleCustomizationComplete}
            />
          )}

          {currentStep === STEPS.GENERATE && (
            <AICardGenerator
              recipientData={recipientData}
              onCardGenerated={handleCardGenerated}
              isGenerating={isGenerating}
            />
          )}

          {currentStep === STEPS.PREVIEW && generatedCard && (
            <div className="p-6">
              <CardPreview
                card={generatedCard}
                recipientData={recipientData}
                onEdit={handleEditCard}
                onRegenerate={handleRegenerateCard}
                onDownload={handleDownloadCard}
                onShare={handleShareCard}
              />
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {currentStep === STEPS.PREVIEW && (
          <div className="border-t border-border p-6 bg-surface">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <button
                  onClick={handleEditCard}
                  className="flex items-center space-x-2 px-4 py-2 text-textMuted hover:text-text hover:bg-white rounded-lg transition-colors"
                >
                  <Edit3 className="w-4 h-4" />
                  <span>Edit Details</span>
                </button>
                <button
                  onClick={handleRegenerateCard}
                  className="flex items-center space-x-2 px-4 py-2 text-textMuted hover:text-text hover:bg-white rounded-lg transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Regenerate</span>
                </button>
              </div>
              
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => {
                    const cardElement = document.querySelector('[data-card-preview]');
                    if (cardElement) handleShareCard(cardElement);
                  }}
                  className="flex items-center space-x-2 px-6 py-3 bg-secondary text-white rounded-lg hover:bg-secondary/90 transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </button>
                <button
                  onClick={() => {
                    const cardElement = document.querySelector('[data-card-preview]');
                    if (cardElement) handleDownloadCard(cardElement);
                  }}
                  className="flex items-center space-x-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}