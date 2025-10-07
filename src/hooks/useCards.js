import { useState, useEffect } from 'react';

const STORAGE_KEY = 'giftchain_saved_cards';

export function useCards() {
  const [savedCards, setSavedCards] = useState([]);

  // Load cards from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setSavedCards(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading saved cards:', error);
    }
  }, []);

  // Save cards to localStorage whenever cards change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedCards));
    } catch (error) {
      console.error('Error saving cards:', error);
    }
  }, [savedCards]);

  const saveCard = (cardData) => {
    const newCard = {
      id: `card-${Date.now()}`,
      ...cardData,
      createdAt: new Date().toISOString()
    };
    
    setSavedCards(prev => [...prev, newCard]);
    return newCard;
  };

  const updateCard = (cardId, updatedData) => {
    setSavedCards(prev => 
      prev.map(card => 
        card.id === cardId 
          ? { ...card, ...updatedData, updatedAt: new Date().toISOString() }
          : card
      )
    );
  };

  const deleteCard = (cardId) => {
    setSavedCards(prev => prev.filter(card => card.id !== cardId));
  };

  const getCardsByRecipient = (recipientId) => {
    return savedCards.filter(card => card.recipientId === recipientId);
  };

  const getCardsByOccasion = (occasionId) => {
    return savedCards.filter(card => card.occasionId === occasionId);
  };

  return {
    savedCards,
    saveCard,
    updateCard,
    deleteCard,
    getCardsByRecipient,
    getCardsByOccasion
  };
}