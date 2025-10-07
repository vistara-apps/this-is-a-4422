// Card templates for different themes and occasions
export const cardTemplates = {
  elegant: {
    backgrounds: [
      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    ],
    fonts: ['serif', 'sans-serif'],
    decorations: ['✨', '🌟', '💫', '🎭', '🥂', '💎', '👑', '🎪'],
    colors: {
      text: '#ffffff',
      accent: '#ffd700'
    }
  },
  playful: {
    backgrounds: [
      'linear-gradient(135deg, #ff9a9e 0%, #fecfef 50%, #fecfef 100%)',
      'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
      'linear-gradient(135deg, #ff8a80 0%, #ffb74d 100%)'
    ],
    fonts: ['cursive', 'sans-serif'],
    decorations: ['🎈', '🎉', '🎊', '🎂', '🎁', '🦄', '🌈', '🎪', '🎠'],
    colors: {
      text: '#333333',
      accent: '#ff6b6b'
    }
  },
  minimalist: {
    backgrounds: [
      'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      'linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)',
      'linear-gradient(135deg, #fdfcfb 0%, #e2d1c3 100%)',
      'linear-gradient(135deg, #f8ffae 0%, #43c6ac 100%)'
    ],
    fonts: ['sans-serif'],
    decorations: ['🎯', '📐', '⭐', '🔷', '🔸', '◆', '▲', '●'],
    colors: {
      text: '#2c3e50',
      accent: '#3498db'
    }
  },
  vintage: {
    backgrounds: [
      'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)',
      'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
      'linear-gradient(135deg, #fdbb2d 0%, #22c1c3 100%)',
      'linear-gradient(135deg, #ff7e5f 0%, #feb47b 100%)'
    ],
    fonts: ['serif', 'cursive'],
    decorations: ['🌹', '📜', '🕯️', '🎪', '🎠', '🦋', '🌸', '🍃'],
    colors: {
      text: '#8b4513',
      accent: '#cd853f'
    }
  }
};

export const messageTemplates = {
  formal: {
    birthday: [
      'Dear {name}, wishing you a wonderful birthday filled with joy and happiness!',
      'Happy Birthday {name}! May this special day bring you endless joy and beautiful memories.',
      'Warmest birthday wishes to {name}. May your day be as special as you are!',
      'On your special day, {name}, I wish you all the happiness in the world.',
      'May your birthday be filled with laughter, love, and all your heart desires, {name}.'
    ],
    anniversary: [
      'Congratulations on your special anniversary, {name}!',
      'Wishing you both continued happiness on your anniversary.',
      'May your love continue to grow stronger with each passing year.'
    ]
  },
  casual: {
    birthday: [
      'Hey {name}! Hope your birthday is absolutely amazing! 🎉',
      'Happy Birthday {name}! Time to celebrate and have some fun! 🎂',
      '{name}, it\'s your special day! Let\'s make it unforgettable! 🎈',
      'Woohoo! It\'s {name}\'s birthday! Party time! 🥳',
      'Another year older, another year awesome! Happy Birthday {name}! 🎊'
    ],
    anniversary: [
      'Happy Anniversary {name}! Here\'s to many more years of happiness! 💕',
      'Cheers to your anniversary! You two are amazing together! 🥂',
      'Another year of love and laughter! Happy Anniversary! 💖'
    ]
  },
  heartfelt: {
    birthday: [
      'Dear {name}, on your special day, I want you to know how much you mean to me. Happy Birthday!',
      '{name}, may your birthday be filled with love, laughter, and all the things that make you smile.',
      'Happy Birthday {name}! You bring so much joy to everyone around you.',
      'Celebrating you today, {name}. Thank you for being such a wonderful person in my life.',
      'Your kindness and warmth make the world a better place, {name}. Happy Birthday!'
    ],
    anniversary: [
      'Your love story continues to inspire us all. Happy Anniversary {name}!',
      'Watching your love grow has been a beautiful journey. Happy Anniversary!',
      'May your bond continue to strengthen with each passing year. Happy Anniversary!'
    ]
  }
};

