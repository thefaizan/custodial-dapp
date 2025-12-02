# Cryptowisselen - Non-Custodial Crypto DEX

A non-custodial decentralized cryptocurrency exchange application for secure, gas-optimized crypto swaps.

## Project Overview

Cryptowisselen is a decentralized application (dApp) that enables users to swap cryptocurrencies across multiple blockchain networks. The platform is designed to be non-custodial, meaning users maintain full control of their funds throughout the trading process.

### Key Features

- **Token Swap** - Swap tokens with real-time price quotes
- **Limit Orders** - Set limit orders for automated trading
- **OTC Trading** - Over-the-counter trading support
- **Multi-Chain Support** - Ethereum, Polygon, BNB Chain, Arbitrum, Optimism, Base
- **Wallet Integration** - MetaMask and WalletConnect support
- **Buy Crypto** - Fiat on-ramp integration (Transak)

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 16** | React framework with App Router |
| **TypeScript** | Type-safe development |
| **TailwindCSS** | Utility-first CSS styling |
| **React Context** | State management |
| **lucide-react** | Icon library |

### Why This Stack?

- **Next.js** - Chosen for its excellent performance, SEO capabilities, and seamless integration with Web3 libraries for future blockchain connectivity
- **TypeScript** - Ensures type safety which is critical for handling cryptocurrency transactions and wallet interactions
- **TailwindCSS** - Enables rapid UI development with consistent styling that matches the Figma designs pixel-perfectly

## Current Progress

### Phase 1: UI/UX Implementation (Completed)

- [x] Pixel-perfect implementation of Figma designs
- [x] Responsive design for mobile and desktop
- [x] Header with navigation and wallet connection button
- [x] SwapCard component with Swap, Limit Order, and OTC tabs
- [x] Footer with social links and branding
- [x] Connect Wallet modal (MetaMask, WalletConnect)
- [x] Token selection modal with search
- [x] Buy Crypto modal

### Pages Implemented

| Page | Route | Description |
|------|-------|-------------|
| Swap | `/` | Main swap interface |
| Pro | `/pro` | Advanced trading with price chart |
| Buy Crypto | `/buy-crypto` | Fiat on-ramp interface |
| About | `/about` | About the platform |
| Contact | `/contact` | Contact form |
| Earn | `/earn` | Earning opportunities |
| Activity | `/activity` | Transaction history |
| Help | `/help` | Help center |

### Upcoming Phases

- **Phase 2**: Web3 Integration (wallet connection, blockchain interactions)
- **Phase 3**: 1inch API Integration (swap quotes, transaction execution)
- **Phase 4**: Transak Integration (fiat on-ramp)

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/thefaizan/custodial-dapp.git
cd custodial-dapp
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Main swap page
│   ├── pro/               # Pro trading page
│   ├── buy-crypto/        # Buy crypto page
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   └── ...
├── components/
│   ├── Header.tsx         # Navigation header
│   ├── Footer.tsx         # Site footer
│   ├── swap/
│   │   ├── SwapCard.tsx   # Main swap interface
│   │   ├── PriceChart.tsx # Price chart component
│   │   └── WalletPanel.tsx# Wallet balance panel
│   └── modals/
│       ├── ConnectWalletModal.tsx
│       ├── TokenSelectModal.tsx
│       └── BuyCryptoModal.tsx
├── context/
│   └── AppContext.tsx     # Global state management
├── constants/
│   └── tokens.ts          # Token list and chain data
└── types/
    └── index.ts           # TypeScript interfaces
```

## Brand Identity

- **Primary Blue**: #0052FF
- **Dark Grey**: #F7F7F7
- **Black**: #111111
- **Grey**: #EFEDED
- **Font**: Inter (Google Fonts)

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## License

This project is proprietary and confidential.
