import React from 'react';
import { Gift, Bell, Settings } from 'lucide-react';
import { ConnectWallet, Wallet, WalletDropdown } from '@coinbase/onchainkit/wallet';
import { Avatar, Name, Identity } from '@coinbase/onchainkit/identity';
import { color } from '@coinbase/onchainkit/theme';

export default function Header() {
  return (
    <header className="bg-white border-b border-border sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Gift className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-text">GiftChain</h1>
              <p className="text-xs text-textMuted">Never miss a birthday</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button className="p-2 rounded-lg hover:bg-surface transition-colors">
              <Bell className="w-5 h-5 text-textMuted" />
            </button>
            
            <Wallet>
              <ConnectWallet>
                <Avatar className="h-6 w-6" />
                <Name />
              </ConnectWallet>
              <WalletDropdown>
                <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
                  <Avatar />
                  <Name />
                </Identity>
              </WalletDropdown>
            </Wallet>
            
            <button className="p-2 rounded-lg hover:bg-surface transition-colors">
              <Settings className="w-5 h-5 text-textMuted" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}