export const interestBasedElements = {
  music: {
    decorations: ['🎵', '🎶', '🎤', '🎸', '🎹', '🥁'],
    messages: [
      'May your life be filled with beautiful melodies!',
      'Here\'s to another year of making music and memories!',
      'Keep dancing to the rhythm of life!'
    ]
  },
  sports: {
    decorations: ['⚽', '🏀', '🎾', '🏈', '⚾', '🏐'],
    messages: [
      'May you score big in life this year!',
      'Here\'s to another winning year!',
      'Keep playing the game of life with passion!'
    ]
  },
  art: {
    decorations: ['🎨', '🖌️', '🖼️', '✏️', '🎭', '🌈'],
    messages: [
      'May your year be filled with creativity and inspiration!',
      'Keep painting your world with beautiful colors!',
      'Here\'s to another masterpiece year!'
    ]
  },
  reading: {
    decorations: ['📚', '📖', '✒️', '📝', '🔖', '📜'],
    messages: [
      'May this new chapter of your life be your best yet!',
      'Here\'s to another year of adventures and stories!',
      'Keep writing your beautiful life story!'
    ]
  },
  travel: {
    decorations: ['✈️', '🗺️', '📍', '🧳', '🌍', '🏔️'],
    messages: [
      'May your journey ahead be filled with amazing adventures!',
      'Here\'s to exploring new horizons this year!',
      'Wishing you safe travels and wonderful discoveries!'
    ]
  },
  photography: {
    decorations: ['📷', '📸', '🌅', '🌺', '🦋', '✨'],
    messages: [
      'May you capture beautiful moments this year!',
      'Here\'s to focusing on all the good things ahead!',
      'Keep framing life\'s precious memories!'
    ]
  },
  coffee: {
    decorations: ['☕', '🫖', '🥐', '☕', '🍰', '📖'],
    messages: [
      'May your year be as warm and comforting as your favorite brew!',
      'Here\'s to another year of perfect moments and perfect coffee!',
      'Wishing you a year filled with cozy moments!'
    ]
  }
};

export const ageBasedElements = {
  child: { // 1-12
    decorations: ['🎈', '🎂', '🎁', '🦄', '🌈', '⭐', '🎪', '🎠'],
    themes: ['playful'],
    messages: [
      'Hope your special day is magical!',
      'Wishing you lots of fun and surprises!',
      'May all your birthday wishes come true!'
    ]
  },
  teen: { // 13-19
    decorations: ['🎉', '🎊', '🎵', '📱', '🎮', '🍕', '🎬', '⚡'],
    themes: ['playful', 'minimalist'],
    messages: [
      'Hope your birthday is totally awesome!',
      'Another year of being amazing!',
      'Celebrate big - you deserve it!'
    ]
  },
  adult: { // 20-64
    decorations: ['🥂', '🎯', '⭐', '💫', '🌟', '🎭', '🎪', '💎'],
    themes: ['elegant', 'minimalist', 'vintage'],
    messages: [
      'Wishing you success and happiness in the year ahead!',
      'May this year bring you closer to your dreams!',
      'Here\'s to another year of growth and achievement!'
    ]
  },
  senior: { // 65+
    decorations: ['🌹', '🕯️', '📜', '🦋', '🌸', '🍃', '☕', '📚'],
    themes: ['elegant', 'vintage'],
    messages: [
      'Celebrating your wisdom and wonderful life!',
      'May your special day be filled with cherished memories!',
      'Wishing you health, happiness, and joy!'
    ]
  }
};

export function getAgeCategory(age) {
  if (!age) return 'adult';
  const numAge = parseInt(age);
  if (numAge <= 12) return 'child';
  if (numAge <= 19) return 'teen';
  if (numAge <= 64) return 'adult';
  return 'senior';
}