// AI Service for generating birthday cards and messages
// Note: In production, API calls should be made through a backend service for security

class AIService {
  constructor() {
    // Mock API responses for demo purposes
    this.mockEnabled = true;
  }

  // Generate AI-powered birthday card design
  async generateCardDesign(preferences) {
    if (this.mockEnabled) {
      return this.mockGenerateCardDesign(preferences);
    }

    // In production, this would call your backend API which interfaces with AI services
    try {
      const response = await fetch('/api/generate-card-design', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(preferences),
      });

      if (!response.ok) {
        throw new Error('Failed to generate card design');
      }

      return await response.json();
    } catch (error) {
      console.error('Error generating card design:', error);
      throw error;
    }
  }

  // Generate personalized birthday message
  async generateMessage(recipientInfo, occasionType = 'birthday') {
    if (this.mockEnabled) {
      return this.mockGenerateMessage(recipientInfo, occasionType);
    }

    try {
      const response = await fetch('/api/generate-message', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ recipientInfo, occasionType }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate message');
      }

      return await response.json();
    } catch (error) {
      console.error('Error generating message:', error);
      throw error;
    }
  }

  // Mock implementation for demo
  mockGenerateCardDesign(preferences) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const designs = [
          {
            id: 'design_1',
            style: preferences.style || 'modern',
            theme: preferences.theme || 'birthday',
            colors: preferences.colors || ['#FF6B6B', '#4ECDC4', '#45B7D1'],
            backgroundUrl: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=600&fit=crop',
            elements: [
              {
                type: 'text',
                content: 'Happy Birthday!',
                style: {
                  fontSize: '32px',
                  fontFamily: 'Inter, sans-serif',
                  color: '#FFFFFF',
                  textAlign: 'center',
                  fontWeight: 'bold'
                },
                position: { x: 200, y: 100 }
              },
              {
                type: 'decoration',
                content: '🎉',
                style: { fontSize: '48px' },
                position: { x: 50, y: 50 }
              },
              {
                type: 'decoration',
                content: '🎂',
                style: { fontSize: '48px' },
                position: { x: 350, y: 50 }
              }
            ]
          },
          {
            id: 'design_2',
            style: 'elegant',
            theme: 'birthday',
            colors: ['#8B5CF6', '#EC4899', '#F59E0B'],
            backgroundUrl: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?w=400&h=600&fit=crop',
            elements: [
              {
                type: 'text',
                content: 'Wishing You Joy!',
                style: {
                  fontSize: '28px',
                  fontFamily: 'Georgia, serif',
                  color: '#FFFFFF',
                  textAlign: 'center',
                  fontWeight: 'normal'
                },
                position: { x: 200, y: 120 }
              },
              {
                type: 'decoration',
                content: '✨',
                style: { fontSize: '36px' },
                position: { x: 80, y: 80 }
              },
              {
                type: 'decoration',
                content: '🌟',
                style: { fontSize: '36px' },
                position: { x: 320, y: 80 }
              }
            ]
          },
          {
            id: 'design_3',
            style: 'playful',
            theme: 'birthday',
            colors: ['#FF9F43', '#FF6B6B', '#A8E6CF'],
            backgroundUrl: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&h=600&fit=crop',
            elements: [
              {
                type: 'text',
                content: 'Party Time!',
                style: {
                  fontSize: '36px',
                  fontFamily: 'Comic Sans MS, cursive',
                  color: '#FFFFFF',
                  textAlign: 'center',
                  fontWeight: 'bold'
                },
                position: { x: 200, y: 110 }
              },
              {
                type: 'decoration',
                content: '🎈',
                style: { fontSize: '42px' },
                position: { x: 60, y: 60 }
              },
              {
                type: 'decoration',
                content: '🎊',
                style: { fontSize: '42px' },
                position: { x: 340, y: 60 }
              }
            ]
          }
        ];

        // Select design based on preferences
        let selectedDesign = designs[0];
        if (preferences.style === 'elegant') {
          selectedDesign = designs[1];
        } else if (preferences.style === 'playful') {
          selectedDesign = designs[2];
        }

        resolve({
          success: true,
          design: selectedDesign,
          alternatives: designs.filter(d => d.id !== selectedDesign.id)
        });
      }, 2000); // Simulate API delay
    });
  }

  mockGenerateMessage(recipientInfo, occasionType) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const messages = {
          birthday: [
            `Happy Birthday, ${recipientInfo.name}! 🎉 May your special day be filled with joy, laughter, and all your favorite things. Here's to another year of amazing adventures!`,
            `Wishing you the happiest of birthdays, ${recipientInfo.name}! 🎂 Your friendship means the world to me, and I hope this new year brings you everything you've been dreaming of.`,
            `${recipientInfo.name}, it's your special day! 🌟 Thank you for being such an incredible person. May this birthday mark the beginning of your best year yet!`
          ],
          anniversary: [
            `Happy Anniversary! 💕 Celebrating another year of love, laughter, and beautiful memories together. Here's to many more wonderful years ahead!`,
            `To my amazing partner, happy anniversary! 🥂 Every day with you is a gift, and I'm grateful for all the joy you bring to my life.`
          ]
        };

        const messageOptions = messages[occasionType] || messages.birthday;
        const selectedMessage = messageOptions[Math.floor(Math.random() * messageOptions.length)];

        resolve({
          success: true,
          message: selectedMessage,
          alternatives: messageOptions.filter(m => m !== selectedMessage)
        });
      }, 1500);
    });
  }

  // Get available card templates
  getCardTemplates() {
    return [
      {
        id: 'modern',
        name: 'Modern',
        description: 'Clean, contemporary design',
        preview: '🎨'
      },
      {
        id: 'elegant',
        name: 'Elegant',
        description: 'Sophisticated and refined',
        preview: '✨'
      },
      {
        id: 'playful',
        name: 'Playful',
        description: 'Fun and colorful',
        preview: '🎈'
      },
      {
        id: 'minimalist',
        name: 'Minimalist',
        description: 'Simple and clean',
        preview: '⚪'
      }
    ];
  }

  // Get available themes
  getThemes() {
    return [
      { id: 'birthday', name: 'Birthday', emoji: '🎂' },
      { id: 'anniversary', name: 'Anniversary', emoji: '💕' },
      { id: 'celebration', name: 'Celebration', emoji: '🎉' },
      { id: 'gratitude', name: 'Thank You', emoji: '🙏' }
    ];
  }

  // Get color palettes
  getColorPalettes() {
    return [
      {
        id: 'warm',
        name: 'Warm',
        colors: ['#FF6B6B', '#FF8E53', '#FF6B9D']
      },
      {
        id: 'cool',
        name: 'Cool',
        colors: ['#4ECDC4', '#45B7D1', '#96CEB4']
      },
      {
        id: 'vibrant',
        name: 'Vibrant',
        colors: ['#A8E6CF', '#FFD93D', '#FF6B6B']
      },
      {
        id: 'elegant',
        name: 'Elegant',
        colors: ['#8B5CF6', '#EC4899', '#F59E0B']
      }
    ];
  }
}

export const aiService = new AIService();