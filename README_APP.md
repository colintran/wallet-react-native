# Personal Wallet Manager

A cross-platform personal finance management application built with React Native and Expo.

## Features

- ✅ Transaction Management (Add, Edit, Delete)
- ✅ Income and Expense Tracking
- ✅ Category-based Organization
- ✅ Visual Analytics (Charts and Graphs)
- ✅ Monthly Spending Insights
- ✅ Cross-platform Support (iOS, Android, Web)
- ✅ Persistent Data Storage
- ✅ Responsive UI Design

## Tech Stack

- **Framework**: React Native with Expo SDK 50
- **Language**: TypeScript (strict mode)
- **Navigation**: React Navigation (Stack + Bottom Tabs)
- **Storage**: AsyncStorage (mobile) / localStorage (web)
- **State Management**: React Hooks + Context API
- **Testing**: Jest + React Native Testing Library

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Expo CLI (optional, included in dependencies)

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd wallet-react-native
```

2. Install dependencies
```bash
npm install
```

### Running the App

```bash
# Start development server
npm start

# Run on iOS simulator
npm run ios

# Run on Android emulator
npm run android

# Run on web browser
npm run web
```

### Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

### Linting and Formatting

```bash
# Run linter
npm run lint

# Format code
npm run format
```

## Project Structure

```
wallet-react-native/
├── src/
│   ├── components/
│   │   ├── common/          # Reusable UI components
│   │   │   └── Header/
│   │   └── features/        # Feature-specific components
│   │       ├── transactions/
│   │       └── analytics/
│   ├── screens/             # Screen components
│   ├── navigation/          # Navigation configuration
│   ├── hooks/               # Custom React hooks
│   ├── services/            # Business logic and API calls
│   ├── types/               # TypeScript type definitions
│   ├── theme/               # Theme configuration
│   └── constants/           # App-wide constants
├── __tests__/               # Test files
├── App.tsx                  # App entry point
└── package.json
```

## UI Features

### Header
- Sticky navigation with logo
- Active link highlighting
- Responsive design

### Transaction Form
- Type selector (Income/Expense)
- Visual category grid with icons
- Amount and description inputs
- Date picker
- Form validation

### Transaction List
- Colored category indicators
- Amount display with +/- prefix
- Edit and delete actions
- Empty state message

### Analytics Dashboard
- Summary cards (Income, Expenses, Balance)
- Monthly bar chart (Income vs Expenses)
- Category pie chart (Spending breakdown)
- Color-coded visualizations

## Contributing

Please follow the coding standards defined in `Agents.md`.

## License

MIT

---

Built with ❤️ using React Native and Expo
