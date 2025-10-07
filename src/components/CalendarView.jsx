import React from 'react';
import { Calendar, Gift, Clock, CheckCircle } from 'lucide-react';
import { format, addDays } from 'date-fns';
import { useGiftChain } from '../hooks/useGiftChain';
import OccasionCard from './OccasionCard';

export default function CalendarView({ occasions, scheduledGifts, onScheduleGift, onCreateCard }) {
  const { getUpcomingOccasions } = useGiftChain();
  const upcomingOccasions = getUpcomingOccasions();
  
  const todayOccasions = upcomingOccasions.filter(o => o.daysUntil === 0);
  const weekOccasions = upcomingOccasions.filter(o => o.daysUntil > 0 && o.daysUntil <= 7);
  const futureOccasions = upcomingOccasions.filter(o => o.daysUntil > 7);

  return (
    <div className="py-6 space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-text mb-2">Upcoming Occasions</h2>
        <p className="text-textMuted">Never miss a special moment</p>
      </div>

      {/* Today's Occasions */}
      {todayOccasions.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-text flex items-center">
            <div className="w-2 h-2 bg-accent rounded-full mr-2 animate-pulse-slow"></div>
            Today
          </h3>
          <div className="space-y-3">
            {todayOccasions.map(occasion => (
              <OccasionCard
                key={occasion.id}
                occasion={occasion}
                variant="today"
                onScheduleGift={onScheduleGift}
                onCreateCard={onCreateCard}
              />
            ))}
          </div>
        </div>
      )}

      {/* This Week */}
      {weekOccasions.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-text">This Week</h3>
          <div className="space-y-3">
            {weekOccasions.map(occasion => (
              <OccasionCard
                key={occasion.id}
                occasion={occasion}
                variant="upcoming"
                onScheduleGift={onScheduleGift}
                onCreateCard={onCreateCard}
              />
            ))}
          </div>
        </div>
      )}

      {/* Coming Up */}
      {futureOccasions.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-text">Coming Up</h3>
          <div className="space-y-3">
            {futureOccasions.slice(0, 5).map(occasion => (
              <OccasionCard
                key={occasion.id}
                occasion={occasion}
                variant="future"
                onScheduleGift={onScheduleGift}
                onCreateCard={onCreateCard}
              />
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {upcomingOccasions.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="w-16 h-16 text-textMuted mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-text mb-2">No upcoming occasions</h3>
          <p className="text-textMuted">Add some recipients to get started</p>
        </div>
      )}
    </div>
  );
}