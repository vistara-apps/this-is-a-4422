import React, { useState, useEffect } from 'react';
import { Calendar, Heart, User, Palette, Star, Plus, X } from 'lucide-react';
import { format, differenceInYears } from 'date-fns';
import { CARD_THEMES, INTEREST_CUSTOMIZATIONS } from '../utils/cardTemplates';

const RELATIONSHIP_OPTIONS = [
  { type: 'family', label: 'Family', specific: ['parent', 'child', 'sibling', 'grandparent', 'grandchild', 'cousin', 'aunt', 'uncle'] },
  { type: 'friend', label: 'Friend', closeness: ['casual', 'close', 'best'] },
  { type: 'colleague', label: 'Colleague' },
  { type: 'romantic', label: 'Romantic Partner' }
];

const PERSONALITY_TRAITS = [
  'creative', 'artistic', 'energetic', 'outgoing', 'sophisticated', 'professional',
  'funny', 'adventurous', 'calm', 'thoughtful', 'spontaneous', 'organized'
];

const INTEREST_OPTIONS = Object.keys(INTEREST_CUSTOMIZATIONS);

export default function CardCustomizationForm({ initialData, onComplete }) {
  const [formData, setFormData] = useState({
    name: '',
    birthDate: format(new Date(), 'yyyy-MM-dd'),
    relationship: { type: 'friend', closeness: 'casual' },
    interests: [],
    preferences: { theme: '' },
    personalityTraits: [],
    customMessage: '',
    ...initialData
  });

  const [errors, setErrors] = useState({});
  const [customInterest, setCustomInterest] = useState('');

  // Calculate age from birth date
  const age = differenceInYears(new Date(), new Date(formData.birthDate));

  useEffect(() => {
    setFormData(prev => ({ ...prev, age }));
  }, [age]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.birthDate) {
      newErrors.birthDate = 'Birth date is required';
    }

    if (age < 0 || age > 120) {
      newErrors.birthDate = 'Please enter a valid birth date';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onComplete(formData);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleRelationshipChange = (type, specific = null, closeness = null) => {
    setFormData(prev => ({
      ...prev,
      relationship: { type, specific, closeness }
    }));
  };

  const handleInterestToggle = (interest) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleAddCustomInterest = () => {
    if (customInterest.trim() && !formData.interests.includes(customInterest.trim().toLowerCase())) {
      setFormData(prev => ({
        ...prev,
        interests: [...prev.interests, customInterest.trim().toLowerCase()]
      }));
      setCustomInterest('');
    }
  };

  const handlePersonalityTraitToggle = (trait) => {
    setFormData(prev => ({
      ...prev,
      personalityTraits: prev.personalityTraits.includes(trait)
        ? prev.personalityTraits.filter(t => t !== trait)
        : [...prev.personalityTraits, trait]
    }));
  };

  const selectedRelationship = RELATIONSHIP_OPTIONS.find(r => r.type === formData.relationship.type);

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-8">
      {/* Basic Information */}
      <div className="space-y-6">
        <div className="flex items-center space-x-3 mb-4">
          <User className="w-6 h-6 text-primary" />
          <h2 className="text-xl font-semibold text-text">Basic Information</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors ${
                errors.name ? 'border-red-500' : 'border-border'
              }`}
              placeholder="Enter their name"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Birth Date *
            </label>
            <div className="relative">
              <input
                type="date"
                value={formData.birthDate}
                onChange={(e) => handleInputChange('birthDate', e.target.value)}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors ${
                  errors.birthDate ? 'border-red-500' : 'border-border'
                }`}
              />
              <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-textMuted pointer-events-none" />
            </div>
            {errors.birthDate && <p className="text-red-500 text-sm mt-1">{errors.birthDate}</p>}
            {age >= 0 && age <= 120 && (
              <p className="text-textMuted text-sm mt-1">They will be {age} years old</p>
            )}
          </div>
        </div>
      </div>

      {/* Relationship */}
      <div className="space-y-4">
        <div className="flex items-center space-x-3 mb-4">
          <Heart className="w-6 h-6 text-primary" />
          <h2 className="text-xl font-semibold text-text">Your Relationship</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {RELATIONSHIP_OPTIONS.map((option) => (
            <button
              key={option.type}
              type="button"
              onClick={() => handleRelationshipChange(option.type)}
              className={`p-3 border rounded-lg text-center transition-colors ${
                formData.relationship.type === option.type
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        {/* Specific relationship options */}
        {selectedRelationship?.specific && (
          <div className="mt-4">
            <label className="block text-sm font-medium text-text mb-2">
              Specific Relationship
            </label>
            <select
              value={formData.relationship.specific || ''}
              onChange={(e) => handleRelationshipChange(formData.relationship.type, e.target.value)}
              className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
            >
              <option value="">Select...</option>
              {selectedRelationship.specific.map((spec) => (
                <option key={spec} value={spec}>
                  {spec.charAt(0).toUpperCase() + spec.slice(1)}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Friend closeness */}
        {selectedRelationship?.closeness && (
          <div className="mt-4">
            <label className="block text-sm font-medium text-text mb-2">
              How close are you?
            </label>
            <div className="flex space-x-3">
              {selectedRelationship.closeness.map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => handleRelationshipChange(formData.relationship.type, null, level)}
                  className={`px-4 py-2 border rounded-lg transition-colors ${
                    formData.relationship.closeness === level
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  {level.charAt(0).toUpperCase() + level.slice(1)}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Interests */}
      <div className="space-y-4">
        <div className="flex items-center space-x-3 mb-4">
          <Star className="w-6 h-6 text-primary" />
          <h2 className="text-xl font-semibold text-text">Their Interests</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {INTEREST_OPTIONS.map((interest) => (
            <button
              key={interest}
              type="button"
              onClick={() => handleInterestToggle(interest)}
              className={`p-3 border rounded-lg text-center transition-colors ${
                formData.interests.includes(interest)
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              {interest.charAt(0).toUpperCase() + interest.slice(1)}
            </button>
          ))}
        </div>

        {/* Custom interest input */}
        <div className="flex space-x-3">
          <input
            type="text"
            value={customInterest}
            onChange={(e) => setCustomInterest(e.target.value)}
            placeholder="Add custom interest"
            className="flex-1 px-4 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddCustomInterest())}
          />
          <button
            type="button"
            onClick={handleAddCustomInterest}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {/* Selected interests */}
        {formData.interests.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {formData.interests.map((interest) => (
              <span
                key={interest}
                className="flex items-center space-x-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
              >
                <span>{interest}</span>
                <button
                  type="button"
                  onClick={() => handleInterestToggle(interest)}
                  className="hover:bg-primary/20 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Personality Traits */}
      <div className="space-y-4">
        <div className="flex items-center space-x-3 mb-4">
          <Star className="w-6 h-6 text-primary" />
          <h2 className="text-xl font-semibold text-text">Personality Traits</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {PERSONALITY_TRAITS.map((trait) => (
            <button
              key={trait}
              type="button"
              onClick={() => handlePersonalityTraitToggle(trait)}
              className={`p-2 border rounded-lg text-center transition-colors text-sm ${
                formData.personalityTraits.includes(trait)
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              {trait.charAt(0).toUpperCase() + trait.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Theme Preference */}
      <div className="space-y-4">
        <div className="flex items-center space-x-3 mb-4">
          <Palette className="w-6 h-6 text-primary" />
          <h2 className="text-xl font-semibold text-text">Theme Preference</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          <button
            type="button"
            onClick={() => handleInputChange('preferences', { ...formData.preferences, theme: '' })}
            className={`p-3 border rounded-lg text-center transition-colors ${
              !formData.preferences.theme
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-border hover:border-primary/50'
            }`}
          >
            Surprise Me!
          </button>
          {Object.entries(CARD_THEMES).map(([key, theme]) => (
            <button
              key={key}
              type="button"
              onClick={() => handleInputChange('preferences', { ...formData.preferences, theme: key })}
              className={`p-3 border rounded-lg text-center transition-colors ${
                formData.preferences.theme === key
                  ? 'border-primary bg-primary/10 text-primary'
                  : 'border-border hover:border-primary/50'
              }`}
              style={{
                backgroundColor: formData.preferences.theme === key ? theme.colors.accent : undefined
              }}
            >
              {theme.name}
            </button>
          ))}
        </div>
      </div>

      {/* Custom Message */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-text mb-2">
            Custom Message (Optional)
          </label>
          <textarea
            value={formData.customMessage}
            onChange={(e) => handleInputChange('customMessage', e.target.value)}
            placeholder="Add a personal message that will be included in the card..."
            className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary resize-none"
            rows={3}
          />
          <p className="text-textMuted text-sm mt-1">
            Leave blank to let AI generate a personalized message
          </p>
        </div>
      </div>

      {/* Submit Button */}
      <div className="pt-6">
        <button
          type="submit"
          className="w-full px-6 py-4 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center justify-center space-x-2"
        >
          <Star className="w-5 h-5" />
          <span>Generate Birthday Card</span>
        </button>
      </div>
    </form>
  );
}