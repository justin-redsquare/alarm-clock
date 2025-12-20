# Alarm Clock App 🕐

A cross-platform alarm clock application built with [React Native](https://reactnative.dev) and [Expo](https://expo.dev).

## Project Overview

This is a React Native Expo project designed for developing an alarm clock application that runs on both iOS and Android platforms. The project uses file-based routing with Expo Router and includes a modern, type-safe setup with TypeScript.

## Tech Stack

- **React Native** - Cross-platform mobile framework
- **Expo** - React Native development platform
- **Expo Router** - File-based routing for React Native
- **TypeScript** - Type-safe development
- **React Navigation** - Native navigation library

## Project Structure

```
.
├── app/                      # Main application code (file-based routing)
│   ├── (tabs)/              # Tab-based navigation group
│   │   ├── index.tsx        # Home screen
│   │   ├── explore.tsx      # Explore screen
│   │   └── _layout.tsx      # Tab navigation layout
│   ├── _layout.tsx          # Root layout
│   └── modal.tsx            # Modal screen
├── assets/                   # Static assets (images, fonts, etc.)
│   ├── fonts/
│   └── images/
├── components/              # Reusable React components
│   ├── themed-text.tsx
│   ├── themed-view.tsx
│   └── ...
├── constants/               # App constants
├── hooks/                   # Custom React hooks
├── scripts/                 # Utility scripts
├── app.json                 # Expo configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies and scripts
```

## Prerequisites

- Node.js (v18 or later)
- npm or yarn
- Xcode (for iOS development) - macOS only
- Android Studio or Android SDK (for Android development)
- Expo Go app (optional, for testing on physical devices)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

This installs all required packages including Expo, React Native, and development tools.

### 2. Start Development Server

```bash
npm start
```

Or use the alias:

```bash
npx expo start
```

This starts the Expo development server. You'll see a menu with options to:
- Press `a` to open Android emulator
- Press `i` to open iOS simulator (macOS only)
- Press `w` to open web version
- Scan QR code with Expo Go to run on physical device

## Running on Different Platforms

### iOS Simulator (macOS only)

```bash
npm run ios
```

This builds and runs the app on the iOS simulator. Requires:
- macOS
- Xcode installed
- iOS simulator configured

### Android Emulator/Device

```bash
npm run android
```

This builds and runs the app on an Android emulator or connected device. Requires:
- Android SDK installed
- Android emulator running or device connected

### Web

```bash
npm run web
```

This runs the app in your default web browser.

## Development Workflow

1. **Edit code** - Modify files in the `app/` directory
2. **Hot reload** - Changes are automatically reflected (Fast Refresh enabled)
3. **Debug** - Use React Native debugging tools:
   - Press `m` in the terminal to open menu
   - Press `j` to open Flipper debugger
   - Press `d` to open developer menu

## File-Based Routing

This project uses Expo Router for file-based routing. Routes are automatically generated from the file structure in the `app/` directory:

- `app/index.tsx` → Root route `/`
- `app/(tabs)/index.tsx` → Grouped route (tabs)
- `app/(tabs)/explore.tsx` → Another tab screen
- `app/modal.tsx` → Modal screen

Learn more: [Expo Router Documentation](https://docs.expo.dev/router/introduction/)

## Building for Production

### Create Development Build

```bash
npx eas build --platform ios --profile preview
npx eas build --platform android --profile preview
```

### Create Production Build

```bash
npx eas build --platform ios
npx eas build --platform android
```

This requires:
- EAS CLI installed (`npm install -g eas-cli`)
- Expo account configured

## Troubleshooting

### Port Already in Use

If port 8081 is already in use:
```bash
npx expo start --clear
```

### Clear Cache

```bash
npm run reset-project  # Resets to fresh template
npx expo start --clear # Clears Metro bundler cache
```

### iOS Build Issues

- Ensure Xcode is installed: `xcode-select --install`
- Clear Xcode cache: `rm -rf ~/Library/Developer/Xcode/DerivedData/*`
- Reinstall pods: `cd ios && pod install --repo-update && cd ..`

### Android Build Issues

- Ensure Android SDK is installed and `ANDROID_HOME` is set
- Clear Gradle cache: `cd android && ./gradlew clean && cd ..`
- Update Android SDK: `sdkmanager --update`

## Learning Resources

- [Expo Documentation](https://docs.expo.dev/) - Official Expo guides and API reference
- [React Native Documentation](https://reactnative.dev/docs/getting-started) - Core React Native concepts
- [Expo Router Guide](https://docs.expo.dev/router/introduction/) - File-based routing
- [Expo Tutorials](https://docs.expo.dev/tutorial/introduction/) - Step-by-step tutorials

## Contributing

When contributing to this project:
1. Follow the existing code style
2. Use TypeScript for all new code
3. Test on both iOS and Android before submitting
4. Run linting: `npm run lint`

## License

MIT

## Community

- [Expo Discord](https://chat.expo.dev) - Community support
- [Expo GitHub](https://github.com/expo/expo) - Open source platform
- [React Native Community](https://reactnative.org) - Community resources
