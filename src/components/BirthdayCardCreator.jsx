import React, { useState, useRef } from 'react';
import { 
  Sparkles, 
  User, 
  Palette, 
  MessageSquare, 
  Download, 
  Share2, 
  RefreshCw,
  Wand2,
  Heart,
  Star,
  Gift,
  Cake
} from 'lucide-react';
import CardCustomizationForm from './CardCustomizationForm';
import CardPreview from './CardPreview';
import AICardGenerator from './AICardGenerator';
import CardGallery from './CardGallery';
import { cardTemplates, messageTemplates, interestBasedElements, ageBasedElements, getAgeCategory } from '../utils/cardTemplates';

export default function BirthdayCardCreator({ recipients }) {
  const [currentStep, setCurrentStep] = useState('form'); // 'form', 'generating', 'preview'
  const [cardData, setCardData] = useState(null);
  const [generatedCard, setGeneratedCard] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [savedCards, setSavedCards] = useState([]);

  const handleFormSubmit = async (formData) => {
    setCardData(formData);
    setCurrentStep('generating');
    setIsGenerating(true);

    try {
      // Simulate AI generation process
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const generated = await generateCard(formData);
      setGeneratedCard(generated);
      setCurrentStep('preview');
    } catch (error) {
      console.error('Error generating card:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const generateCard = async (formData) => {
    // Enhanced AI generation using templates
    const ageCategory = getAgeCategory(formData.age);
    const themeTemplate = cardTemplates[formData.theme];
    const ageTemplate = ageBasedElements[ageCategory];
    
    // Select appropriate background
    const backgrounds = themeTemplate.backgrounds;
    const selectedBackground = backgrounds[Math.floor(Math.random() * backgrounds.length)];
    
    // Generate personalized message
    const messageType = formData.occasionType || 'birthday';
    const messageOptions = messageTemplates[formData.tone]?.[messageType] || messageTemplates.heartfelt.birthday;
    let selectedMessage = messageOptions[Math.floor(Math.random() * messageOptions.length)];
    selectedMessage = selectedMessage.replace('{name}', formData.recipientName);
    
    // Add interest-based message if applicable
    if (formData.interests.length > 0) {
      const primaryInterest = formData.interests[0];
      const interestElement = interestBasedElements[primaryInterest];
      if (interestElement && interestElement.messages.length > 0) {
        const interestMessage = interestElement.messages[Math.floor(Math.random() * interestElement.messages.length)];
        selectedMessage += ` ${interestMessage}`;
      }
    }

    const selectedTheme = {
      background: selectedBackground,
      textColor: themeTemplate.colors.text,
      accentColor: themeTemplate.colors.accent,
      font: themeTemplate.fonts[Math.floor(Math.random() * themeTemplate.fonts.length)]
    };

    return {
      theme: selectedTheme,
      message: selectedMessage,
      recipientName: formData.recipientName,
      age: formData.age,
      interests: formData.interests,
      relationship: formData.relationship,
      customMessage: formData.customMessage,
      occasionType: formData.occasionType || 'birthday',
      decorativeElements: generateDecorativeElements(formData.theme, formData.interests, ageCategory),
      ageCategory
    };
  };

  const generateDecorativeElements = (theme, interests, ageCategory) => {
    const elements = [];
    
    // Add theme-based decorations
    const themeTemplate = cardTemplates[theme];
    if (themeTemplate) {
      elements.push(...themeTemplate.decorations.slice(0, 4));
    }

    // Add age-appropriate decorations
    const ageTemplate = ageBasedElements[ageCategory];
    if (ageTemplate) {
      elements.push(...ageTemplate.decorations.slice(0, 3));
    }

    // Add interest-based decorations
    interests.forEach(interest => {
      const interestElement = interestBasedElements[interest];
      if (interestElement) {
        elements.push(...interestElement.decorations.slice(0, 2));
      }
    });

    // Shuffle and limit elements
    const shuffled = elements.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 10); // Limit to 10 elements
  };

  const handleRegenerateCard = () => {
    if (cardData) {
      handleFormSubmit(cardData);
    }
  };

  const handleBackToForm = () => {
    setCurrentStep('form');
    setGeneratedCard(null);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2 text-primary">
          <Sparkles className="w-8 h-8" />
          <h1 className="text-3xl font-bold">AI Birthday Card Creator</h1>
        </div>
        <p className="text-textMuted max-w-2xl mx-auto">
          Create personalized birthday cards with AI-generated messages and beautiful designs
        </p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center space-x-4 mb-8">
        <div className={`flex items-center space-x-2 ${currentStep === 'form' ? 'text-primary' : 'text-textMuted'}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
            currentStep === 'form' ? 'bg-primary text-white' : 'bg-gray-200'
          }`}>
            <User className="w-4 h-4" />
          </div>
          <span className="font-medium">Details</span>
        </div>
        
        <div className="w-8 h-px bg-border"></div>
        
        <div className={`flex items-center space-x-2 ${currentStep === 'generating' ? 'text-primary' : 'text-textMuted'}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
            currentStep === 'generating' ? 'bg-primary text-white' : 'bg-gray-200'
          }`}>
            <Wand2 className="w-4 h-4" />
          </div>
          <span className="font-medium">Generate</span>
        </div>
        
        <div className="w-8 h-px bg-border"></div>
        
        <div className={`flex items-center space-x-2 ${currentStep === 'preview' ? 'text-primary' : 'text-textMuted'}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
            currentStep === 'preview' ? 'bg-primary text-white' : 'bg-gray-200'
          }`}>
            <Heart className="w-4 h-4" />
          </div>
          <span className="font-medium">Preview</span>
        </div>
      </div>

      {/* Main Content */}
      {currentStep === 'form' && (
        <CardCustomizationForm
          recipients={recipients}
          onSubmit={handleFormSubmit}
        />
      )}

      {currentStep === 'generating' && (
        <AICardGenerator
          isGenerating={isGenerating}
          cardData={cardData}
        />
      )}

      {currentStep === 'preview' && generatedCard && (
        <div className="space-y-8">
          <CardPreview
            cardData={generatedCard}
            onRegenerate={handleRegenerateCard}
            onBackToForm={handleBackToForm}
          />
          
          {/* Show gallery if there are saved cards */}
          {savedCards.length > 0 && (
            <div className="border-t border-border pt-8">
              <CardGallery cards={savedCards} />
            </div>
          )}
        </div>
      )}

      {/* Show gallery on form step if there are saved cards */}
      {currentStep === 'form' && savedCards.length > 0 && (
        <div className="mt-8">
          <CardGallery cards={savedCards} />
        </div>
      )}
    </div>
  );
}