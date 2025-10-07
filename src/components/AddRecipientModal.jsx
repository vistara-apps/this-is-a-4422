import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function AddRecipientModal({ onAdd, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    relationship: 'friend',
    walletAddress: '',
    interests: '',
    preferredGiftTypes: ['crypto']
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name) {
      onAdd({
        ...formData,
        interests: formData.interests.split(',').map(i => i.trim()).filter(Boolean),
        avatarUrl: null // In real app, this would be from profile or upload
      });
      onClose();
    }
  };

  const handleGiftTypeChange = (type) => {
    setFormData(prev => ({
      ...prev,
      preferredGiftTypes: prev.preferredGiftTypes.includes(type)
        ? prev.preferredGiftTypes.filter(t => t !== type)
        : [...prev.preferredGiftTypes, type]
    }));
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h3 className="text-lg font-semibold text-text">Add Recipient</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-surface rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-textMuted" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="input-field"
              placeholder="Enter recipient's name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Relationship
            </label>
            <select
              value={formData.relationship}
              onChange={(e) => setFormData(prev => ({ ...prev, relationship: e.target.value }))}
              className="input-field"
            >
              <option value="friend">Friend</option>
              <option value="family">Family</option>
              <option value="partner">Partner</option>
              <option value="colleague">Colleague</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Wallet Address (Optional)
            </label>
            <input
              type="text"
              value={formData.walletAddress}
              onChange={(e) => setFormData(prev => ({ ...prev, walletAddress: e.target.value }))}
              className="input-field"
              placeholder="0x..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Interests (comma-separated)
            </label>
            <input
              type="text"
              value={formData.interests}
              onChange={(e) => setFormData(prev => ({ ...prev, interests: e.target.value }))}
              className="input-field"
              placeholder="e.g., coffee, books, tech"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Preferred Gift Types
            </label>
            <div className="space-y-2">
              {['crypto', 'physical', 'both'].map(type => (
                <label key={type} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.preferredGiftTypes.includes(type)}
                    onChange={() => handleGiftTypeChange(type)}
                    className="mr-2"
                  />
                  <span className="text-sm text-text capitalize">{type}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary flex-1"
              disabled={!formData.name}
            >
              Add Recipient
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}