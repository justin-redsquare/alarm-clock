# Development Guide

This guide covers development practices, patterns, and workflows for the Alarm Clock app.

## Project Structure Best Practices

### Directory Organization

```
app/                          # App screens (file-based routing)
├── (tabs)/                  # Grouped navigation
│   ├── _layout.tsx         # Tab navigator setup
│   ├── index.tsx           # Home screen
│   ├── explore.tsx         # Info screen
│   └── ...
├── _layout.tsx             # Root navigator
└── modal.tsx               # Modal example

components/                  # Reusable components
├── ThemedText.tsx         # Text with theme support
├── ThemedView.tsx         # View with theme support
└── custom/                # Custom components
   └── AlarmCard.tsx

constants/                   # App-wide constants
├── Colors.ts
└── Timings.ts

hooks/                       # Custom React hooks
├── useColorScheme.ts
└── useAlarms.ts

services/                    # External services
├── alarm.ts               # Alarm logic
└── notification.ts        # Push notifications

types/                       # TypeScript types
└── index.ts

utils/                       # Utility functions
├── formatting.ts
└── validation.ts

assets/                      # Static files
├── images/
├── fonts/
└── icons/
```

## Code Style and Conventions

### TypeScript Usage

All code should be written in TypeScript with strict mode enabled.

```typescript
// ✅ Good
interface Alarm {
  id: string;
  time: Date;
  enabled: boolean;
}

function createAlarm(alarm: Alarm): Promise<void> {
  // Implementation
}

// ❌ Avoid
function createAlarm(alarm: any): void {
  // Implementation
}
```

### Naming Conventions

- **Files**: Use PascalCase for components, kebab-case for utilities
  - ✅ `AlarmList.tsx`, `use-alarms.ts`, `format-time.ts`
  - ❌ `alarmList.tsx`, `useAlarms.ts`, `formatTime.ts`

- **Variables/Functions**: Use camelCase
  - ✅ `const alarmTime = new Date()`
  - ❌ `const alarm_time = new Date()`

- **Constants**: Use UPPER_SNAKE_CASE
  - ✅ `const DEFAULT_SNOOZE_TIME = 5 * 60 * 1000`
  - ❌ `const defaultSnoozeTime = 5 * 60 * 1000`

### Component Structure

```typescript
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/ThemedText';

interface AlarmProps {
  time: string;
  onPress: () => void;
}

export function AlarmCard({ time, onPress }: AlarmProps): React.ReactElement {
  return (
    <View style={styles.container}>
      <ThemedText>{time}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderRadius: 8,
  },
});
```

### Imports Organization

```typescript
// 1. External dependencies
import React from 'react';
import { View, StyleSheet } from 'react-native';

// 2. Internal imports - organized by directory
import { AlarmCard } from '@/components/AlarmCard';
import { useAlarms } from '@/hooks/useAlarms';
import { formatTime } from '@/utils/formatting';
import type { Alarm } from '@/types';

// 3. Styles at the end
const styles = StyleSheet.create({
  // ...
});
```

## File-Based Routing with Expo Router

### Creating Routes

Routes are determined by file structure in `app/`:

```
app/index.tsx          → /
app/alarms/index.tsx   → /alarms
app/alarms/[id].tsx    → /alarms/123 (dynamic route)
app/(tabs)/index.tsx   → / (grouped, doesn't change URL)
```

### Navigation Example

```typescript
import { Link } from 'expo-router';
import { Pressable } from 'react-native';

export default function HomeScreen() {
  return (
    <Link href="/alarms/123" asChild>
      <Pressable>
        <Text>View Alarm</Text>
      </Pressable>
    </Link>
  );
}
```

### Dynamic Routes

```typescript
// app/alarms/[id].tsx
import { useLocalSearchParams } from 'expo-router';

export default function AlarmDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  
  return (
    // Alarm detail for id
  );
}
```

## State Management

### Local State

Use React hooks for simple component state:

```typescript
const [alarms, setAlarms] = useState<Alarm[]>([]);
const [selectedId, setSelectedId] = useState<string | null>(null);
```

### Custom Hooks

Create custom hooks in `hooks/` directory:

