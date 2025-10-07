import React, { useState } from 'react';
import { Plus, Users, Calendar, Gift, Sparkles } from 'lucide-react';
import RecipientCard from './RecipientCard';
import AddRecipientModal from './AddRecipientModal';
import CardGallery from './CardGallery';

export default function Recipients({ 
  recipients, 
  occasions, 
  savedCards = [], 
  onAddRecipient, 
  onAddOccasion, 
  onScheduleGift,
  onSaveCard,
  onUpdateCard,
  onDeleteCard,
  getCardsByRecipient
}) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showCardGallery, setShowCardGallery] = useState(false);

  const getRecipientOccasions = (recipientId) => {
    return occasions.filter(o => o.recipientId === recipientId);
  };

  return (
    <div className="py-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-text">Recipients</h2>
          <p className="text-textMuted">Manage your gift recipients</p>
        </div>
        <div className="flex space-x-3">
          {savedCards.length > 0 && (
            <button
              onClick={() => setShowCardGallery(true)}
              className="btn-secondary flex items-center"
            >
              <Sparkles className="w-4 h-4 mr-1" />
              View Cards ({savedCards.length})
            </button>
          )}
          <button
            onClick={() => setShowAddModal(true)}
            className="btn-primary"
          >
            <Plus className="w-4 h-4 mr-1" />
            Add Recipient
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-textMuted text-sm">Total Recipients</p>
              <p className="text-2xl font-bold text-text">{recipients.length}</p>
            </div>
            <Users className="w-6 h-6 text-primary" />
          </div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-textMuted text-sm">Occasions</p>
              <p className="text-2xl font-bold text-text">{occasions.length}</p>
            </div>
            <Calendar className="w-6 h-6 text-accent" />
          </div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-textMuted text-sm">Saved Cards</p>
              <p className="text-2xl font-bold text-text">{savedCards.length}</p>
            </div>
            <Sparkles className="w-6 h-6 text-warning" />
          </div>
        </div>
      </div>

      {/* Recipients List */}
      <div className="space-y-4">
        {recipients.length > 0 ? (
          recipients.map(recipient => (
            <RecipientCard
              key={recipient.id}
              recipient={recipient}
              occasions={getRecipientOccasions(recipient.id)}
              onAddOccasion={onAddOccasion}
              onScheduleGift={onScheduleGift}
            />
          ))
        ) : (
          <div className="text-center py-12">
            <Users className="w-16 h-16 text-textMuted mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-text mb-2">No recipients yet</h3>
            <p className="text-textMuted mb-4">Add your first recipient to get started</p>
            <button
              onClick={() => setShowAddModal(true)}
              className="btn-primary"
            >
              <Plus className="w-4 h-4 mr-1" />
              Add Recipient
            </button>
          </div>
        )}
      </div>

      {/* Add Recipient Modal */}
      {showAddModal && (
        <AddRecipientModal
          onAdd={onAddRecipient}
          onClose={() => setShowAddModal(false)}
        />
      )}

      {/* Card Gallery Modal */}
      {showCardGallery && (
        <CardGallery
          cards={savedCards}
          onEdit={(card) => {
            // Handle card editing - could open the card generator in edit mode
            console.log('Edit card:', card);
          }}
          onDelete={onDeleteCard}
          onClose={() => setShowCardGallery(false)}
        />
      )}
    </div>
  );
}