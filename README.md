# 🎁 GiftChain - Base Mini App

**Never miss a birthday. Never stress about gifts. All automated, all crypto.**

GiftChain is a Base Mini App that reminds users of special occasions and enables automated crypto and physical gift-giving with personalized touches.

## ✨ Features

### 🗓️ Smart Occasion Calendar
- Auto-syncs birthdays and special dates from Farcaster profiles
- Visual timeline with customizable reminders (7, 3, 1 days before)
- Never miss important dates again

### 💰 Crypto Gift Autopilot
- Schedule recurring or one-time crypto transfers (ETH, USDC)
- Pre-fund a gift vault with auto-execution on scheduled dates
- Custom video messages and NFT greeting card minting
- Fully automated with memorable personalization

### 🤖 AI Gift Suggestion Engine
- Analyzes recipient's Farcaster activity and interests
- Suggests 3-5 gift ideas with multiple budget tiers ($10-$200+)
- Learns from user selections to improve recommendations

### 📦 Physical Gift Autopilot (Beta)
- Pre-approve gift categories and budget
- Auto-orders from partner e-commerce APIs
- 2 backup options if primary choice unavailable
- Automatic shipping address handling

### 💜 Farcaster Social Gifting Loop
- Recipients can publicly thank gifters via Frame actions
- Social gratitude feed with generosity badges
- 'Gift Back' button for instant reciprocal gifting
- Gamified gifting streaks and achievements

### 🏦 Gift Vault & Budget Tracker
- Smart contract vault with monthly auto-replenishment
- Dashboard with spending analytics and budget tracking
- Upcoming gift commitments visibility

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS
- **Blockchain**: Base Network, OnchainKit, Wagmi
- **Wallet**: Coinbase Wallet SDK
- **Social**: Farcaster Hub API integration
- **State Management**: React Hooks
- **Styling**: Custom design system with Tailwind

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Coinbase Wallet (for testing)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/vistara-apps/this-is-a-4422.git
   cd this-is-a-4422
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Update `.env` with your configuration:
   ```env
   VITE_ONCHAINKIT_API_KEY=your_onchainkit_api_key_here
   VITE_FARCASTER_HUB_URL=https://hub-api.farcaster.xyz:2281
   VITE_CHAIN_ID=8453
   VITE_APP_NAME=GiftChain
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

### Building for Production

```bash
npm run build
npm run preview
```

## 🎨 Design System

The app uses a custom design system with:

- **Colors**: Primary blue, accent green, semantic colors
- **Typography**: Clean, readable font hierarchy
- **Spacing**: Consistent 8px grid system
- **Components**: Reusable card, button, and form components
- **Animations**: Smooth transitions and micro-interactions

## 🔧 Core Components

### OnchainKit Integration
- `OnchainProviders.jsx` - Wallet and chain configuration
- `Header.jsx` - Wallet connection UI
- `GiftScheduler.jsx` - Transaction handling

### Farcaster Integration
- `farcasterService.js` - Hub API interactions
- `SocialGiftingFeed.jsx` - Social features
- Interest extraction and user analysis

### AI Features
- `AIGiftSuggestions.jsx` - ML-powered recommendations
- Interest-based gift matching
- Budget-aware suggestions

## 📱 App Structure

```
src/
├── components/           # React components
│   ├── AIGiftSuggestions.jsx
│   ├── CalendarView.jsx
│   ├── GiftScheduler.jsx
│   ├── Header.jsx
│   ├── Navigation.jsx
│   ├── OccasionCard.jsx
│   ├── Recipients.jsx
│   ├── SocialGiftingFeed.jsx
│   └── VaultDashboard.jsx
├── hooks/               # Custom React hooks
│   └── useGiftChain.js
├── providers/           # Context providers
│   └── OnchainProviders.jsx
├── services/            # External API services
│   └── farcasterService.js
├── App.jsx             # Main app component
├── main.jsx            # App entry point
└── index.css           # Global styles
```

## 🌐 Base Network Integration

- **Chain**: Base Mainnet (8453)
- **Wallet**: Coinbase Wallet integration
- **Tokens**: USDC, ETH support
- **Smart Contracts**: Gift vault management
- **Gas**: Optimized for Base's low fees

## 🔮 Farcaster Features

- **Profile Integration**: Auto-import user data
- **Interest Analysis**: Extract preferences from casts
- **Social Graph**: Find gift recipients from following
- **Frame Actions**: Public thank you and gift back
- **Warpcast Integration**: Deep links to social posts

## 💡 Business Model

- **Free Core App**: Basic calendar and manual gifting
- **Transaction Fees**: 2-5% on automated gifts
- **Premium Tier**: $2.99/mo for unlimited contacts & AI suggestions
- **Micro-transactions**: Pay per use, no subscription friction

## 🛣️ Roadmap

- [ ] **Phase 1**: Core MVP with crypto gifting ✅
- [ ] **Phase 2**: AI suggestions and Farcaster integration ✅
- [ ] **Phase 3**: Physical gift partnerships
- [ ] **Phase 4**: Advanced automation and Frame actions
- [ ] **Phase 5**: Multi-chain support and governance token

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Base** - For the amazing L2 infrastructure
- **OnchainKit** - For seamless wallet integration
- **Farcaster** - For the decentralized social protocol
- **Coinbase** - For the wallet SDK and developer tools

---

**Built with ❤️ for the Base ecosystem**

*GiftChain - Making generosity effortless in the onchain world*