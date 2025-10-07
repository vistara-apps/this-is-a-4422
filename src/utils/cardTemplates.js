// AI-powered birthday card generation logic
import { format, differenceInYears } from 'date-fns';

// Card themes with color schemes and design elements
export const CARD_THEMES = {
  classic: {
    name: 'Classic',
    colors: {
      primary: '#8B5CF6',
      secondary: '#A78BFA',
      accent: '#F3E8FF',
      text: '#1F2937',
      background: '#FFFFFF'
    },
    fonts: {
      title: 'serif',
      body: 'sans-serif'
    },
    decorations: ['🎉', '🎂', '🎈', '✨']
  },
  modern: {
    name: 'Modern',
    colors: {
      primary: '#06B6D4',
      secondary: '#67E8F9',
      accent: '#CFFAFE',
      text: '#0F172A',
      background: '#FFFFFF'
    },
    fonts: {
      title: 'sans-serif',
      body: 'sans-serif'
    },
    decorations: ['🌟', '💫', '🎊', '🎁']
  },
  playful: {
    name: 'Playful',
    colors: {
      primary: '#F59E0B',
      secondary: '#FCD34D',
      accent: '#FEF3C7',
      text: '#92400E',
      background: '#FFFBEB'
    },
    fonts: {
      title: 'cursive',
      body: 'sans-serif'
    },
    decorations: ['🎪', '🎨', '🌈', '🦄']
  },
  elegant: {
    name: 'Elegant',
    colors: {
      primary: '#BE185D',
      secondary: '#F472B6',
      accent: '#FCE7F3',
      text: '#831843',
      background: '#FDF2F8'
    },
    fonts: {
      title: 'serif',
      body: 'serif'
    },
    decorations: ['🌸', '💐', '🦋', '✨']
  },
  fun: {
    name: 'Fun',
    colors: {
      primary: '#7C3AED',
      secondary: '#A78BFA',
      accent: '#EDE9FE',
      text: '#5B21B6',
      background: '#FAF5FF'
    },
    fonts: {
      title: 'cursive',
      body: 'sans-serif'
    },
    decorations: ['🎉', '🎊', '🎈', '🎁']
  }
};

// Age-appropriate message templates
export const AGE_TEMPLATES = {
  child: {
    range: [1, 12],
    messages: [
      "Hope your special day is filled with lots of fun, laughter, and cake!",
      "Wishing you a birthday that's as awesome as you are!",
      "May your birthday be sprinkled with fun and laughter!",
      "Hope your birthday is magical and wonderful!",
      "Have the most amazing birthday ever!"
    ],
    themes: ['playful', 'fun'],
    decorations: ['🎈', '🎂', '🎉', '🎁', '🦄', '🌈']
  },
  teen: {
    range: [13, 19],
    messages: [
      "Hope your birthday is as cool as you are!",
      "Wishing you an epic birthday celebration!",
      "May this year bring you amazing adventures!",
      "Hope your special day rocks!",
      "Have an absolutely fantastic birthday!"
    ],
    themes: ['modern', 'fun'],
    decorations: ['🎊', '🌟', '💫', '🎵', '📱', '🎮']
  },
  youngAdult: {
    range: [20, 35],
    messages: [
      "Wishing you a year filled with new adventures and achievements!",
      "May this birthday mark the beginning of your best year yet!",
      "Hope your special day is everything you've dreamed of!",
      "Celebrating another year of your amazing journey!",
      "May this new year of life bring you joy and success!"
    ],
    themes: ['modern', 'classic', 'elegant'],
    decorations: ['🥂', '🌟', '🎊', '💐', '✨']
  },
  adult: {
    range: [36, 65],
    messages: [
      "Wishing you a birthday filled with love, laughter, and cherished moments!",
      "May this year bring you peace, happiness, and fulfillment!",
      "Celebrating the wonderful person you are on your special day!",
      "Hope your birthday is as special and amazing as you are!",
      "May this new chapter be your best one yet!"
    ],
    themes: ['classic', 'elegant'],
    decorations: ['🌸', '🍷', '📚', '🎭', '🌹']
  },
  senior: {
    range: [66, 120],
    messages: [
      "Wishing you a birthday filled with love from family and friends!",
      "May your special day be blessed with joy and wonderful memories!",
      "Celebrating a life well-lived and the wisdom you've shared!",
      "Hope your birthday brings you happiness and peace!",
      "May this year be filled with health, happiness, and love!"
    ],
    themes: ['classic', 'elegant'],
    decorations: ['🌺', '📖', '☕', '🌻', '🕊️']
  }
};

