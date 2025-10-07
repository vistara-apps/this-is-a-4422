import React, { useState } from 'react';
import { 
  User, 
  Heart, 
  Palette, 
  MessageSquare, 
  Calendar,
  Sparkles,
  Music,
  Gamepad2,
  Book,
  Plane,
  Camera,
  Coffee
} from 'lucide-react';

export default function CardCustomizationForm({ recipients, onSubmit }) {
  const [formData, setFormData] = useState({
    recipientName: '',
    age: '',
    relationship: '',
    occasionType: 'birthday',
    theme: 'elegant',
    tone: 'heartfelt',
    interests: [],
    customMessage: '',
    selectedRecipient: null
  });

  const [errors, setErrors] = useState({});

  const themes = [
    { id: 'elegant', name: 'Elegant', description: 'Sophisticated and classy', color: 'bg-gradient-to-r from-purple-500 to-blue-600' },
    { id: 'playful', name: 'Playful', description: 'Fun and colorful', color: 'bg-gradient-to-r from-pink-400 to-yellow-400' },
    { id: 'minimalist', name: 'Minimalist', description: 'Clean and simple', color: 'bg-gradient-to-r from-gray-400 to-blue-400' },
    { id: 'vintage', name: 'Vintage', description: 'Classic and timeless', color: 'bg-gradient-to-r from-amber-400 to-orange-500' }
  ];

  const tones = [
    { id: 'formal', name: 'Formal', description: 'Professional and respectful' },
    { id: 'casual', name: 'Casual', description: 'Friendly and relaxed' },
    { id: 'heartfelt', name: 'Heartfelt', description: 'Warm and emotional' }
  ];

  const interestOptions = [
    { id: 'music', name: 'Music', icon: Music },
    { id: 'sports', name: 'Sports', icon: Gamepad2 },
    { id: 'reading', name: 'Reading', icon: Book },
    { id: 'travel', name: 'Travel', icon: Plane },
    { id: 'photography', name: 'Photography', icon: Camera },
    { id: 'coffee', name: 'Coffee', icon: Coffee }
  ];

  const relationships = [
    'Family Member',
    'Close Friend',
    'Colleague',
    'Acquaintance',
    'Partner',
    'Child',
    'Parent',
    'Sibling'
  ];

  const occasionTypes = [
    { id: 'birthday', name: 'Birthday', description: 'Celebrate another year of life' },
    { id: 'anniversary', name: 'Anniversary', description: 'Commemorate a special date' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleRecipientSelect = (recipient) => {
    setFormData(prev => ({
      ...prev,
      selectedRecipient: recipient,
      recipientName: recipient.name,
      relationship: recipient.relationship || ''
    }));
  };

  const handleInterestToggle = (interestId) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interestId)
        ? prev.interests.filter(id => id !== interestId)
        : [...prev.interests, interestId]
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.recipientName.trim()) {
      newErrors.recipientName = 'Recipient name is required';
    }
    
    if (!formData.relationship) {
      newErrors.relationship = 'Please select your relationship';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Recipient Selection */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <User className="w-5 h-5 text-primary" />
            Recipient Information
          </h2>
          
          {recipients && recipients.length > 0 && (
            <div className="mb-6">
              <label className="block text-sm font-medium text-text mb-2">
                Select from your recipients (optional)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {recipients.map(recipient => (
                  <button
                    key={recipient.id}
                    type="button"
                    onClick={() => handleRecipientSelect(recipient)}
                    className={`p-3 rounded-lg border text-left transition-colors ${
                      formData.selectedRecipient?.id === recipient.id
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="font-medium">{recipient.name}</div>
                    <div className="text-sm text-textMuted">{recipient.email}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Recipient Name *
              </label>
              <input
                type="text"
                value={formData.recipientName}
                onChange={(e) => handleInputChange('recipientName', e.target.value)}
                className={`input-field ${errors.recipientName ? 'border-error' : ''}`}
                placeholder="Enter recipient's name"
              />
              {errors.recipientName && (
                <p className="text-error text-sm mt-1">{errors.recipientName}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Age (optional)
              </label>
              <input
                type="number"
                value={formData.age}
                onChange={(e) => handleInputChange('age', e.target.value)}
                className="input-field"
                placeholder="Enter age"
                min="1"
                max="150"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Occasion Type
              </label>
              <select
                value={formData.occasionType}
                onChange={(e) => handleInputChange('occasionType', e.target.value)}
                className="input-field"
              >
                {occasionTypes.map(occasion => (
                  <option key={occasion.id} value={occasion.id}>{occasion.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Your Relationship *
              </label>
              <select
                value={formData.relationship}
                onChange={(e) => handleInputChange('relationship', e.target.value)}
                className={`input-field ${errors.relationship ? 'border-error' : ''}`}
              >
                <option value="">Select relationship</option>
                {relationships.map(rel => (
                  <option key={rel} value={rel}>{rel}</option>
                ))}
              </select>
              {errors.relationship && (
                <p className="text-error text-sm mt-1">{errors.relationship}</p>
              )}
            </div>
          </div>
        </div>

        {/* Theme Selection */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Palette className="w-5 h-5 text-primary" />
            Card Theme
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {themes.map(theme => (
              <button
                key={theme.id}
                type="button"
                onClick={() => handleInputChange('theme', theme.id)}
                className={`p-4 rounded-lg border transition-all ${
                  formData.theme === theme.id
                    ? 'border-primary ring-2 ring-primary/20'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className={`w-full h-16 rounded-lg mb-3 ${theme.color}`}></div>
                <div className="text-left">
                  <div className="font-medium">{theme.name}</div>
                  <div className="text-sm text-textMuted">{theme.description}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Message Tone */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-primary" />
            Message Tone
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {tones.map(tone => (
              <button
                key={tone.id}
                type="button"
                onClick={() => handleInputChange('tone', tone.id)}
                className={`p-4 rounded-lg border text-left transition-colors ${
                  formData.tone === tone.id
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="font-medium">{tone.name}</div>
                <div className="text-sm text-textMuted">{tone.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Interests */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Heart className="w-5 h-5 text-primary" />
            Recipient's Interests
          </h2>
          <p className="text-textMuted text-sm mb-4">
            Select interests to personalize the card design and message
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {interestOptions.map(interest => {
              const Icon = interest.icon;
              const isSelected = formData.interests.includes(interest.id);
              
              return (
                <button
                  key={interest.id}
                  type="button"
                  onClick={() => handleInterestToggle(interest.id)}
                  className={`p-3 rounded-lg border transition-colors flex flex-col items-center gap-2 ${
                    isSelected
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{interest.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom Message */}
        <div className="card p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Custom Message (Optional)
          </h2>
          <p className="text-textMuted text-sm mb-4">
            Add a personal touch with your own message. The AI will incorporate this into the card.
          </p>
          
          <textarea
            value={formData.customMessage}
            onChange={(e) => handleInputChange('customMessage', e.target.value)}
            className="input-field resize-none"
            rows="4"
            placeholder="Write a personal message or special memory you'd like to include..."
            maxLength="500"
          />
          <div className="text-right text-sm text-textMuted mt-1">
            {formData.customMessage.length}/500
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center">
          <button
            type="submit"
            className="btn-primary px-8 py-4 text-lg flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            Generate AI Birthday Card
          </button>
        </div>
      </form>
    </div>
  );
}