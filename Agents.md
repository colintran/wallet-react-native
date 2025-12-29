# Coding standard for the repository

## Overview
You are the Expert Developer in mobile app, let's follow the best practices, conventions, and guidelines for developing and maintaining this React Native (Expo) repository with universal platform support (iOS, Android, Web).

## Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript (strict mode)
- **Navigation**: React Navigation (Stack, Tab, Drawer)
- **State Management**: React Context API + Custom Hooks
- **Storage**: AsyncStorage (mobile) / localStorage (web) with platform abstraction
- **Styling**: StyleSheet API with responsive utilities
- **Charts**: react-native-chart-kit or victory-native
- **Testing**: Jest + React Native Testing Library
- **Build & Deploy**: Expo Application Services (EAS)

## Coding Standards

### 1. Component Design
- **Functional Components**: Use functional components with hooks instead of class components
- **Single Responsibility**: Each component should have one clear purpose
- **Composition over Inheritance**: Prefer component composition
- **Props Interface**: Always define TypeScript interfaces for props
- **Default Props**: Use ES6 default parameters for optional props
- **Platform Awareness**: Use Platform API for platform-specific code when necessary

```typescript
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  label, 
  onPress, 
  variant = 'primary',
  disabled = false,
  fullWidth = false
}) => {
  return (
    <TouchableOpacity 
      style={[
        styles.button, 
        styles[variant],
        fullWidth && styles.fullWidth,
        disabled && styles.disabled
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
    >
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      web: { cursor: 'pointer', userSelect: 'none' },
      default: {}
    })
  },
  primary: {
    backgroundColor: '#3b82f6',
  },
  secondary: {
    backgroundColor: '#6b7280',
  },
  fullWidth: {
    width: '100%',
  },
  disabled: {
    opacity: 0.5,
  },
  label: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  }
});
```

### 2. State Management
- **Local State**: Use `useState` for component-level state
- **Complex State**: Use `useReducer` for complex state logic
- **Global State**: Use React Context API or state management libraries (Redux, Zustand)
- **Async State**: Handle async operations properly with loading/error states
- **Immutability**: Never mutate state directly; always create new references
- **Platform Storage**: Use AsyncStorage (mobile) or localStorage (web) with abstraction layer

### 3. Styling with StyleSheet
- **StyleSheet API**: Always use `StyleSheet.create()` for styles
- **No Inline Styles**: Avoid inline styles except for dynamic values
- **Responsive Design**: Use `Dimensions`, `useWindowDimensions`, or responsive utilities
- **Platform-Specific Styles**: Use `Platform.select()` for platform differences
- **Theme Support**: Centralize colors, spacing, typography in theme files
- **Flexbox Layout**: Master Flexbox (default layout in React Native)

```typescript
import { StyleSheet, Dimensions, Platform } from 'react-native';

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#ffffff',
  },
  responsive: {
    width: width > 768 ? '50%' : '100%',
  },
  platformSpecific: {
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
      web: {
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      }
    })
  }
});
```

### 3. Custom Hooks
- Prefix custom hooks with `use` (e.g., `useAuth`, `useBudget`)
- Extract reusable logic into custom hooks
- Keep hooks focused and single-purpose
- Document hook parameters and return values
- Handle async operations and cleanup properly

```typescript
// Example: useBudget hook
const useBudget = (userId: string) => {
  const [budget, setBudget] = useState<Budget | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let isMounted = true;
    
    const fetchBudget = async () => {
      try {
        const data = await storage.getBudget(userId);
        if (isMounted) {
          setBudget(data);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setError(err as Error);
          setLoading(false);
        }
      }
    };
    
    fetchBudget();
    
    return () => {
      isMounted = false;
    };
  }, [userId]);

  const updateBudget = async (newBudget: Budget) => {
    await storage.saveBudget(userId, newBudget);
    setBudget(newBudget);
  };

  return { budget, loading, error, updateBudget };
};
```

### 4. Performance Optimization
- **Memoization**: Use `React.memo` for expensive components
- **Callbacks**: Use `useCallback` for callback functions passed as props
- **Computed Values**: Use `useMemo` for expensive computations
- **Lazy Loading**: Implement code splitting with `React.lazy` and `Suspense`
- **Virtualization**: Use virtual lists for large datasets (react-window, react-virtualized)

### 5. TypeScript Guidelines
- Enable strict mode in `tsconfig.json`
- Define explicit types; avoid `any` type
- Use interfaces for object shapes
- Use type aliases for unions and complex types
- Leverage TypeScript utility types (Partial, Pick, Omit, etc.)

### 6. Testing Strategy
- **Unit Tests**: Test individual components and functions using Jest
- **Integration Tests**: Test component interactions (React Native Testing Library)
- **E2E Tests**: Test complete user flows (Detox for native apps)
- **Coverage Goal**: Maintain >80% code coverage
- **Test Naming**: Use descriptive test names following "should..." pattern
- **Platform Testing**: Test on iOS, Android, and Web when applicable

```typescript
import { render, fireEvent } from '@testing-library/react-native';

describe('TransactionList', () => {
  it('should render list of transactions', () => {
    const { getByText } = render(<TransactionList transactions={mockData} />);
    expect(getByText('Groceries')).toBeTruthy();
  });

  it('should filter transactions by category', () => {
    const { getByTestId, queryByText } = render(<TransactionList />);
    fireEvent.press(getByTestId('filter-food'));
    expect(queryByText('Salary')).toBeFalsy();
  });
});
```

