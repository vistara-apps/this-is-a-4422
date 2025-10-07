import React from 'react';
import { Check } from 'lucide-react';

const templates = {
  birthday: [
    {
      id: 'birthday-classic',
      name: 'Classic Birthday',
      preview: '🎂',
      colors: { primary: '#6366f1', secondary: '#f59e0b', background: '#ffffff' },
      elements: [
        { type: 'emoji', content: '🎂', size: 'large', position: 'center' },
        { type: 'confetti', pattern: 'scattered' }
      ]
    },
    {
      id: 'birthday-party',
      name: 'Party Time',
      preview: '🎉',
      colors: { primary: '#ec4899', secondary: '#8b5cf6', background: '#fef7ff' },
      elements: [
        { type: 'emoji', content: '🎉', size: 'large', position: 'center' },
        { type: 'balloons', pattern: 'floating' }
      ]
    },
    {
      id: 'birthday-elegant',
      name: 'Elegant',
      preview: '✨',
      colors: { primary: '#1f2937', secondary: '#d97706', background: '#f9fafb' },
      elements: [
        { type: 'emoji', content: '✨', size: 'medium', position: 'corners' },
        { type: 'border', style: 'gold' }
      ]
    },
    {
      id: 'birthday-fun',
      name: 'Fun & Colorful',
      preview: '🌈',
      colors: { primary: '#10b981', secondary: '#f59e0b', background: '#ecfdf5' },
      elements: [
        { type: 'emoji', content: '🌈', size: 'large', position: 'top' },
        { type: 'stars', pattern: 'scattered' }
      ]
    }
  ],
  anniversary: [
    {
      id: 'anniversary-romantic',
      name: 'Romantic',
      preview: '💕',
      colors: { primary: '#be185d', secondary: '#f97316', background: '#fdf2f8' },
      elements: [
        { type: 'emoji', content: '💕', size: 'large', position: 'center' },
        { type: 'hearts', pattern: 'floating' }
      ]
    },
    {
      id: 'anniversary-classic',
      name: 'Classic Love',
      preview: '❤️',
      colors: { primary: '#dc2626', secondary: '#fbbf24', background: '#ffffff' },
      elements: [
        { type: 'emoji', content: '❤️', size: 'large', position: 'center' },
        { type: 'roses', pattern: 'border' }
      ]
    }
  ],
  graduation: [
    {
      id: 'graduation-success',
      name: 'Success',
      preview: '🎓',
      colors: { primary: '#1d4ed8', secondary: '#fbbf24', background: '#f0f9ff' },
      elements: [
        { type: 'emoji', content: '🎓', size: 'large', position: 'center' },
        { type: 'stars', pattern: 'celebration' }
      ]
    }
  ],
  general: [
    {
      id: 'general-celebration',
      name: 'Celebration',
      preview: '🎊',
      colors: { primary: '#7c3aed', secondary: '#f59e0b', background: '#faf5ff' },
      elements: [
        { type: 'emoji', content: '🎊', size: 'large', position: 'center' },
        { type: 'confetti', pattern: 'burst' }
      ]
    }
  ]
};

export default function CardTemplates({ occasionType = 'birthday', selectedTemplate, onSelectTemplate }) {
  const availableTemplates = templates[occasionType] || templates.general;

  return (
    <div className="p-6">
      <h4 className="font-medium text-text mb-4">Choose a Template</h4>
      <div className="space-y-3">
        {availableTemplates.map((template) => (
          <button
            key={template.id}
            onClick={() => onSelectTemplate(template)}
            className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
              selectedTemplate?.id === template.id
                ? 'border-primary bg-primary/5'
                : 'border-border hover:border-primary/50 hover:bg-surface'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl"
                  style={{ backgroundColor: `${template.colors.primary}20` }}
                >
                  {template.preview}
                </div>
                <div>
                  <p className="font-medium text-text">{template.name}</p>
                  <div className="flex space-x-1 mt-1">
                    <div 
                      className="w-3 h-3 rounded-full border border-white"
                      style={{ backgroundColor: template.colors.primary }}
                    />
                    <div 
                      className="w-3 h-3 rounded-full border border-white"
                      style={{ backgroundColor: template.colors.secondary }}
                    />
                    <div 
                      className="w-3 h-3 rounded-full border border-gray-300"
                      style={{ backgroundColor: template.colors.background }}
                    />
                  </div>
                </div>
              </div>
              {selectedTemplate?.id === template.id && (
                <Check className="w-5 h-5 text-primary" />
              )}
            </div>
          </button>
        ))}
      </div>
      
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-blue-800">
          💡 <strong>Tip:</strong> Each template can be fully customized with your own colors, messages, and decorative elements.
        </p>
      </div>
    </div>
  );
}