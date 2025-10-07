import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Wand2, 
  Palette, 
  MessageSquare, 
  Image,
  CheckCircle,
  Loader2
} from 'lucide-react';

export default function AICardGenerator({ isGenerating, cardData }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);

  const generationSteps = [
    {
      id: 'analyzing',
      title: 'Analyzing Preferences',
      description: 'Understanding recipient details and preferences',
      icon: Wand2,
      duration: 800
    },
    {
      id: 'theme',
      title: 'Selecting Design Theme',
      description: 'Choosing the perfect visual style',
      icon: Palette,
      duration: 600
    },
    {
      id: 'message',
      title: 'Crafting Personal Message',
      description: 'Generating heartfelt birthday wishes',
      icon: MessageSquare,
      duration: 1000
    },
    {
      id: 'graphics',
      title: 'Creating Graphics',
      description: 'Designing decorative elements and layout',
      icon: Image,
      duration: 600
    }
  ];

  useEffect(() => {
    if (!isGenerating) return;

    let stepIndex = 0;
    const processSteps = () => {
      if (stepIndex < generationSteps.length) {
        setCurrentStep(stepIndex);
        
        setTimeout(() => {
          setCompletedSteps(prev => [...prev, stepIndex]);
          stepIndex++;
          processSteps();
        }, generationSteps[stepIndex].duration);
      }
    };

    processSteps();
  }, [isGenerating]);

  if (!cardData) return null;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="card p-8 text-center">
        {/* Header */}
        <div className="mb-8">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-primary animate-pulse" />
          </div>
          <h2 className="text-2xl font-bold text-text mb-2">
            Creating Your Birthday Card
          </h2>
          <p className="text-textMuted">
            Our AI is crafting a personalized card for {cardData.recipientName}
          </p>
        </div>

        {/* Progress Steps */}
        <div className="space-y-6">
          {generationSteps.map((step, index) => {
            const Icon = step.icon;
            const isActive = currentStep === index;
            const isCompleted = completedSteps.includes(index);
            const isPending = index > currentStep;

            return (
              <div
                key={step.id}
                className={`flex items-center p-4 rounded-lg transition-all duration-300 ${
                  isActive 
                    ? 'bg-primary/5 border border-primary/20' 
                    : isCompleted 
                    ? 'bg-success/5 border border-success/20'
                    : 'bg-gray-50 border border-gray-200'
                }`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 transition-all duration-300 ${
                  isCompleted 
                    ? 'bg-success text-white' 
                    : isActive 
                    ? 'bg-primary text-white' 
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {isCompleted ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : isActive ? (
                    <Loader2 className="w-6 h-6 animate-spin" />
                  ) : (
                    <Icon className="w-6 h-6" />
                  )}
                </div>
                
                <div className="text-left flex-1">
                  <h3 className={`font-semibold transition-colors ${
                    isCompleted 
                      ? 'text-success' 
                      : isActive 
                      ? 'text-primary' 
                      : 'text-gray-500'
                  }`}>
                    {step.title}
                  </h3>
                  <p className={`text-sm ${
                    isActive ? 'text-textMuted' : 'text-gray-400'
                  }`}>
                    {step.description}
                  </p>
                </div>

                {isActive && (
                  <div className="ml-4">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Card Preview Info */}
        <div className="mt-8 p-4 bg-surface rounded-lg">
          <h3 className="font-semibold text-text mb-2">Card Details</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-textMuted">Recipient:</span>
              <div className="font-medium">{cardData.recipientName}</div>
            </div>
            <div>
              <span className="text-textMuted">Theme:</span>
              <div className="font-medium capitalize">{cardData.theme}</div>
            </div>
            <div>
              <span className="text-textMuted">Tone:</span>
              <div className="font-medium capitalize">{cardData.tone}</div>
            </div>
            <div>
              <span className="text-textMuted">Interests:</span>
              <div className="font-medium">
                {cardData.interests.length > 0 ? cardData.interests.join(', ') : 'None selected'}
              </div>
            </div>
          </div>
        </div>

        {/* Fun Facts */}
        <div className="mt-6 text-center">
          <p className="text-sm text-textMuted italic">
            💡 Did you know? Our AI considers over 50 design elements to create the perfect birthday card!
          </p>
        </div>
      </div>
    </div>
  );
}