import React, { useState, useEffect } from 'react';
import { Sparkles, Plus, ExternalLink, TrendingUp } from 'lucide-react';

export default function AIGiftSuggestions({ recipient, budget = 50, onAddGift }) {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBudget, setSelectedBudget] = useState(budget);

  // Mock AI suggestions based on recipient interests
  const generateSuggestions = (interests, budgetTier) => {
    const baseSuggestions = {
      technology: [
        { name: 'Tech Gadget Bundle', price: 25, category: 'Electronics', confidence: 0.92 },
        { name: 'Premium Software License', price: 49, category: 'Software', confidence: 0.88 },
        { name: 'Smart Home Device', price: 89, category: 'IoT', confidence: 0.85 }
      ],
      coffee: [
        { name: 'Artisan Coffee Subscription', price: 29, category: 'Food & Drink', confidence: 0.95 },
        { name: 'Premium Coffee Beans', price: 18, category: 'Food & Drink', confidence: 0.90 },
        { name: 'Coffee Brewing Kit', price: 65, category: 'Kitchen', confidence: 0.87 }
      ],
      books: [
        { name: 'Bestseller Book Collection', price: 35, category: 'Books', confidence: 0.93 },
        { name: 'E-Reader Subscription', price: 15, category: 'Digital', confidence: 0.89 },
        { name: 'Bookstore Gift Card', price: 25, category: 'Gift Cards', confidence: 0.85 }
      ],
      gaming: [
        { name: 'Gaming Accessories', price: 45, category: 'Gaming', confidence: 0.91 },
        { name: 'Game Store Credit', price: 30, category: 'Digital', confidence: 0.88 },
        { name: 'Gaming Merchandise', price: 22, category: 'Collectibles', confidence: 0.84 }
      ],
      music: [
        { name: 'Premium Music Subscription', price: 12, category: 'Digital', confidence: 0.94 },
        { name: 'Vinyl Record Collection', price: 55, category: 'Music', confidence: 0.87 },
        { name: 'Concert Tickets', price: 75, category: 'Entertainment', confidence: 0.90 }
      ],
      art: [
        { name: 'Art Supply Kit', price: 40, category: 'Art & Crafts', confidence: 0.92 },
        { name: 'Museum Membership', price: 60, category: 'Culture', confidence: 0.88 },
        { name: 'Digital Art Tools', price: 35, category: 'Software', confidence: 0.85 }
      ],
      plants: [
        { name: 'Rare Plant Collection', price: 45, category: 'Plants', confidence: 0.96 },
        { name: 'Gardening Tool Set', price: 32, category: 'Garden', confidence: 0.89 },
        { name: 'Plant Care Subscription', price: 28, category: 'Subscription', confidence: 0.91 }
      ],
      cooking: [
        { name: 'Gourmet Cooking Kit', price: 55, category: 'Kitchen', confidence: 0.93 },
        { name: 'Specialty Ingredients Box', price: 38, category: 'Food', confidence: 0.90 },
        { name: 'Cooking Class Voucher', price: 65, category: 'Education', confidence: 0.87 }
      ]
    };

    let allSuggestions = [];
    
    // Get suggestions based on interests
    interests?.forEach(interest => {
      if (baseSuggestions[interest]) {
        allSuggestions = [...allSuggestions, ...baseSuggestions[interest]];
      }
    });

    // If no interests match, provide general suggestions
    if (allSuggestions.length === 0) {
      allSuggestions = [
        { name: 'Gift Card Bundle', price: 25, category: 'Gift Cards', confidence: 0.75 },
        { name: 'Experience Voucher', price: 50, category: 'Experiences', confidence: 0.80 },
        { name: 'Subscription Box', price: 35, category: 'Subscription', confidence: 0.78 }
      ];
    }

    // Filter by budget and sort by confidence
    const budgetFiltered = allSuggestions
      .filter(item => item.price <= budgetTier * 1.2) // Allow 20% over budget
      .sort((a, b) => b.confidence - a.confidence)
      .slice(0, 5);

    return budgetFiltered.map((item, index) => ({
      ...item,
      id: `suggestion-${index}`,
      image: `https://images.unsplash.com/photo-${1500000000000 + index}?w=200&h=200&fit=crop`,
      description: `Perfect for someone who loves ${interests?.[0] || 'great gifts'}`,
      inStock: Math.random() > 0.1, // 90% in stock
      estimatedDelivery: Math.floor(Math.random() * 5) + 2 // 2-7 days
    }));
  };

  useEffect(() => {
    setLoading(true);
    // Simulate AI processing time
    const timer = setTimeout(() => {
      const newSuggestions = generateSuggestions(recipient?.interests, selectedBudget);
      setSuggestions(newSuggestions);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [recipient, selectedBudget]);

  const budgetTiers = [10, 25, 50, 100, 200];

  if (loading) {
    return (
      <div className="card p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Sparkles className="w-5 h-5 text-primary animate-pulse" />
          <h3 className="text-lg font-semibold text-text">AI Gift Suggestions</h3>
        </div>
        
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="animate-pulse">
              <div className="flex space-x-4">
                <div className="w-16 h-16 bg-surface rounded-lg"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-surface rounded w-3/4"></div>
                  <div className="h-3 bg-surface rounded w-1/2"></div>
                  <div className="h-3 bg-surface rounded w-1/4"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold text-text">AI Gift Suggestions</h3>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-textMuted">Budget:</span>
          <select
            value={selectedBudget}
            onChange={(e) => setSelectedBudget(parseInt(e.target.value))}
            className="text-sm border border-border rounded px-2 py-1 focus:outline-none focus:border-primary"
          >
            {budgetTiers.map(tier => (
              <option key={tier} value={tier}>${tier}</option>
            ))}
          </select>
        </div>
      </div>

      {recipient && (
        <div className="mb-4 p-3 bg-accentSoft rounded-lg">
          <p className="text-sm text-text">
            <span className="font-medium">Analyzing:</span> {recipient.name}'s interests in{' '}
            {recipient.interests?.join(', ') || 'general preferences'}
          </p>
        </div>
      )}

      <div className="space-y-4">
        {suggestions.map((suggestion, index) => (
          <div key={suggestion.id} className="flex space-x-4 p-3 rounded-lg hover:bg-surface transition-colors">
            <div className="relative">
              <img
                src={suggestion.image}
                alt={suggestion.name}
                className="w-16 h-16 rounded-lg object-cover"
                onError={(e) => {
                  e.target.src = `https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=200&h=200&fit=crop`;
                }}
              />
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-white text-xs rounded-full flex items-center justify-center font-bold">
                {index + 1}
              </div>
            </div>
            
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-medium text-text">{suggestion.name}</h4>
                  <p className="text-sm text-textMuted">{suggestion.description}</p>
                  <div className="flex items-center space-x-3 mt-1">
                    <span className="text-sm font-medium text-primary">${suggestion.price}</span>
                    <span className="text-xs px-2 py-1 bg-surface rounded-full text-textMuted">
                      {suggestion.category}
                    </span>
                    <div className="flex items-center space-x-1">
                      <TrendingUp className="w-3 h-3 text-accent" />
                      <span className="text-xs text-accent">
                        {Math.round(suggestion.confidence * 100)}% match
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col space-y-2">
                  <button
                    onClick={() => onAddGift?.(suggestion)}
                    className="flex items-center space-x-1 px-3 py-1 bg-primary text-white text-sm rounded-lg hover:bg-primaryHover transition-colors"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Add</span>
                  </button>
                  <button className="flex items-center space-x-1 px-3 py-1 border border-border text-textMuted text-sm rounded-lg hover:bg-surface transition-colors">
                    <ExternalLink className="w-3 h-3" />
                    <span>View</span>
                  </button>
                </div>
              </div>
              
              <div className="flex items-center justify-between mt-2 text-xs text-textMuted">
                <span className={suggestion.inStock ? 'text-accent' : 'text-warning'}>
                  {suggestion.inStock ? '✓ In Stock' : '⚠ Limited Stock'}
                </span>
                <span>{suggestion.estimatedDelivery} day delivery</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {suggestions.length === 0 && !loading && (
        <div className="text-center py-8">
          <Sparkles className="w-12 h-12 text-textMuted mx-auto mb-3" />
          <p className="text-textMuted">No suggestions available for this recipient yet.</p>
          <p className="text-sm text-textMuted mt-1">Add more interests to get better recommendations.</p>
        </div>
      )}
    </div>
  );
}