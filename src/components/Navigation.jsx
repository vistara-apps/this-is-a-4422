import React from 'react';

export default function Navigation({ items, activeTab, onTabChange }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-border">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-around py-2">
          {items.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => onTabChange(id)}
              className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors min-w-[60px] ${
                activeTab === id 
                  ? 'text-primary bg-primary/10' 
                  : 'text-textMuted hover:text-text hover:bg-surface'
              }`}
            >
              <Icon className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}