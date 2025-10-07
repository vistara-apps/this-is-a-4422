import React, { useState } from 'react';
import { Wand2, RefreshCw, Copy, Check } from 'lucide-react';

// Mock AI message generation - in production, this would integrate with OpenAI API
const generateMessages = (recipient, occasion, preferences = {}) => {
  const { tone = 'friendly', length = 'medium', includeEmojis = true } = preferences;
  
  const templates = {
    birthday: {
      friendly: [
        `Happy Birthday ${recipient.name}! 🎉 Hope your special day is filled with joy, laughter, and all your favorite things. You deserve all the happiness in the world!`,
        `Wishing you the most amazing birthday, ${recipient.name}! 🎂 May this new year of life bring you incredible adventures and beautiful memories.`,
        `Happy Birthday to someone truly special! 🌟 ${recipient.name}, may your day be as wonderful as you are and your year ahead be filled with blessings.`,
        `It's your birthday, ${recipient.name}! 🎈 Time to celebrate another year of your awesomeness. Hope it's absolutely fantastic!`
      ],
      formal: [
        `Dear ${recipient.name}, wishing you a very happy birthday and a year filled with success, health, and happiness.`,
        `On your special day, ${recipient.name}, may you be surrounded by love and joy. Happy Birthday!`,
        `Warmest birthday wishes to you, ${recipient.name}. May this new year bring you prosperity and fulfillment.`
      ],
      funny: [
        `Happy Birthday ${recipient.name}! 🎂 You're not getting older, you're just becoming a classic!`,
        `Another year older, another year wiser... or so they say! 😄 Happy Birthday ${recipient.name}!`,
        `${recipient.name}, you're like a fine wine - you get better with age! 🍷 Happy Birthday!`
      ]
    },
    anniversary: {
      romantic: [
        `Happy Anniversary ${recipient.name}! 💕 Every day with you is a beautiful adventure. Here's to many more years of love and laughter together.`,
        `To my amazing ${recipient.name}, happy anniversary! 💖 Thank you for being my partner in all of life's adventures.`,
        `Another year of love, laughter, and unforgettable memories with you, ${recipient.name}. Happy Anniversary! 💕`
      ],
      friendly: [
        `Happy Anniversary ${recipient.name}! 🎉 Celebrating another year of your beautiful journey together.`,
        `Congratulations on another wonderful year, ${recipient.name}! 🥂 Wishing you both continued happiness.`
      ]
    },
    graduation: {
      inspiring: [
        `Congratulations ${recipient.name}! 🎓 Your hard work and dedication have paid off. The future is bright ahead of you!`,
        `Way to go, ${recipient.name}! 🌟 This is just the beginning of all the amazing things you'll accomplish.`,
        `So proud of you, ${recipient.name}! 🎉 Your graduation is proof that dreams do come true with hard work.`
      ]
    }
  };

  const occasionTemplates = templates[occasion.type] || templates.birthday;
  const toneTemplates = occasionTemplates[tone] || occasionTemplates.friendly || occasionTemplates[Object.keys(occasionTemplates)[0]];
  
  // Add recipient interests if available
  const interests = recipient.interests || [];
  const interestMessages = interests.length > 0 ? [
    `Happy ${occasion.type} ${recipient.name}! 🎉 Hope you get to enjoy some ${interests.join(', ')} on your special day!`,
    `Wishing you a wonderful ${occasion.type}, ${recipient.name}! 🌟 May your day be filled with ${interests[0]} and all the things you love most.`
  ] : [];

  const allMessages = [...toneTemplates, ...interestMessages];
  
  // Remove emojis if not wanted
  if (!includeEmojis) {
    return allMessages.map(msg => msg.replace(/[^\w\s.,!?'-]/g, '').replace(/\s+/g, ' ').trim());
  }
  
  return allMessages;
};

export default function AIMessageGenerator({ recipient, occasion, onSelectMessage, onClose }) {
  const [messages, setMessages] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [preferences, setPreferences] = useState({
    tone: 'friendly',
    length: 'medium',
    includeEmojis: true
  });
  const [copiedIndex, setCopiedIndex] = useState(null);

  const generateNewMessages = async () => {
    setIsGenerating(true);
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const newMessages = generateMessages(recipient, occasion, preferences);
      setMessages(newMessages.slice(0, 4)); // Show top 4 messages
    } catch (error) {
      console.error('Error generating messages:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyMessage = async (message, index) => {
    try {
      await navigator.clipboard.writeText(message);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (error) {
      console.error('Failed to copy message:', error);
    }
  };

  const handleSelectMessage = (message) => {
    onSelectMessage(message);
    onClose();
  };

  // Generate initial messages on component mount
  React.useEffect(() => {
    generateNewMessages();
  }, []);

  return (
    <div className="space-y-6">
      {/* Preferences */}
      <div className="space-y-4">
        <h4 className="font-medium text-text">Message Preferences</h4>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text mb-2">Tone</label>
            <select
              value={preferences.tone}
              onChange={(e) => setPreferences(prev => ({ ...prev, tone: e.target.value }))}
              className="input-field"
            >
              <option value="friendly">Friendly</option>
              <option value="formal">Formal</option>
              <option value="funny">Funny</option>
              {occasion.type === 'anniversary' && <option value="romantic">Romantic</option>}
              {occasion.type === 'graduation' && <option value="inspiring">Inspiring</option>}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-text mb-2">Length</label>
            <select
              value={preferences.length}
              onChange={(e) => setPreferences(prev => ({ ...prev, length: e.target.value }))}
              className="input-field"
            >
              <option value="short">Short</option>
              <option value="medium">Medium</option>
              <option value="long">Long</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={preferences.includeEmojis}
              onChange={(e) => setPreferences(prev => ({ ...prev, includeEmojis: e.target.checked }))}
              className="rounded border-border text-primary focus:ring-primary"
            />
            <span className="text-sm text-text">Include emojis</span>
          </label>
          
          <button
            onClick={generateNewMessages}
            disabled={isGenerating}
            className="btn-secondary flex items-center"
          >
            {isGenerating ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary mr-2"></div>
            ) : (
              <RefreshCw className="w-4 h-4 mr-2" />
            )}
            Generate New
          </button>
        </div>
      </div>

      {/* Generated Messages */}
      <div className="space-y-3">
        <h4 className="font-medium text-text">Generated Messages</h4>
        
        {isGenerating ? (
          <div className="space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-surface rounded-lg p-4">
                  <div className="h-4 bg-border rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-border rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {messages.map((message, index) => (
              <div
                key={index}
                className="bg-surface rounded-lg p-4 border border-border hover:border-primary/50 transition-colors"
              >
                <p className="text-sm text-text mb-3 leading-relaxed">{message}</p>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleSelectMessage(message)}
                    className="btn-primary text-xs px-3 py-1"
                  >
                    Use This Message
                  </button>
                  <button
                    onClick={() => copyMessage(message, index)}
                    className="btn-secondary text-xs px-3 py-1 flex items-center"
                  >
                    {copiedIndex === index ? (
                      <>
                        <Check className="w-3 h-3 mr-1" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 mr-1" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Tips */}
      <div className="bg-blue-50 rounded-lg p-4">
        <p className="text-sm text-blue-800">
          💡 <strong>Tip:</strong> You can further customize any message after selecting it. 
          The AI considers {recipient.name}'s interests: {recipient.interests?.join(', ') || 'general preferences'}.
        </p>
      </div>
    </div>
  );
}