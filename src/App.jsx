import React, { useState } from 'react';
import { Calendar, Gift, Wallet, Users, Settings, Plus } from 'lucide-react';
import CalendarView from './components/CalendarView';
import VaultDashboard from './components/VaultDashboard';
import Recipients from './components/Recipients';
import GiftScheduler from './components/GiftScheduler';
import Header from './components/Header';
import Navigation from './components/Navigation';
import { useGiftChain } from './hooks/useGiftChain';
import { useCards } from './hooks/useCards';

function App() {
  const [activeTab, setActiveTab] = useState('calendar');
  const [showGiftScheduler, setShowGiftScheduler] = useState(false);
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

  const {
    savedCards,
    saveCard,
    updateCard,
    deleteCard,
    getCardsByRecipient
  } = useCards();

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

  const navItems = [
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'vault', label: 'Vault', icon: Wallet },
    { id: 'recipients', label: 'Recipients', icon: Users }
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
              savedCards={savedCards}
              onAddRecipient={addRecipient}
              onAddOccasion={addOccasion}
              onScheduleGift={handleScheduleGift}
              onSaveCard={saveCard}
              onUpdateCard={updateCard}
              onDeleteCard={deleteCard}
              getCardsByRecipient={getCardsByRecipient}
            />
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
          onSaveCard={saveCard}
          onClose={() => {
            setShowGiftScheduler(false);
            setSelectedOccasion(null);
          }}
        />
      )}
    </div>
  );
}

export default App;