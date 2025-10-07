import { useState, useEffect } from 'react';
import { addDays, format, parseISO } from 'date-fns';

// Mock data matching the specification's data model
const mockRecipients = [
  {
    id: 'r1',
    userId: 'user1',
    name: 'Sarah Chen',
    walletAddress: '0x742d35Cc4Cd5B5c6a0C7e3b3F2F3b4A2E3b5F2a3',
    fid: '12345',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=64&h=64&fit=crop&crop=face',
    relationship: 'friend',
    interests: ['technology', 'coffee', 'books'],
    preferredGiftTypes: ['crypto', 'physical'],
    createdAt: new Date().toISOString()
  },
  {
    id: 'r2',
    userId: 'user1',
    name: 'Michael Rodriguez',
    walletAddress: '0x8ba1f109551bd432803012645hac136c34b5f2a3',
    fid: '67890',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face',
    relationship: 'family',
    interests: ['gaming', 'music', 'tech'],
    preferredGiftTypes: ['crypto'],
    createdAt: new Date().toISOString()
  },
  {
    id: 'r3',
    userId: 'user1',
    name: 'Emma Wilson',
    walletAddress: null,
    fid: '54321',
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face',
    relationship: 'partner',
    interests: ['art', 'plants', 'cooking'],
    preferredGiftTypes: ['physical', 'both'],
    createdAt: new Date().toISOString()
  }
];

const mockOccasions = [
  {
    id: 'o1',
    recipientId: 'r1',
    type: 'birthday',
    name: "Sarah's Birthday",
    date: '03-15', // MM-DD format
    isRecurring: true,
    reminderDays: [7, 3, 1],
    createdAt: new Date().toISOString()
  },
  {
    id: 'o2',
    recipientId: 'r2',
    type: 'birthday',
    name: "Michael's Birthday",
    date: '12-08',
    isRecurring: true,
    reminderDays: [7, 3, 1],
    createdAt: new Date().toISOString()
  },
  {
    id: 'o3',
    recipientId: 'r3',
    type: 'anniversary',
    name: 'Our Anniversary',
    date: '06-20',
    isRecurring: true,
    reminderDays: [14, 7, 3, 1],
    createdAt: new Date().toISOString()
  }
];

export function useGiftChain() {
  const [recipients, setRecipients] = useState(mockRecipients);
  const [occasions, setOccasions] = useState(mockOccasions);
  const [scheduledGifts, setScheduledGifts] = useState([]);
  const [vaultBalance, setVaultBalance] = useState(250.75); // Mock USDC balance
  const [giftHistory, setGiftHistory] = useState([]);

  // Add new recipient
  const addRecipient = (recipientData) => {
    const newRecipient = {
      id: `r${Date.now()}`,
      userId: 'user1',
      ...recipientData,
      createdAt: new Date().toISOString()
    };
    setRecipients(prev => [...prev, newRecipient]);
    return newRecipient;
  };

  // Add new occasion
  const addOccasion = (occasionData) => {
    const newOccasion = {
      id: `o${Date.now()}`,
      ...occasionData,
      createdAt: new Date().toISOString()
    };
    setOccasions(prev => [...prev, newOccasion]);
    return newOccasion;
  };

  // Schedule a gift
  const scheduleGift = (giftData) => {
    const newGift = {
      id: `g${Date.now()}`,
      ...giftData,
      status: 'scheduled',
      createdAt: new Date().toISOString()
    };
    setScheduledGifts(prev => [...prev, newGift]);
    
    // Deduct from vault balance (mock)
    if (giftData.cryptoAmount) {
      setVaultBalance(prev => prev - parseFloat(giftData.cryptoAmount));
    }
    
    return newGift;
  };

  // Add funds to vault
  const addFundsToVault = (amount) => {
    setVaultBalance(prev => prev + parseFloat(amount));
  };

  // Get upcoming occasions (next 30 days)
  const getUpcomingOccasions = () => {
    const today = new Date();
    const currentYear = today.getFullYear();
    
    return occasions.map(occasion => {
      const [month, day] = occasion.date.split('-');
      let occasionDate = new Date(currentYear, parseInt(month) - 1, parseInt(day));
      
      // If the date has passed this year, use next year
      if (occasionDate < today) {
        occasionDate = new Date(currentYear + 1, parseInt(month) - 1, parseInt(day));
      }
      
      const daysUntil = Math.ceil((occasionDate - today) / (1000 * 60 * 60 * 24));
      const recipient = recipients.find(r => r.id === occasion.recipientId);
      const hasScheduledGift = scheduledGifts.some(g => g.occasionId === occasion.id);
      
      return {
        ...occasion,
        occasionDate,
        daysUntil,
        recipient,
        hasScheduledGift
      };
    }).sort((a, b) => a.daysUntil - b.daysUntil);
  };

  return {
    recipients,
    occasions,
    scheduledGifts,
    vaultBalance,
    giftHistory,
    addRecipient,
    addOccasion,
    scheduleGift,
    addFundsToVault,
    getUpcomingOccasions
  };
}