// Interest-based customizations
export const INTEREST_CUSTOMIZATIONS = {
  sports: {
    decorations: ['⚽', '🏀', '🏈', '⚾', '🎾', '🏆'],
    messages: [
      "Hope you score big on your birthday!",
      "Wishing you a championship birthday!",
      "May your birthday be a winning celebration!"
    ]
  },
  music: {
    decorations: ['🎵', '🎶', '🎸', '🎹', '🎤', '🎺'],
    messages: [
      "Hope your birthday hits all the right notes!",
      "Wishing you a birthday that's music to your ears!",
      "May your special day be filled with beautiful melodies!"
    ]
  },
  art: {
    decorations: ['🎨', '🖌️', '🖼️', '🎭', '📸', '✏️'],
    messages: [
      "Hope your birthday is a masterpiece!",
      "Wishing you a colorful and creative birthday!",
      "May your special day be painted with joy!"
    ]
  },
  books: {
    decorations: ['📚', '📖', '✍️', '📝', '🔍', '💭'],
    messages: [
      "Hope your birthday story has a happy ending!",
      "Wishing you a birthday filled with new chapters!",
      "May your special day be an adventure worth reading!"
    ]
  },
  travel: {
    decorations: ['✈️', '🌍', '🗺️', '📍', '🏔️', '🏖️'],
    messages: [
      "Hope your birthday takes you on amazing adventures!",
      "Wishing you a birthday journey filled with joy!",
      "May your special day be your favorite destination!"
    ]
  },
  food: {
    decorations: ['🍰', '🧁', '🍕', '🍔', '🍜', '🍷'],
    messages: [
      "Hope your birthday is deliciously wonderful!",
      "Wishing you a birthday that's sweet as cake!",
      "May your special day be filled with your favorite treats!"
    ]
  },
  technology: {
    decorations: ['💻', '📱', '🤖', '⚡', '🔧', '💡'],
    messages: [
      "Hope your birthday is upgraded with happiness!",
      "Wishing you a birthday that's perfectly programmed!",
      "May your special day boot up with joy!"
    ]
  },
  nature: {
    decorations: ['🌸', '🌺', '🦋', '🌿', '🌳', '🌞'],
    messages: [
      "Hope your birthday blooms with happiness!",
      "Wishing you a birthday as beautiful as nature!",
      "May your special day be filled with natural joy!"
    ]
  }
};

// Relationship-based message customizations
export const RELATIONSHIP_MESSAGES = {
  family: {
    child: [
      "To our amazing {relation}, hope your birthday is as wonderful as you are!",
      "Happy birthday to the best {relation} in the world!",
      "Wishing our special {relation} the happiest of birthdays!"
    ],
    adult: [
      "To a wonderful {relation}, may your birthday be filled with love and joy!",
      "Happy birthday to an incredible {relation}!",
      "Celebrating you today, dear {relation}!"
    ]
  },
  friend: {
    casual: [
      "Happy birthday, {name}! Hope your day is awesome!",
      "Wishing you the best birthday ever, {name}!",
      "Hope your birthday rocks, {name}!"
    ],
    close: [
      "Happy birthday to one of my favorite people, {name}!",
      "Wishing my amazing friend {name} the happiest of birthdays!",
      "To my wonderful friend {name}, hope your birthday is perfect!"
    ]
  },
  colleague: [
    "Wishing you a fantastic birthday, {name}!",
    "Hope your special day is wonderful, {name}!",
    "Happy birthday, {name}! Hope you have a great celebration!"
  ]
};

// Main AI generation function
export class AICardGenerator {
  static generateCard(recipientData) {
    const {
      name,
      age,
      birthDate,
      relationship,
      interests = [],
      preferences = {},
      personalityTraits = []
    } = recipientData;

    // Determine age category
    const ageCategory = this.getAgeCategory(age);
    const ageTemplate = AGE_TEMPLATES[ageCategory];

    // Select theme based on preferences or age
    const theme = this.selectTheme(preferences.theme, ageTemplate.themes, personalityTraits);

    // Generate personalized message
    const message = this.generateMessage(name, age, relationship, interests, ageCategory);

    // Select decorations
    const decorations = this.selectDecorations(interests, ageTemplate.decorations);

    // Generate card layout
    const layout = this.generateLayout(theme, message, decorations, name, age);

    return {
      theme,
      message,
      decorations,
      layout,
      metadata: {
        generatedAt: new Date().toISOString(),
        recipientAge: age,
        ageCategory,
        selectedTheme: theme.name
      }
    };
  }

  static getAgeCategory(age) {
    for (const [category, template] of Object.entries(AGE_TEMPLATES)) {
      const [min, max] = template.range;
      if (age >= min && age <= max) {
        return category;
      }
    }
    return 'adult'; // Default fallback
  }

  static selectTheme(preferredTheme, ageAppropriateThemes, personalityTraits) {
    if (preferredTheme && CARD_THEMES[preferredTheme]) {
      return CARD_THEMES[preferredTheme];
    }

    // Select based on personality traits
    if (personalityTraits.includes('creative') || personalityTraits.includes('artistic')) {
      return CARD_THEMES.playful;
    }
    if (personalityTraits.includes('sophisticated') || personalityTraits.includes('professional')) {
      return CARD_THEMES.elegant;
    }
    if (personalityTraits.includes('energetic') || personalityTraits.includes('outgoing')) {
      return CARD_THEMES.fun;
    }

    // Fall back to age-appropriate themes
    const availableThemes = ageAppropriateThemes.map(name => CARD_THEMES[name]);
    return availableThemes[Math.floor(Math.random() * availableThemes.length)];
  }

