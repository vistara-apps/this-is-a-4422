# Wallet Connection Setup Guide

This guide explains how to set up and use the wallet connection functionality in the GiftChain BASE app.

## Features Implemented

✅ **OnchainKit Integration**: Full integration with Coinbase's OnchainKit for BASE network support
✅ **Multiple Wallet Support**: Coinbase Wallet, MetaMask, and WalletConnect
✅ **BASE Network**: Configured for BASE mainnet (Chain ID: 8453)
✅ **Wallet UI Components**: Connect button, wallet dropdown, and user identity display
✅ **Balance Display**: Shows ETH balance for connected wallet
✅ **Transaction Support**: Ready for crypto transactions and gift transfers

## Setup Instructions

### 1. Environment Variables

Create a `.env` file in the root directory with the following variables:

```bash
# OnchainKit API Key (get from https://portal.cdp.coinbase.com/products/onchainkit)
VITE_ONCHAINKIT_API_KEY=your-onchainkit-api-key-here

# WalletConnect Project ID (get from https://cloud.walletconnect.com/)
VITE_WALLET_CONNECT_PROJECT_ID=your-wallet-connect-project-id-here
```

### 2. Get API Keys

#### OnchainKit API Key
1. Visit [Coinbase Developer Platform](https://portal.cdp.coinbase.com/products/onchainkit)
2. Create an account or sign in
3. Create a new project
4. Copy your API key

#### WalletConnect Project ID
1. Visit [WalletConnect Cloud](https://cloud.walletconnect.com/)
2. Create an account or sign in
3. Create a new project
4. Copy your Project ID

### 3. Install Dependencies

Dependencies are already installed, but if you need to reinstall:

```bash
npm install @coinbase/onchainkit viem wagmi @tanstack/react-query --legacy-peer-deps
```

### 4. Run the Application

```bash
npm run dev
```

## Architecture Overview

### Key Components

1. **OnchainProviders** (`src/providers/OnchainProviders.jsx`)
   - Wraps the app with necessary providers
   - Configures wagmi for BASE network
   - Sets up React Query for caching

2. **WalletConnect** (`src/components/WalletConnect.jsx`)
   - Main wallet connection component
   - Displays connect button and wallet dropdown
   - Shows user identity and balance

3. **useWallet Hook** (`src/hooks/useWallet.js`)
   - Custom hook for wallet state management
   - Provides connection utilities
   - Handles wallet events

4. **TransactionComponent** (`src/components/TransactionComponent.jsx`)
   - Ready-to-use component for blockchain transactions
   - Integrates with OnchainKit transaction flow
   - Handles transaction states

### Wallet Integration Points

- **Header**: Wallet connect button in the top navigation
- **Vault Dashboard**: Shows connected wallet status and balance
- **Transaction Ready**: Components ready for crypto gift transfers

## Usage

### Connecting a Wallet

1. Click the wallet connect button in the header
2. Choose from available wallet options:
   - Coinbase Wallet (recommended for BASE)
   - MetaMask
   - WalletConnect (for mobile wallets)

### Wallet Features

- **Identity Display**: Shows wallet address and ENS/Basename if available
- **Balance Display**: Shows ETH balance on BASE network
- **Transaction Support**: Ready for sending crypto gifts
- **Network Switching**: Automatically prompts to switch to BASE if needed

### Vault Dashboard Integration

- Shows connection status
- Displays wallet balance
- Prompts to connect if not connected
- Ready for funding vault with crypto

## Technical Details

### Network Configuration

- **Chain**: BASE Mainnet (8453)
- **RPC**: Uses default BASE RPC endpoints
- **Currency**: ETH (native BASE token)

### Supported Wallets

1. **Coinbase Wallet**: Native support with optimal UX
2. **MetaMask**: Popular browser extension wallet
3. **WalletConnect**: Mobile wallet support via QR code

### Security Features

- **Secure Connections**: All wallet connections use secure protocols
- **User Consent**: All transactions require explicit user approval
- **Network Validation**: Ensures users are on correct network

## Next Steps

The wallet connection is now fully integrated and ready for:

1. **Crypto Gift Transfers**: Send USDC/ETH gifts to recipients
2. **Vault Funding**: Add crypto funds to the gift vault
3. **Transaction History**: Track on-chain gift transactions
4. **Smart Contract Integration**: Deploy gift scheduling contracts

## Troubleshooting

### Common Issues

1. **Build Errors**: Make sure to use `--legacy-peer-deps` flag
2. **Wallet Not Connecting**: Check if wallet extension is installed
3. **Wrong Network**: App will prompt to switch to BASE network
4. **API Key Issues**: Verify environment variables are set correctly

### Development Notes

- OnchainKit styles are handled through custom CSS to avoid conflicts
- Components are designed to work with existing app styling
- All wallet state is managed through React hooks and context

## Support

For issues related to:
- **OnchainKit**: Check [OnchainKit Documentation](https://onchainkit.xyz)
- **BASE Network**: Visit [BASE Documentation](https://docs.base.org)
- **Wallet Issues**: Refer to individual wallet documentation