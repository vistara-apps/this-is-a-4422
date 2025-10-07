// Utility functions for exporting and sharing birthday cards

export const exportCardAsImage = async (cardElement, filename = 'birthday-card') => {
  try {
    // Dynamic import to avoid bundling html2canvas if not needed
    const html2canvas = (await import('html2canvas')).default;
    
    const canvas = await html2canvas(cardElement, {
      backgroundColor: null,
      scale: 2, // Higher quality
      useCORS: true,
      allowTaint: true
    });

    // Convert to blob
    return new Promise((resolve) => {
      canvas.toBlob((blob) => {
        resolve(blob);
      }, 'image/png', 0.9);
    });
  } catch (error) {
    console.error('Error exporting card as image:', error);
    throw new Error('Failed to export card as image');
  }
};

export const downloadCard = async (cardElement, filename = 'birthday-card') => {
  try {
    const blob = await exportCardAsImage(cardElement, filename);
    
    // Create download link
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${filename}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    return true;
  } catch (error) {
    console.error('Error downloading card:', error);
    throw error;
  }
};

export const shareCard = async (cardElement, cardData) => {
  try {
    if (navigator.share && navigator.canShare) {
      const blob = await exportCardAsImage(cardElement);
      const file = new File([blob], 'birthday-card.png', { type: 'image/png' });
      
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `Birthday Card for ${cardData.recipientName}`,
          text: 'Check out this personalized birthday card!',
          files: [file]
        });
        return { success: true, method: 'native' };
      }
    }

    // Fallback: copy image to clipboard
    if (navigator.clipboard && window.ClipboardItem) {
      const blob = await exportCardAsImage(cardElement);
      const item = new ClipboardItem({ 'image/png': blob });
      await navigator.clipboard.write([item]);
      return { success: true, method: 'clipboard' };
    }

    // Final fallback: download
    await downloadCard(cardElement);
    return { success: true, method: 'download' };
    
  } catch (error) {
    console.error('Error sharing card:', error);
    throw error;
  }
};

export const generateCardPDF = async (cardElement, cardData) => {
  try {
    // This would require a PDF library like jsPDF
    // For now, we'll just download as image
    return await downloadCard(cardElement, `${cardData.recipientName}-birthday-card`);
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw error;
  }
};

export const saveCardToStorage = (cardData) => {
  try {
    const savedCards = JSON.parse(localStorage.getItem('birthdayCards') || '[]');
    const cardWithId = {
      ...cardData,
      id: `card_${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    
    savedCards.push(cardWithId);
    localStorage.setItem('birthdayCards', JSON.stringify(savedCards));
    
    return cardWithId;
  } catch (error) {
    console.error('Error saving card to storage:', error);
    throw error;
  }
};

export const getSavedCards = () => {
  try {
    return JSON.parse(localStorage.getItem('birthdayCards') || '[]');
  } catch (error) {
    console.error('Error getting saved cards:', error);
    return [];
  }
};

export const deleteSavedCard = (cardId) => {
  try {
    const savedCards = JSON.parse(localStorage.getItem('birthdayCards') || '[]');
    const filteredCards = savedCards.filter(card => card.id !== cardId);
    localStorage.setItem('birthdayCards', JSON.stringify(filteredCards));
    return true;
  } catch (error) {
    console.error('Error deleting saved card:', error);
    return false;
  }
};