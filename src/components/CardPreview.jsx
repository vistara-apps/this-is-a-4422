import React, { useRef, useState } from 'react';
import { 
  Download, 
  Share2, 
  RefreshCw, 
  ArrowLeft, 
  Edit3,
  Heart,
  Star,
  Sparkles,
  Copy,
  Check
} from 'lucide-react';

export default function CardPreview({ cardData, onRegenerate, onBackToForm }) {
  const cardRef = useRef(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [editingMessage, setEditingMessage] = useState(false);
  const [customMessage, setCustomMessage] = useState(cardData.message);

  const handleDownload = async () => {
    setIsDownloading(true);
    
    try {
      // In a real implementation, you would use html2canvas or similar
      // For now, we'll simulate the download process
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Create a simple download simulation
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.width = 800;
      canvas.height = 600;
      
      // Set background
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      if (cardData.theme.background.includes('gradient')) {
        gradient.addColorStop(0, '#667eea');
        gradient.addColorStop(1, '#764ba2');
      }
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Add text
      ctx.fillStyle = cardData.theme.textColor;
      ctx.font = 'bold 32px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`Happy Birthday ${cardData.recipientName}!`, canvas.width / 2, 200);
      
      // Download the image
      const link = document.createElement('a');
      link.download = `birthday-card-${cardData.recipientName.replace(/\s+/g, '-')}.png`;
      link.href = canvas.toDataURL();
      link.click();
      
    } catch (error) {
      console.error('Error downloading card:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Birthday Card for ${cardData.recipientName}`,
          text: `Check out this personalized birthday card I created!`,
          url: window.location.href
        });
      } catch (error) {
        console.log('Error sharing:', error);
        fallbackShare();
      }
    } else {
      fallbackShare();
    }
  };

  const fallbackShare = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleMessageEdit = () => {
    setEditingMessage(true);
  };

  const handleMessageSave = () => {
    setEditingMessage(false);
    // In a real implementation, you might want to regenerate the card with the new message
  };

  const handleMessageCancel = () => {
    setEditingMessage(false);
    setCustomMessage(cardData.message);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Card Preview */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-text flex items-center gap-2">
            <Heart className="w-6 h-6 text-primary" />
            Your Birthday Card
          </h2>
          
          <div className="relative">
            <div 
              ref={cardRef}
              className="w-full aspect-[4/5] rounded-lg shadow-cardHover overflow-hidden relative"
              style={{ 
                background: cardData.theme.background,
                color: cardData.theme.textColor 
              }}
            >
              {/* Decorative Elements */}
              <div className="absolute inset-0 overflow-hidden">
                {cardData.decorativeElements.map((element, index) => (
                  <div
                    key={index}
                    className="absolute text-2xl opacity-20 animate-pulse"
                    style={{
                      left: `${(index * 23 + 10) % 80}%`,
                      top: `${(index * 17 + 15) % 70}%`,
                      animationDelay: `${index * 0.5}s`
                    }}
                  >
                    {element}
                  </div>
                ))}
              </div>

              {/* Card Content */}
              <div className="relative z-10 h-full flex flex-col justify-center items-center p-8 text-center">
                {/* Age Badge */}
                {cardData.age && (
                  <div 
                    className="absolute top-6 right-6 w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg"
                    style={{ 
                      backgroundColor: cardData.theme.accentColor,
                      color: cardData.theme.textColor 
                    }}
                  >
                    {cardData.age}
                  </div>
                )}

                {/* Main Title */}
                <div className="mb-8">
                  <h1 className="text-4xl md:text-5xl font-bold mb-2">
                    Happy Birthday
                  </h1>
                  <h2 className="text-2xl md:text-3xl font-semibold" style={{ color: cardData.theme.accentColor }}>
                    {cardData.recipientName}!
                  </h2>
                </div>

                {/* Message */}
                <div className="max-w-md mx-auto">
                  {editingMessage ? (
                    <div className="space-y-3">
                      <textarea
                        value={customMessage}
                        onChange={(e) => setCustomMessage(e.target.value)}
                        className="w-full p-3 rounded-lg text-gray-800 resize-none"
                        rows="4"
                      />
                      <div className="flex gap-2 justify-center">
                        <button
                          onClick={handleMessageSave}
                          className="px-4 py-2 bg-white text-gray-800 rounded-lg text-sm font-medium hover:bg-gray-100"
                        >
                          Save
                        </button>
                        <button
                          onClick={handleMessageCancel}
                          className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg text-sm font-medium hover:bg-gray-300"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-lg leading-relaxed italic">
                      "{customMessage}"
                    </p>
                  )}
                </div>

                {/* Custom Message */}
                {cardData.customMessage && (
                  <div className="mt-6 p-4 rounded-lg bg-black/10">
                    <p className="text-sm italic">
                      {cardData.customMessage}
                    </p>
                  </div>
                )}

                {/* Decorative Stars */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className="w-4 h-4 opacity-60" 
                      style={{ color: cardData.theme.accentColor }}
                      fill="currentColor"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Controls and Information */}
        <div className="space-y-6">
          {/* Card Information */}
          <div className="card p-6">
            <h3 className="text-xl font-semibold mb-4">Card Details</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-textMuted">Recipient:</span>
                <span className="font-medium">{cardData.recipientName}</span>
              </div>
              {cardData.age && (
                <div className="flex justify-between">
                  <span className="text-textMuted">Age:</span>
                  <span className="font-medium">{cardData.age} years old</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-textMuted">Relationship:</span>
                <span className="font-medium">{cardData.relationship}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-textMuted">Theme:</span>
                <span className="font-medium capitalize">{cardData.theme}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-textMuted">Interests:</span>
                <span className="font-medium">
                  {cardData.interests.length > 0 ? cardData.interests.join(', ') : 'None'}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <button
              onClick={handleMessageEdit}
              className="w-full btn-secondary flex items-center justify-center gap-2"
            >
              <Edit3 className="w-4 h-4" />
              Edit Message
            </button>

            <button
              onClick={handleDownload}
              disabled={isDownloading}
              className="w-full btn-primary flex items-center justify-center gap-2"
            >
              {isDownloading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Downloading...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  Download Card
                </>
              )}
            </button>

            <button
              onClick={handleShare}
              className="w-full btn-secondary flex items-center justify-center gap-2"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Link Copied!
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4" />
                  Share Card
                </>
              )}
            </button>

            <div className="flex gap-3">
              <button
                onClick={onRegenerate}
                className="flex-1 btn-secondary flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Regenerate
              </button>

              <button
                onClick={onBackToForm}
                className="flex-1 btn-secondary flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Edit Details
              </button>
            </div>
          </div>

          {/* Tips */}
          <div className="card p-6 bg-primary/5 border-primary/20">
            <h4 className="font-semibold text-primary mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Pro Tips
            </h4>
            <ul className="text-sm text-textMuted space-y-1">
              <li>• Download as PNG for best quality</li>
              <li>• Share the link to let others view the card</li>
              <li>• Try regenerating for different message variations</li>
              <li>• Edit the message to add your personal touch</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}