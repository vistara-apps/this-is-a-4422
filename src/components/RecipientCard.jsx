import React, { useState } from 'react';
import { Calendar, Gift, Plus, Heart, User, Briefcase, Users, Sparkles } from 'lucide-react';
import { format } from 'date-fns';

export default function RecipientCard({ recipient, occasions, onAddOccasion, onScheduleGift, onCreateCard }) {
  const [expanded, setExpanded] = useState(false);
  const [showAddOccasion, setShowAddOccasion] = useState(false);
  const [occasionForm, setOccasionForm] = useState({
    type: 'birthday',
    name: '',
    date: ''
  });

  const getRelationshipIcon = (relationship) => {
    switch (relationship) {
      case 'family': return Heart;
      case 'partner': return Heart;
      case 'colleague': return Briefcase;
      case 'friend': return Users;
      default: return User;
    }
  };

  const RelationshipIcon = getRelationshipIcon(recipient.relationship);

  const handleAddOccasion = (e) => {
    e.preventDefault();
    if (occasionForm.name && occasionForm.date) {
      onAddOccasion({
        ...occasionForm,
        recipientId: recipient.id,
        isRecurring: true,
        reminderDays: [7, 3, 1]
      });
      setOccasionForm({ type: 'birthday', name: '', date: '' });
      setShowAddOccasion(false);
    }
  };

  return (
    <div className="card">
      {/* Main Card Content */}
      <div className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 flex-1">
            {/* Avatar */}
            <div className="w-12 h-12 rounded-full overflow-hidden bg-surface flex-shrink-0">
              {recipient.avatarUrl ? (
                <img 
                  src={recipient.avatarUrl} 
                  alt={recipient.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-primary flex items-center justify-center">
                  <span className="text-white font-medium text-lg">
                    {recipient.name.charAt(0)}
                  </span>
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2">
                <h4 className="font-semibold text-text truncate">{recipient.name}</h4>
                <div className="flex items-center text-textMuted">
                  <RelationshipIcon className="w-4 h-4" />
                </div>
              </div>
              <p className="text-sm text-textMuted capitalize">{recipient.relationship}</p>
              {occasions.length > 0 && (
                <p className="text-xs text-textMuted mt-1">
                  {occasions.length} occasion{occasions.length !== 1 ? 's' : ''}
                </p>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2">
            {onCreateCard && (
              <button
                onClick={() => onCreateCard(recipient)}
                className="flex items-center space-x-1 px-3 py-1 bg-gradient-to-r from-primary to-secondary text-white text-xs rounded-full hover:opacity-90 transition-opacity"
              >
                <Sparkles className="w-3 h-3" />
                <span>Card</span>
              </button>
            )}
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-textMuted hover:text-text transition-colors p-2"
            >
              {expanded ? 'Less' : 'More'}
            </button>
          </div>
        </div>
      </div>

      {/* Expanded Content */}
      {expanded && (
        <div className="border-t border-border p-4 bg-surface/50">
          {/* Interests */}
          {recipient.interests?.length > 0 && (
            <div className="mb-4">
              <h5 className="text-sm font-medium text-text mb-2">Interests</h5>
              <div className="flex flex-wrap gap-2">
                {recipient.interests.map(interest => (
                  <span 
                    key={interest}
                    className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Occasions */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <h5 className="text-sm font-medium text-text">Occasions</h5>
              <button
                onClick={() => setShowAddOccasion(true)}
                className="text-primary text-xs hover:underline flex items-center"
              >
                <Plus className="w-3 h-3 mr-1" />
                Add
              </button>
            </div>
            
            {occasions.length > 0 ? (
              <div className="space-y-2">
                {occasions.map(occasion => (
                  <div key={occasion.id} className="flex items-center justify-between bg-white p-3 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-textMuted" />
                      <div>
                        <p className="text-sm font-medium text-text">{occasion.name}</p>
                        <p className="text-xs text-textMuted capitalize">{occasion.type} • {occasion.date}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => onScheduleGift(occasion.id)}
                      className="text-primary text-xs hover:underline flex items-center"
                    >
                      <Gift className="w-3 h-3 mr-1" />
                      Schedule
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-textMuted text-sm">No occasions added yet</p>
            )}
          </div>

          {/* Add Occasion Form */}
          {showAddOccasion && (
            <form onSubmit={handleAddOccasion} className="bg-white p-4 rounded-lg border border-border space-y-3">
              <h6 className="font-medium text-text">Add Occasion</h6>
              
              <div>
                <label className="block text-xs font-medium text-text mb-1">Type</label>
                <select
                  value={occasionForm.type}
                  onChange={(e) => setOccasionForm(prev => ({ ...prev, type: e.target.value }))}
                  className="input-field text-sm"
                >
                  <option value="birthday">Birthday</option>
                  <option value="anniversary">Anniversary</option>
                  <option value="holiday">Holiday</option>
                  <option value="custom">Custom</option>
                </select>
              </div>
              
              <div>
                <label className="block text-xs font-medium text-text mb-1">Name</label>
                <input
                  type="text"
                  value={occasionForm.name}
                  onChange={(e) => setOccasionForm(prev => ({ ...prev, name: e.target.value }))}
                  className="input-field text-sm"
                  placeholder="e.g., John's Birthday"
                />
              </div>
              
              <div>
                <label className="block text-xs font-medium text-text mb-1">Date (MM-DD)</label>
                <input
                  type="text"
                  value={occasionForm.date}
                  onChange={(e) => setOccasionForm(prev => ({ ...prev, date: e.target.value }))}
                  className="input-field text-sm"
                  placeholder="03-15"
                  pattern="[0-1][0-9]-[0-3][0-9]"
                />
              </div>
              
              <div className="flex space-x-2">
                <button
                  type="button"
                  onClick={() => setShowAddOccasion(false)}
                  className="btn-secondary text-sm px-3 py-2 flex-1"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary text-sm px-3 py-2 flex-1"
                >
                  Add
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
}