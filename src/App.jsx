import React, { useState } from 'react';
import { Calendar, Gift, Wallet, Users, Settings, Plus, Sparkles } from 'lucide-react';
import CalendarView from './components/CalendarView';
import VaultDashboard from './components/VaultDashboard';
import Recipients from './components/Recipients';
import GiftScheduler from './components/GiftScheduler';
import BirthdayCardCreator from './components/BirthdayCardCreator';
import Header from './components/Header';
import Navigation from './components/Navigation';
import { useGiftChain } from './hooks/useGiftChain';

function App() {
  const [activeTab, setActiveTab] = useState('calendar');
  const [showGiftScheduler, setShowGiftScheduler] = useState(false);
  const [selectedOccasion, setSelectedOccasion] = useState(null);
  const [showCardCreator, setShowCardCreator] = useState(false);
  const [selectedRecipient, setSelectedRecipient] = useState(null);
  
  const {
    occasions,
    recipients,
    vaultBalance,
    scheduledGifts,
    addRecipient,
    addOccasion,
    scheduleGift,
    addFundsToVault
  } = useGiftChain();

  const handleScheduleGift = (occasionId) => {
    const occasion = occasions.find(o => o.id === occasionId);
    setSelectedOccasion(occasion);
    setShowGiftScheduler(true);
  };

  const handleGiftScheduled = (giftData) => {
    scheduleGift({
      ...giftData,
      occasionId: selectedOccasion.id,
      userId: 'user1' // Mock user ID
    });
    setShowGiftScheduler(false);
    setSelectedOccasion(null);
  };

  const handleCreateCard = (recipient = null) => {
    setSelectedRecipient(recipient);
    setShowCardCreator(true);
  };

  const navItems = [
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'vault', label: 'Vault', icon: Wallet },
    { id: 'recipients', label: 'Recipients', icon: Users },
    { id: 'cards', label: 'Cards', icon: Sparkles }
  ];

  return (
    <div className="min-h-screen bg-surface">
      <Header />
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
        <div className="animate-fadeIn">
          {activeTab === 'calendar' && (
            <CalendarView 
              occasions={occasions}
              scheduledGifts={scheduledGifts}
              onScheduleGift={handleScheduleGift}
            />
          )}
          
          {activeTab === 'vault' && (
            <VaultDashboard 
              balance={vaultBalance}
              scheduledGifts={scheduledGifts}
              onAddFunds={addFundsToVault}
            />
          )}
          
          {activeTab === 'recipients' && (
            <Recipients 
              recipients={recipients}
              occasions={occasions}
              onAddRecipient={addRecipient}
              onAddOccasion={addOccasion}
              onScheduleGift={handleScheduleGift}
              onCreateCard={handleCreateCard}
            />
          )}
          
          {activeTab === 'cards' && (
            <div className="py-8">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full mb-4">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-text mb-2">AI Birthday Cards</h1>
                <p className="text-textMuted max-w-md mx-auto">
                  Create personalized birthday cards with AI. Choose a recipient or start from scratch.
                </p>
              </div>
              
              <div className="max-w-2xl mx-auto space-y-6">
                <button
                  onClick={() => handleCreateCard()}
                  className="w-full p-6 bg-gradient-to-r from-primary to-secondary text-white rounded-xl hover:opacity-90 transition-opacity"
                >
                  <div className="flex items-center justify-center space-x-3">
                    <Sparkles className="w-6 h-6" />
                    <span className="text-lg font-semibold">Create New Birthday Card</span>
                  </div>
                  <p className="text-white/80 text-sm mt-2">
                    Start from scratch and let AI create a personalized card
                  </p>
                </button>
                
                {recipients.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold text-text mb-4">Or create for someone you know:</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {recipients.map((recipient) => (
                        <button
                          key={recipient.id}
                          onClick={() => handleCreateCard(recipient)}
                          className="p-4 bg-white border border-border rounded-lg hover:border-primary hover:shadow-md transition-all text-left"
                        >
                          <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full flex items-center justify-center">
                              <span className="text-lg font-semibold text-primary">
                                {recipient.name.charAt(0)}
                              </span>
                            </div>
                            <div>
                              <h4 className="font-medium text-text">{recipient.name}</h4>
                              <p className="text-sm text-textMuted">
                                {recipient.relationship || 'Create personalized card'}
                              </p>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      <Navigation 
        items={navItems}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {showGiftScheduler && (
        <GiftScheduler
          occasion={selectedOccasion}
          recipient={recipients.find(r => r.id === selectedOccasion?.recipientId)}
          onSchedule={handleGiftScheduled}
          onClose={() => {
            setShowGiftScheduler(false);
            setSelectedOccasion(null);
          }}
        />
      )}

      {showCardCreator && (
        <BirthdayCardCreator
          recipient={selectedRecipient}
          onClose={() => {
            setShowCardCreator(false);
            setSelectedRecipient(null);
          }}
        />
      )}
    </div>
  );
}

export default App;