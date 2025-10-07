# GiftChain - AI Digital Birthday Card Generator

GiftChain is a comprehensive gift scheduling platform with AI-powered digital birthday card generation.

## Features

### 🎂 AI Digital Birthday Card Generator
- **AI-Generated Templates**: Choose from beautiful, occasion-specific card templates
- **Personalized Messages**: AI generates custom messages based on recipient preferences and interests
- **Advanced Editor**: Full canvas-based editor with text, shapes, and color customization
- **Export & Share**: Download cards as PNG or share directly via social media
- **Card Gallery**: Save and manage all your created cards

### 💰 Crypto Gift Scheduling
- Schedule crypto gifts (USDC, ETH) for special occasions
- Automated execution on specified dates
- Video messages and NFT greeting cards

### 🎁 Physical Gift Management
- AI-curated physical gift suggestions
- Budget-based gift selection
- Category-specific recommendations

### 📅 Occasion Management
- Birthday and anniversary reminders
- Recurring occasion tracking
- Multi-day reminder notifications

## AI Card Generator Workflow

1. **Template Selection**: Choose from occasion-specific templates (Birthday, Anniversary, etc.)
2. **AI Message Generation**: Generate personalized messages based on recipient data
3. **Customization**: Use the advanced editor to modify colors, fonts, and layout
4. **Preview & Export**: Preview your card and export as PNG or share directly

## Technical Implementation

### Dependencies Added
- `fabric`: Canvas manipulation and advanced editing
- `html2canvas`: Card export functionality
- `openai`: AI message generation (ready for API integration)

### Key Components
- `AICardGenerator`: Main card creation interface
- `CardTemplates`: Template selection and management
- `CardEditor`: Advanced canvas-based editor
- `AIMessageGenerator`: AI-powered message creation
- `CardGallery`: Card management and viewing

### Architecture
- **Component-based**: Modular React components for each feature
- **Hook-based State**: Custom hooks for card management (`useCards`)
- **Local Storage**: Persistent card storage
- **Canvas Integration**: Fabric.js for advanced editing capabilities

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Usage

### Creating an AI Birthday Card

1. Navigate to Recipients tab
2. Click "Schedule Gift" for any recipient
3. Select the "AI Card" tab
4. Click "Create AI Birthday Card"
5. Choose a template
6. Generate or write a custom message
7. Customize colors and design
8. Preview and save your card

### Managing Cards

- View all saved cards in the Recipients section
- Click "View Cards" to open the card gallery
- Edit, delete, or export cards from the gallery
- Share cards directly via the share button

## AI Integration

The system is ready for full AI integration:
- OpenAI API integration for message generation
- Template customization based on AI analysis
- Recipient preference learning
- Dynamic template suggestions

## Future Enhancements

- Real-time collaboration on card design
- Video message integration
- Animated card templates
- Social media direct posting
- Advanced AI personalization

## Project Structure

```
src/
├── components/
│   ├── AICardGenerator.jsx     # Main card generator
│   ├── CardTemplates.jsx       # Template selection
│   ├── CardEditor.jsx          # Advanced editor
│   ├── AIMessageGenerator.jsx  # AI message creation
│   ├── CardGallery.jsx         # Card management
│   └── ...
├── hooks/
│   ├── useCards.js             # Card state management
│   └── useGiftChain.js         # Main app state
└── ...
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Implement your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details.