  static generateMessage(name, age, relationship, interests, ageCategory) {
    const ageTemplate = AGE_TEMPLATES[ageCategory];
    let baseMessage = ageTemplate.messages[Math.floor(Math.random() * ageTemplate.messages.length)];

    // Add interest-specific message if applicable
    if (interests.length > 0) {
      const primaryInterest = interests[0];
      if (INTEREST_CUSTOMIZATIONS[primaryInterest]) {
        const interestMessages = INTEREST_CUSTOMIZATIONS[primaryInterest].messages;
        if (Math.random() > 0.5) { // 50% chance to use interest-specific message
          baseMessage = interestMessages[Math.floor(Math.random() * interestMessages.length)];
        }
      }
    }

    // Add relationship-specific greeting
    if (relationship && RELATIONSHIP_MESSAGES[relationship.type]) {
      const relationMessages = RELATIONSHIP_MESSAGES[relationship.type];
      let greeting;
      
      if (relationship.type === 'family') {
        const category = ageCategory === 'child' || ageCategory === 'teen' ? 'child' : 'adult';
        greeting = relationMessages[category][Math.floor(Math.random() * relationMessages[category].length)];
        greeting = greeting.replace('{relation}', relationship.specific || 'family member');
      } else if (relationship.type === 'friend') {
        const closeness = relationship.closeness || 'casual';
        greeting = relationMessages[closeness][Math.floor(Math.random() * relationMessages[closeness].length)];
      } else {
        greeting = relationMessages[Math.floor(Math.random() * relationMessages.length)];
      }
      
      greeting = greeting.replace('{name}', name);
      return `${greeting}\n\n${baseMessage}`;
    }

    return `Happy Birthday, ${name}!\n\n${baseMessage}`;
  }

  static selectDecorations(interests, ageDecorations) {
    let decorations = [...ageDecorations];

    // Add interest-specific decorations
    interests.forEach(interest => {
      if (INTEREST_CUSTOMIZATIONS[interest]) {
        decorations = decorations.concat(INTEREST_CUSTOMIZATIONS[interest].decorations);
      }
    });

    // Remove duplicates and limit to 6-8 decorations
    decorations = [...new Set(decorations)];
    return decorations.slice(0, 8);
  }

  static generateLayout(theme, message, decorations, name, age) {
    return {
      cardSize: {
        width: 400,
        height: 600
      },
      elements: [
        {
          type: 'background',
          style: {
            backgroundColor: theme.colors.background,
            backgroundImage: `linear-gradient(135deg, ${theme.colors.accent} 0%, ${theme.colors.background} 100%)`
          }
        },
        {
          type: 'title',
          content: `Happy ${age}${this.getOrdinalSuffix(age)} Birthday!`,
          style: {
            fontSize: '28px',
            fontFamily: theme.fonts.title,
            color: theme.colors.primary,
            textAlign: 'center',
            fontWeight: 'bold',
            marginTop: '40px'
          }
        },
        {
          type: 'name',
          content: name,
          style: {
            fontSize: '32px',
            fontFamily: theme.fonts.title,
            color: theme.colors.secondary,
            textAlign: 'center',
            fontWeight: 'bold',
            marginTop: '20px'
          }
        },
        {
          type: 'decorations',
          content: decorations.slice(0, 4),
          style: {
            fontSize: '40px',
            textAlign: 'center',
            marginTop: '30px',
            display: 'flex',
            justifyContent: 'space-around'
          }
        },
        {
          type: 'message',
          content: message,
          style: {
            fontSize: '16px',
            fontFamily: theme.fonts.body,
            color: theme.colors.text,
            textAlign: 'center',
            lineHeight: '1.6',
            margin: '40px 30px',
            padding: '20px',
            backgroundColor: theme.colors.accent,
            borderRadius: '12px',
            border: `2px solid ${theme.colors.secondary}`
          }
        },
        {
          type: 'bottomDecorations',
          content: decorations.slice(4, 8),
          style: {
            fontSize: '30px',
            textAlign: 'center',
            marginTop: '20px',
            display: 'flex',
            justifyContent: 'space-around'
          }
        }
      ]
    };
  }

  static getOrdinalSuffix(age) {
    const lastDigit = age % 10;
    const lastTwoDigits = age % 100;
    
    if (lastTwoDigits >= 11 && lastTwoDigits <= 13) {
      return 'th';
    }
    
    switch (lastDigit) {
      case 1: return 'st';
      case 2: return 'nd';
      case 3: return 'rd';
      default: return 'th';
    }
  }

  // Simulate AI processing delay
  static async generateWithDelay(recipientData, onProgress) {
    const steps = [
      'Analyzing recipient preferences...',
      'Selecting optimal theme...',
      'Generating personalized message...',
      'Choosing decorative elements...',
      'Creating card layout...',
      'Finalizing design...'
    ];

    for (let i = 0; i < steps.length; i++) {
      if (onProgress) {
        onProgress({
          step: i + 1,
          total: steps.length,
          message: steps[i],
          progress: ((i + 1) / steps.length) * 100
        });
      }
      
      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000));
    }

    return this.generateCard(recipientData);
  }
}

export default AICardGenerator;