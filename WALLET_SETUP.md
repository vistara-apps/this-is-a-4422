# GiftChain Wallet Integration

This document explains the wallet connection functionality integrated into the GiftChain BASE app using Coinbase's OnchainKit.

## Features

### Multi-Wallet Support
- **Coinbase Wallet**: Smart wallet integration with seamless onboarding
- **MetaMask**: Popular browser extension wallet
- **WalletConnect**: Support for mobile and hardware wallets

### Base Network Integration
- Configured for Base mainnet and Base Sepolia testnet
- Automatic network detection and switching prompts
- Native ETH balance display and management

### OnchainKit Components
- **Identity Components**: Avatar, Name, Address display with ENS/Basename resolution
- **Wallet Components**: ConnectWallet button and dropdown with account management
- **Transaction Components**: Ready for implementing on-chain gift transactions

## Setup Instructions

### 1. Environment Variables
Copy `.env.example` to `.env` and configure:

```bash
# OnchainKit API Key (get from Coinbase Developer Platform)
VITE_ONCHAINKIT_API_KEY=your_onchainkit_api_key_here

# WalletConnect Project ID (get from WalletConnect Cloud)
VITE_WALLET_CONNECT_PROJECT_ID=your_walletconnect_project_id_here

# Base Network Configuration (pre-configured)
VITE_CHAIN_ID=8453
VITE_CHAIN_NAME=base
```

### 2. API Keys Required

#### OnchainKit API Key
1. Visit [Coinbase Developer Platform](https://portal.cdp.coinbase.com/)
2. Create a new project
3. Generate an API key for OnchainKit
4. Add to `VITE_ONCHAINKIT_API_KEY`

#### WalletConnect Project ID
1. Visit [WalletConnect Cloud](https://cloud.walletconnect.com/)
2. Create a new project
3. Copy the Project ID
4. Add to `VITE_WALLET_CONNECT_PROJECT_ID`

## Architecture

### Provider Hierarchy
```
WagmiProvider (Wallet connection management)
├── QueryClientProvider (React Query for data fetching)
    └── OnchainKitProvider (OnchainKit components and utilities)
        └── App (Main application)
```

### Key Components

#### WalletConnection.jsx
- Main wallet connection component in header
- Displays user avatar, name, and address when connected
- Dropdown with account details and disconnect option

#### useWallet.js
- Custom hook for wallet state management
- Provides connection status, balance, and network information
- Integrates with existing GiftChain functionality

#### TransactionComponent.jsx
- Wrapper for OnchainKit transaction components
- Handles transaction states and user feedback
- Ready for implementing gift sending functionality

### Integration Points

#### VaultDashboard
- Shows wallet connection status
- Displays both vault balance and wallet balance
- Prompts for wallet connection when needed
- Network validation for Base compatibility

#### Future Enhancements
- On-chain gift transactions using USDC
- Smart contract integration for automated gift delivery
- Transaction history from blockchain
- Gas sponsorship for seamless UX

## Usage Examples

### Basic Wallet Connection
```jsx
import { WalletConnectionButton } from './components/WalletConnection'

function MyComponent() {
  return <WalletConnectionButton />
}
```

### Wallet State Management
```jsx
import { useWallet } from './hooks/useWallet'

function MyComponent() {
  const { isConnected, address, balance } = useWallet()
  
  if (!isConnected) {
    return <div>Please connect your wallet</div>
  }
  
  return <div>Connected: {address}</div>
}
```

### Transaction Handling
```jsx
import TransactionComponent from './components/TransactionComponent'

function SendGift() {
  const calls = [
    // Transaction calls will be defined here
  ]
  
  return (
    <TransactionComponent
      calls={calls}
      onSuccess={(response) => console.log('Gift sent!', response)}
      onError={(error) => console.error('Transaction failed:', error)}
    >
      Send Gift
    </TransactionComponent>
  )
}
```

## Security Considerations

- All wallet interactions are handled client-side
- No private keys are stored or transmitted
- OnchainKit provides built-in security best practices
- Network validation prevents wrong-chain transactions

## Testing

1. Connect with different wallet types (Coinbase, MetaMask, WalletConnect)
2. Verify network switching works correctly
3. Test wallet disconnection and reconnection
4. Validate balance display accuracy
5. Ensure proper error handling for unsupported networks

## Next Steps

1. Implement USDC token integration for gift transactions
2. Add smart contract for automated gift delivery
3. Integrate with existing gift scheduling system
4. Add transaction history and status tracking
5. Implement gas sponsorship for better UX