```typescript
// hooks/useAlarms.ts
import { useState, useEffect } from 'react';
import type { Alarm } from '@/types';

export function useAlarms() {
  const [alarms, setAlarms] = useState<Alarm[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadAlarms();
  }, []);

  async function loadAlarms() {
    try {
      setLoading(true);
      // Fetch alarms
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return { alarms, loading, error };
}
```

### Global State (for complex apps)

For more complex state management, consider:
- [Zustand](https://zustand-demo.vercel.app/) - Simple and lightweight
- [Redux Toolkit](https://redux-toolkit.js.org/) - More structured
- [Jotai](https://jotai.org/) - Atomic state management

## Styling Guidelines

### Using StyleSheet

Always use `StyleSheet.create()` for performance:

```typescript
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
});
```

### Theme System

Use the existing theme system for colors:

```typescript
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';

export function MyComponent() {
  const colorScheme = useColorScheme();
  const backgroundColor = Colors[colorScheme].background;
  
  return <View style={{ backgroundColor }} />;
}
```

### Responsive Design

Use React Native's built-in responsive utilities:

```typescript
import { useWindowDimensions } from 'react-native';

export function ResponsiveComponent() {
  const { width, height } = useWindowDimensions();
  
  const containerWidth = width > 500 ? width * 0.8 : width * 0.95;
  
  return <View style={{ width: containerWidth }} />;
}
```

## Testing

### Unit Tests

```typescript
// __tests__/utils/formatting.test.ts
import { formatTime } from '@/utils/formatting';

describe('formatTime', () => {
  it('formats time correctly', () => {
    const result = formatTime(new Date('2024-01-01T09:30:00'));
    expect(result).toBe('09:30');
  });
});
```

### Component Tests

```typescript
// __tests__/components/AlarmCard.test.tsx
import { render, screen } from '@testing-library/react-native';
import { AlarmCard } from '@/components/AlarmCard';

describe('AlarmCard', () => {
  it('displays alarm time', () => {
    render(<AlarmCard time="09:30" onPress={() => {}} />);
    expect(screen.getByText('09:30')).toBeTruthy();
  });
});
```

## Debugging

### React Native Debugger

Press `m` while app is running to access developer menu:

```
Remote JS Debugging
Toggle Element Inspector
Show Perf Monitor
Show Flipper (Android/iOS)
```

### Console Logging

```typescript
import { Platform } from 'react-native';

console.log('Platform:', Platform.OS);  // 'ios' or 'android'
console.debug('Debug info', data);
console.warn('Warning message');
console.error('Error message');
```

### Flipper Debugging

Launch Flipper Desktop app to debug React Native apps with advanced tools.

## Performance Optimization

### Memoization

Use `React.memo` for expensive components:

```typescript
const AlarmCard = React.memo(({ time, onPress }: AlarmProps) => {
  return (
    <Pressable onPress={onPress}>
      <Text>{time}</Text>
    </Pressable>
  );
});
```

### useMemo and useCallback

```typescript
const memoizedValue = useMemo(() => {
  return expensiveCalculation(data);
}, [data]);

const memoizedCallback = useCallback(() => {
  handlePress(id);
}, [id]);
```

### Image Optimization

Use `expo-image` for better performance:

```typescript
import { Image } from 'expo-image';

<Image
  source={require('./alarm.png')}
  contentFit="contain"
  cachePolicy="memory-disk"
/>
```

## Git Workflow

### Commit Messages

Follow conventional commits:

```
feat: add alarm snooze feature
fix: correct time display in list
docs: update setup instructions
style: format alarm card component
test: add tests for alarm service
chore: update dependencies
```

### Branch Naming

```
feature/alarm-notification
bugfix/time-display-issue
chore/update-dependencies
docs/setup-guide
```

## Build and Deployment

### Local Testing Before Build

```bash
npm run lint      # Check code quality
npm run android   # Test Android
npm run ios       # Test iOS (macOS)
npm start         # Test with Expo Go
```

### Building for Production

With EAS Build:

```bash
npm install -g eas-cli
eas login
eas build --platform android
eas build --platform ios
```

## Resources

- [Expo Documentation](https://docs.expo.dev)
- [React Native API Reference](https://reactnative.dev/docs/api)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Hooks API](https://react.dev/reference/react/hooks)
