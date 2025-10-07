import React, { useState } from 'react';
import { Calendar, Gift, Wallet, Users, Settings, Plus, Sparkles } from 'lucide-react';
import CalendarView from './components/CalendarView';
import VaultDashboard from './components/VaultDashboard';
import Recipients from './components/Recipients';
import GiftScheduler from './components/GiftScheduler';
import BirthdayCardGenerator from './components/BirthdayCardGenerator';
import SavedCards from './components/SavedCards';
import Header from './components/Header';
import Navigation from './components/Navigation';
import { useGiftChain } from './hooks/useGiftChain';

function App() {
  const [activeTab, setActiveTab] = useState('calendar');
  const [showGiftScheduler, setShowGiftScheduler] = useState(false);
  const [showCardGenerator, setShowCardGenerator] = useState(false);
  const [selectedOccasion, setSelectedOccasion] = useState(null);
  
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
    const scheduledGift = scheduleGift({
      ...giftData,
      occasionId: selectedOccasion.id,
      userId: 'user1' // Mock user ID
    });

    // If AI card is enabled, show card generator
    if (giftData.aiCard) {
      setShowGiftScheduler(false);
      setShowCardGenerator(true);
    } else {
      setShowGiftScheduler(false);
      setSelectedOccasion(null);
    }
  };

  const handleCreateCard = (occasionId) => {
    const occasion = occasions.find(o => o.id === occasionId);
    setSelectedOccasion(occasion);
    setShowCardGenerator(true);
  };

  const handleCardCreated = (cardData) => {
    // Save card data (could be integrated with the gift data)
    console.log('Card created:', cardData);
    setShowCardGenerator(false);
    setSelectedOccasion(null);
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
              onCreateCard={handleCreateCard}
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
            />
          )}

          {activeTab === 'cards' && (
            <SavedCards />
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

      {showCardGenerator && selectedOccasion && (
        <BirthdayCardGenerator
          occasion={selectedOccasion}
          recipient={recipients.find(r => r.id === selectedOccasion?.recipientId)}
          onCardCreated={handleCardCreated}
          onClose={() => {
            setShowCardGenerator(false);
            setSelectedOccasion(null);
          }}
        />
      )}
    </div>
  );
}

export default App;