### 7. Naming Conventions
- **Components**: PascalCase (e.g., `TransactionForm.tsx`)
- **Screens**: PascalCase with Screen suffix (e.g., `TransactionsScreen.tsx`)
- **Hooks**: camelCase with 'use' prefix (e.g., `useTransaction.ts`)
- **Utils**: camelCase (e.g., `formatCurrency.ts`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `MAX_BUDGET_AMOUNT`)
- **Interfaces/Types**: PascalCase with descriptive names (e.g., `TransactionData`)
- **Style Files**: PascalCase with .styles.ts suffix (e.g., `Button.styles.ts`)

### 8. File Organization
- One component per file
- Co-locate related files (component, styles, tests)
- Index files for cleaner imports
- Separate screen and component logic
- Use platform-specific extensions (.ios.tsx, .android.tsx, .web.tsx) when needed

```
components/
└── TransactionCard/
    ├── index.ts                      # Export barrel
    ├── TransactionCard.tsx           # Main component (universal)
    ├── TransactionCard.styles.ts     # StyleSheet styles
    ├── TransactionCard.web.tsx       # Web-specific override (optional)
    ├── TransactionCard.native.tsx    # Mobile-specific override (optional)
    └── TransactionCard.test.tsx      # Tests
```

### 9. Code Style
- **Formatting**: Use Prettier for consistent formatting
- **Linting**: Use ESLint with React Native and TypeScript plugins
- **Imports**: Order imports (React, React Native, external, internal, styles)
- **Comments**: Write self-documenting code; comment only complex logic
- **Line Length**: Keep lines under 100 characters for React Native
- **Prioritize Understandable Code:** Always write code that is **clear and straightforward**. Choose descriptive names, prefer simplicity, and avoid premature optimization. Readability for collaborators is paramount.

```typescript
// Import order example
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { useTransactions } from '@/hooks/useTransactions';
import { formatCurrency } from '@/utils/formatters';
import { COLORS, SPACING } from '@/constants';
```

### 10. Git Workflow
- **Branching**: Use feature branches (`feature/add-transaction-form`)
- **Commits**: Write clear, descriptive commit messages
- **Commit Format**: Use conventional commits (feat:, fix:, docs:, etc.)

### 11. Error Handling
- Use Error Boundaries for component-level error catching
- Implement proper error states in components
- Log errors appropriately (console.error, external logging service)
- Provide user-friendly error messages
- Handle async errors with try-catch blocks

```typescript
const ErrorBoundary: React.FC<Props> = ({ children }) => {
  // Error boundary implementation
};
```

### 12. Accessibility (a11y)
- Use accessible components with proper labels
- Provide `accessibilityLabel` for touchable elements
- Ensure `accessibilityRole` is set correctly
- Test with VoiceOver (iOS) and TalkBack (Android)
- Maintain proper color contrast ratios (WCAG AA)
- Support dynamic font sizes (accessibility settings)

```typescript
<TouchableOpacity
  accessibilityLabel="Add new transaction"
  accessibilityRole="button"
  accessibilityHint="Opens transaction form"
  onPress={handleAddTransaction}
>
  <Text>Add Transaction</Text>
</TouchableOpacity>
```

### 13. Security Best Practices
- Sanitize user input
- Implement proper authentication and authorization
- Store sensitive data securely using Expo Secure Store
- Use HTTPS for all API calls
- Implement certificate pinning for critical APIs
- Keep dependencies updated
- Never store tokens in AsyncStorage - use Secure Store

```typescript
import * as SecureStore from 'expo-secure-store';

// Store sensitive data
await SecureStore.setItemAsync('auth_token', token);

// Retrieve sensitive data
const token = await SecureStore.getItemAsync('auth_token');
```

### 14. Performance Monitoring
- Implement error tracking (Sentry for React Native)
- Monitor app performance metrics
- Use React Native Performance Monitor
- Implement analytics (Firebase Analytics, Amplitude)
- Monitor bundle size and startup time
- Profile using React DevTools and Flipper

### 15. Documentation
- Document complex logic and algorithms
- Maintain up-to-date README
- Document API endpoints and data structures
- Use JSDoc comments for utilities and hooks
- Keep this Agents.md file current

## Native Features Best Practices
### 1. Platform-Specific Code
```typescript
import { Platform } from 'react-native';

// Method 1: Platform.select
const styles = StyleSheet.create({
  container: {
    ...Platform.select({
      ios: { paddingTop: 20 },
      android: { paddingTop: 10 },
      web: { paddingTop: 0 },
    })
  }
});

// Method 2: Platform.OS
if (Platform.OS === 'ios') {
  // iOS-specific code
}

// Method 3: Separate files
// Component.ios.tsx, Component.android.tsx, Component.web.tsx
import Component from './Component'; // Auto-resolves based on platform
```

## Development Workflow

1. **Setup**: Clone repo, install dependencies, configure environment
2. **Development**: Create feature branch, implement changes, write tests
3. **Testing**: Run unit tests, integration tests, manual testing
4. **Review**: Submit PR, address feedback, ensure CI passes
5. **Deployment**: Merge to main, deploy to staging, then production

## Code Review Checklist

- [ ] Code follows established conventions
- [ ] Tests are included and passing
- [ ] No console.log or debugging code
- [ ] TypeScript types are properly defined
- [ ] Components are properly memoized if needed
- [ ] Accessibility standards met
- [ ] Error handling implemented
- [ ] Documentation updated
- [ ] No unnecessary dependencies added
- [ ] Performance considerations addressed

## Resources

- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/docs/getting-started)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Native Testing Library](https://callstack.github.io/react-native-testing-library/)
- [Accessibility Guidelines](https://reactnative.dev/docs/accessibility)

## Contributing

All team members should familiarize themselves with this document and follow the outlined practices. Suggestions for improvements are welcome through pull requests.

---

*Last Updated: December 28, 2025*
