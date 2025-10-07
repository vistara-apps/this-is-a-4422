import React, { useEffect, useState } from 'react';
import { Sparkles, Brain, Palette, MessageSquare, Layout, CheckCircle } from 'lucide-react';
import { AICardGenerator as CardGenerator } from '../utils/cardTemplates';

const GENERATION_STEPS = [
  {
    id: 'analyzing',
    icon: Brain,
    title: 'Analyzing Preferences',
    description: 'Understanding the recipient\'s personality and interests'
  },
  {
    id: 'theme',
    icon: Palette,
    title: 'Selecting Theme',
    description: 'Choosing the perfect color scheme and style'
  },
  {
    id: 'message',
    icon: MessageSquare,
    title: 'Crafting Message',
    description: 'Writing a personalized birthday message'
  },
  {
    id: 'layout',
    icon: Layout,
    title: 'Designing Layout',
    description: 'Arranging elements and decorations'
  },
  {
    id: 'finalizing',
    icon: CheckCircle,
    title: 'Finalizing Card',
    description: 'Adding finishing touches to your card'
  }
];

export default function AICardGenerator({ recipientData, onCardGenerated, isGenerating }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [generationMessage, setGenerationMessage] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (!isGenerating) return;

    let stepIndex = 0;
    const stepInterval = setInterval(() => {
      if (stepIndex < GENERATION_STEPS.length) {
        setCurrentStep(stepIndex);
        setGenerationMessage(GENERATION_STEPS[stepIndex].description);
        setProgress(((stepIndex + 1) / GENERATION_STEPS.length) * 100);
        stepIndex++;
      } else {
        clearInterval(stepInterval);
        setIsComplete(true);
        
        // Generate the actual card after animation completes
        setTimeout(async () => {
          try {
            const generatedCard = await CardGenerator.generateWithDelay(
              recipientData,
              (progressData) => {
                setGenerationMessage(progressData.message);
                setProgress(progressData.progress);
              }
            );
            onCardGenerated(generatedCard);
          } catch (error) {
            console.error('Error generating card:', error);
            setGenerationMessage('Failed to generate card. Please try again.');
          }
        }, 500);
      }
    }, 800);

    return () => clearInterval(stepInterval);
  }, [isGenerating, recipientData, onCardGenerated]);

  if (!isGenerating) return null;

  return (
    <div className="flex flex-col items-center justify-center min-h-[500px] p-8">
      {/* Main Animation */}
      <div className="relative mb-8">
        <div className="w-32 h-32 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center animate-pulse">
          <Sparkles className="w-16 h-16 text-white animate-spin" style={{ animationDuration: '3s' }} />
        </div>
        
        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden rounded-full">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full animate-ping"
              style={{
                top: `${20 + (i * 10)}%`,
                left: `${15 + (i * 8)}%`,
                animationDelay: `${i * 0.2}s`,
                animationDuration: '2s'
              }}
            />
          ))}
        </div>
      </div>

      {/* Progress Steps */}
      <div className="w-full max-w-md mb-8">
        <div className="flex justify-between items-center mb-4">
          {GENERATION_STEPS.map((step, index) => {
            const StepIcon = step.icon;
            const isActive = index === currentStep;
            const isCompleted = index < currentStep || isComplete;
            
            return (
              <div
                key={step.id}
                className={`flex flex-col items-center transition-all duration-500 ${
                  isActive ? 'scale-110' : 'scale-100'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${
                    isCompleted
                      ? 'bg-green-500 text-white'
                      : isActive
                      ? 'bg-primary text-white animate-pulse'
                      : 'bg-surface border-2 border-border text-textMuted'
                  }`}
                >
                  <StepIcon className="w-6 h-6" />
                </div>
                <span
                  className={`text-xs mt-2 text-center transition-colors duration-500 ${
                    isActive ? 'text-primary font-medium' : 'text-textMuted'
                  }`}
                >
                  {step.title}
                </span>
              </div>
            );
          })}
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-surface rounded-full h-2 mb-4">
          <div
            className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Progress Percentage */}
        <div className="text-center text-sm text-textMuted mb-2">
          {Math.round(progress)}% Complete
        </div>
      </div>

      {/* Current Step Info */}
      <div className="text-center max-w-md">
        <h3 className="text-xl font-semibold text-text mb-2">
          {currentStep < GENERATION_STEPS.length 
            ? GENERATION_STEPS[currentStep].title
            : 'Finalizing Your Card'
          }
        </h3>
        <p className="text-textMuted mb-6">
          {generationMessage || 'Creating your personalized birthday card...'}
        </p>

        {/* Recipient Info Display */}
        <div className="bg-surface rounded-lg p-4 border border-border">
          <div className="flex items-center justify-center space-x-4 text-sm">
            <div className="flex items-center space-x-2">
              <span className="text-textMuted">Creating for:</span>
              <span className="font-medium text-primary">{recipientData.name}</span>
            </div>
            <div className="w-1 h-1 bg-textMuted rounded-full" />
            <div className="flex items-center space-x-2">
              <span className="text-textMuted">Age:</span>
              <span className="font-medium text-primary">{recipientData.age}</span>
            </div>
            {recipientData.interests.length > 0 && (
              <>
                <div className="w-1 h-1 bg-textMuted rounded-full" />
                <div className="flex items-center space-x-2">
                  <span className="text-textMuted">Interests:</span>
                  <span className="font-medium text-primary">
                    {recipientData.interests.slice(0, 2).join(', ')}
                    {recipientData.interests.length > 2 && '...'}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Fun Facts */}
      <div className="mt-8 text-center max-w-md">
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-4 border border-primary/20">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">AI Magic in Progress</span>
          </div>
          <p className="text-xs text-textMuted">
            Our AI is analyzing {recipientData.interests.length} interests, 
            {recipientData.personalityTraits.length} personality traits, and their age 
            to create the perfect personalized birthday card!
          </p>
        </div>
      </div>

      {/* Loading Animation */}
      <div className="mt-6 flex space-x-1">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="w-2 h-2 bg-primary rounded-full animate-bounce"
            style={{ animationDelay: `${i * 0.1}s` }}
          />
        ))}
      </div>
    </div>
  );
}