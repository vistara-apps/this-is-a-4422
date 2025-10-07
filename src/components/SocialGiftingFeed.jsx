import React, { useState, useEffect } from 'react';
import { Heart, MessageCircle, Share, Gift, Trophy, ExternalLink } from 'lucide-react';
import { farcasterService } from '../services/farcasterService';

export default function SocialGiftingFeed({ userFid }) {
  const [giftFeed, setGiftFeed] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userBadges, setUserBadges] = useState([]);

  // Mock social gifting feed data
  const mockGiftFeed = [
    {
      id: 'gift-1',
      gifter: {
        fid: '12345',
        username: 'sarah.eth',
        displayName: 'Sarah Chen',
        pfpUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=64&h=64&fit=crop&crop=face'
      },
      recipient: {
        fid: '67890',
        username: 'mike.base',
        displayName: 'Michael Rodriguez',
        pfpUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face'
      },
      giftType: 'crypto',
      amount: '25 USDC',
      occasion: 'Birthday',
      message: 'Happy birthday Mike! 🎉 Thanks for being an amazing friend!',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      reactions: {
        likes: 12,
        comments: 3,
        shares: 2
      },
      hasThankYou: true,
      thankYouMessage: 'Thank you so much Sarah! This made my day! 💙',
      warpcastUrl: 'https://warpcast.com/mike.base/0x12345'
    },
    {
      id: 'gift-2',
      gifter: {
        fid: '54321',
        username: 'emma.art',
        displayName: 'Emma Wilson',
        pfpUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face'
      },
      recipient: {
        fid: '12345',
        username: 'sarah.eth',
        displayName: 'Sarah Chen',
        pfpUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=64&h=64&fit=crop&crop=face'
      },
      giftType: 'physical',
      amount: 'Art Supply Kit',
      occasion: 'Just Because',
      message: 'Saw this and thought of you! Keep creating beautiful things ✨',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
      reactions: {
        likes: 8,
        comments: 5,
        shares: 1
      },
      hasThankYou: false,
      warpcastUrl: 'https://warpcast.com/emma.art/0x67890'
    },
    {
      id: 'gift-3',
      gifter: {
        fid: '67890',
        username: 'mike.base',
        displayName: 'Michael Rodriguez',
        pfpUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face'
      },
      recipient: {
        fid: '54321',
        username: 'emma.art',
        displayName: 'Emma Wilson',
        pfpUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face'
      },
      giftType: 'crypto',
      amount: '50 ETH',
      occasion: 'Anniversary',
      message: 'Happy anniversary to us! Here\'s to many more years together 💕',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      reactions: {
        likes: 25,
        comments: 8,
        shares: 4
      },
      hasThankYou: true,
      thankYouMessage: 'I love you so much! Best partner ever 🥰',
      warpcastUrl: 'https://warpcast.com/mike.base/0x54321'
    }
  ];

  // Mock user badges
  const mockBadges = [
    {
      id: 'generous-giver',
      name: 'Generous Giver',
      description: 'Sent 10+ gifts this year',
      icon: '🎁',
      level: 2,
      progress: 85,
      nextLevel: 'Gift Master'
    },
    {
      id: 'birthday-hero',
      name: 'Birthday Hero',
      description: 'Never missed a birthday',
      icon: '🎂',
      level: 1,
      progress: 60,
      nextLevel: 'Birthday Legend'
    },
    {
      id: 'streak-keeper',
      name: 'Streak Keeper',
      description: '30-day gifting streak',
      icon: '🔥',
      level: 3,
      progress: 95,
      nextLevel: 'Streak Master'
    }
  ];

  useEffect(() => {
    // Simulate loading social feed
    const timer = setTimeout(() => {
      setGiftFeed(mockGiftFeed);
      setUserBadges(mockBadges);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [userFid]);

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    return 'Just now';
  };

  const handleGiftBack = (originalGift) => {
    // This would trigger the gift scheduler for reciprocal gifting
    console.log('Gift back to:', originalGift.gifter);
  };

  const handleReaction = (giftId, reactionType) => {
    setGiftFeed(prev => prev.map(gift => {
      if (gift.id === giftId) {
        return {
          ...gift,
          reactions: {
            ...gift.reactions,
            [reactionType]: gift.reactions[reactionType] + 1
          }
        };
      }
      return gift;
    }));
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map(i => (
          <div key={i} className="card p-4 animate-pulse">
            <div className="flex space-x-3">
              <div className="w-10 h-10 bg-surface rounded-full"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-surface rounded w-3/4"></div>
                <div className="h-3 bg-surface rounded w-1/2"></div>
                <div className="h-16 bg-surface rounded"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* User Badges Section */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-text mb-4 flex items-center">
          <Trophy className="w-5 h-5 text-warning mr-2" />
          Your Generosity Badges
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {userBadges.map(badge => (
            <div key={badge.id} className="bg-surface rounded-lg p-4 text-center">
              <div className="text-2xl mb-2">{badge.icon}</div>
              <h4 className="font-medium text-text text-sm">{badge.name}</h4>
              <p className="text-xs text-textMuted mb-2">{badge.description}</p>
              
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-textMuted">Level {badge.level}</span>
                  <span className="text-primary">{badge.progress}%</span>
                </div>
                <div className="w-full bg-border rounded-full h-1">
                  <div 
                    className="bg-primary h-1 rounded-full transition-all duration-300"
                    style={{ width: `${badge.progress}%` }}
                  />
                </div>
                <p className="text-xs text-textMuted">Next: {badge.nextLevel}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Social Gift Feed */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-text flex items-center">
          <Heart className="w-5 h-5 text-error mr-2" />
          Recent Gift Activity
        </h3>

        {giftFeed.map(gift => (
          <div key={gift.id} className="card p-4 space-y-4">
            {/* Gift Header */}
            <div className="flex items-start space-x-3">
              <img
                src={gift.gifter.pfpUrl}
                alt={gift.gifter.displayName}
                className="w-10 h-10 rounded-full"
              />
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-text">{gift.gifter.displayName}</span>
                  <span className="text-textMuted text-sm">@{gift.gifter.username}</span>
                  <Gift className="w-4 h-4 text-primary" />
                  <span className="font-medium text-text">{gift.recipient.displayName}</span>
                </div>
                <p className="text-sm text-textMuted">
                  {gift.occasion} • {formatTimeAgo(gift.timestamp)}
                </p>
              </div>
            </div>

            {/* Gift Details */}
            <div className="bg-surface rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-text">
                    {gift.giftType === 'crypto' ? '💰' : '🎁'} {gift.amount}
                  </span>
                  <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">
                    {gift.occasion}
                  </span>
                </div>
              </div>
              <p className="text-sm text-text">{gift.message}</p>
            </div>

            {/* Thank You Response */}
            {gift.hasThankYou && (
              <div className="bg-accent/5 border-l-4 border-accent rounded-r-lg p-3">
                <div className="flex items-start space-x-2">
                  <img
                    src={gift.recipient.pfpUrl}
                    alt={gift.recipient.displayName}
                    className="w-6 h-6 rounded-full"
                  />
                  <div>
                    <p className="text-sm font-medium text-text">{gift.recipient.displayName}</p>
                    <p className="text-sm text-textMuted">{gift.thankYouMessage}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center justify-between pt-2 border-t border-border">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => handleReaction(gift.id, 'likes')}
                  className="flex items-center space-x-1 text-textMuted hover:text-error transition-colors"
                >
                  <Heart className="w-4 h-4" />
                  <span className="text-sm">{gift.reactions.likes}</span>
                </button>
                
                <button className="flex items-center space-x-1 text-textMuted hover:text-primary transition-colors">
                  <MessageCircle className="w-4 h-4" />
                  <span className="text-sm">{gift.reactions.comments}</span>
                </button>
                
                <button className="flex items-center space-x-1 text-textMuted hover:text-accent transition-colors">
                  <Share className="w-4 h-4" />
                  <span className="text-sm">{gift.reactions.shares}</span>
                </button>

                <a
                  href={gift.warpcastUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1 text-textMuted hover:text-primary transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span className="text-sm">View</span>
                </a>
              </div>

              <div className="flex space-x-2">
                {!gift.hasThankYou && gift.recipient.fid === userFid && (
                  <button className="px-3 py-1 bg-accent text-white text-sm rounded-lg hover:bg-accent/80 transition-colors">
                    Say Thanks
                  </button>
                )}
                
                <button
                  onClick={() => handleGiftBack(gift)}
                  className="px-3 py-1 bg-primary text-white text-sm rounded-lg hover:bg-primaryHover transition-colors"
                >
                  Gift Back
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {giftFeed.length === 0 && (
        <div className="text-center py-12">
          <Heart className="w-16 h-16 text-textMuted mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-text mb-2">No gift activity yet</h3>
          <p className="text-textMuted">Start gifting to see social activity here</p>
        </div>
      )}
    </div>
  );
}