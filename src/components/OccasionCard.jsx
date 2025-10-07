import React from 'react';
import { Gift, Clock, CheckCircle, Calendar, Sparkles } from 'lucide-react';
import { format } from 'date-fns';

export default function OccasionCard({ occasion, variant = 'upcoming', onScheduleGift, onCreateCard }) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'today':
        return 'bg-gradient-to-r from-accent to-accent/80 text-white border-accent animate-pulse-slow';
      case 'upcoming':
        return 'bg-white border-primary/20 border-2';
      case 'future':
        return 'bg-white border-border';
      case 'past':
        return 'bg-surface border-border opacity-75';
      default:
        return 'bg-white border-border';
    }
  };

  const getCountdownBadge = () => {
    if (occasion.daysUntil === 0) {
      return (
        <div className="bg-white/20 text-white px-3 py-1 rounded-full text-sm font-medium">
          Today!
        </div>
      );
    } else if (occasion.daysUntil === 1) {
      return (
        <div className="bg-warning/10 text-warning px-3 py-1 rounded-full text-sm font-medium">
          Tomorrow
        </div>
      );
    } else if (occasion.daysUntil <= 7) {
      return (
        <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
          {occasion.daysUntil} days
        </div>
      );
    } else {
      return (
        <div className="bg-surface text-textMuted px-3 py-1 rounded-full text-sm font-medium">
          {format(occasion.occasionDate, 'MMM d')}
        </div>
      );
    }
  };

  const getActionButton = () => {
    if (occasion.hasScheduledGift) {
      return (
        <div className="flex items-center text-success text-sm font-medium">
          <CheckCircle className="w-4 h-4 mr-1" />
          Scheduled
        </div>
      );
    }

    return (
      <div className="flex space-x-2">
        {onCreateCard && occasion.type === 'birthday' && (
          <button
            onClick={() => onCreateCard(occasion.id)}
            className={`btn-secondary text-sm px-3 py-2 ${
              variant === 'today' ? 'bg-white/20 text-white hover:bg-white/30 border-white/30' : ''
            }`}
          >
            <Sparkles className="w-4 h-4 mr-1" />
            Card
          </button>
        )}
        <button
          onClick={() => onScheduleGift(occasion.id)}
          className={`btn-primary text-sm px-4 py-2 ${
            variant === 'today' ? 'bg-white text-accent hover:bg-gray-100' : ''
          }`}
        >
          <Gift className="w-4 h-4 mr-1" />
          Schedule Gift
        </button>
      </div>
    );
  };

  return (
    <div className={`card p-4 ${getVariantStyles()} animate-slideUp`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3 flex-1">
          {/* Avatar */}
          <div className="w-12 h-12 rounded-full overflow-hidden bg-surface flex-shrink-0">
            {occasion.recipient?.avatarUrl ? (
              <img 
                src={occasion.recipient.avatarUrl} 
                alt={occasion.recipient.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-primary flex items-center justify-center">
                <span className="text-white font-medium text-lg">
                  {occasion.recipient?.name?.charAt(0) || 'U'}
                </span>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <h4 className={`font-semibold truncate ${
              variant === 'today' ? 'text-white' : 'text-text'
            }`}>
              {occasion.name}
            </h4>
            <p className={`text-sm ${
              variant === 'today' ? 'text-white/80' : 'text-textMuted'
            }`}>
              {occasion.recipient?.name} • {occasion.type}
            </p>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center space-x-3">
          {getCountdownBadge()}
          {getActionButton()}
        </div>
      </div>
    </div>
  );
}