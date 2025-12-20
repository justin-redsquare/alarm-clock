# Alarm Clock App - Setup Guide

This document provides detailed instructions for setting up the React Native alarm clock application development environment.

## Table of Contents

1. [System Requirements](#system-requirements)
2. [Installation Steps](#installation-steps)
3. [Running the App](#running-the-app)
4. [Development Environment Setup](#development-environment-setup)
5. [Verification Checklist](#verification-checklist)
6. [Common Issues and Solutions](#common-issues-and-solutions)

## System Requirements

### Required

- **Node.js**: Version 18 or later
  - Download from https://nodejs.org/
  - Verify: `node --version` and `npm --version`

- **npm**: Version 9 or later (comes with Node.js)

### Platform-Specific Requirements

#### For iOS Development (macOS only)

- **macOS**: 11.x or later
- **Xcode**: 14.0 or later
  - Install from App Store or https://developer.apple.com/xcode/
  - Also install command-line tools: `xcode-select --install`
- **Xcode Command Line Tools**
  - Usually installs automatically with Xcode
  - Verify: `xcode-select -p` should return a path

#### For Android Development

- **Android SDK**: Minimum SDK version 21 (API 21)
- **Android Studio**: Recommended for Android development
  - Download from https://developer.android.com/studio
  - Note: Set `ANDROID_HOME` environment variable to your Android SDK location

- **JDK**: Java Development Kit 17 or later
  - Required for Android builds

#### Optional

- **Expo Go** app on physical iOS/Android device
  - Available on App Store (iOS) or Google Play (Android)
  - Allows testing without simulators/emulators

## Installation Steps

### Step 1: Clone/Verify Repository

```bash
cd /path/to/alarm-clock
git status  # Verify you're on chore/init-react-native-expo-project branch
```

### Step 2: Install Project Dependencies

```bash
npm install
```

This installs all required packages including:
- React Native
- Expo and Expo Router
- React Navigation
- Development tools

Expected output: "added X packages" with no critical errors

### Step 3: Verify Installation

```bash
npm run lint
```

This should complete without errors, confirming the project is properly configured.

## Running the App

### Start the Development Server

```bash
npm start
```

Or equivalent:

```bash
npx expo start
```

You should see output like:
```
▄▀▀▀▀▀ ▀▀▀▀▀▄
█ Expo Go ▌
█▀▀▀▀▀ ▀▀▀▀▀▀

› Metro waiting on...
› Press s │ switch to development build
› Press a │ open Android
› Press i │ open iOS simulator
› Press w │ open web
› Press c │ clear cache
› Press ? │ show all commands
```

### Run on Android

#### Option 1: Using Development Server

```bash
npm start
# Then press 'a' in the terminal
```

#### Option 2: Direct Command

```bash
npm run android
```

**Requirements:**
- Android Emulator running or Android device connected via USB
- Set `ANDROID_HOME` environment variable

**First time setup for Android Emulator:**
1. Open Android Studio
2. Go to Tools → Device Manager
3. Create a new Virtual Device (recommend Pixel 4 with API 31+)
4. Start the emulator before running the app

### Run on iOS (macOS only)

#### Option 1: Using Development Server

```bash
npm start
# Then press 'i' in the terminal
```

#### Option 2: Direct Command

```bash
npm run ios
```

**Requirements:**
- macOS
- Xcode installed with iOS simulator
- Command-line tools installed

**First time setup for iOS Simulator:**
1. Xcode automatically includes simulators
2. You can select device in Xcode or command line

### Run on Web

```bash
npm run web
```

This opens the app in your default browser at `http://localhost:8081`

### Using Expo Go on Physical Device

1. Install Expo Go app on iOS or Android device
2. Run: `npm start`
3. Scan the QR code with your device camera (iOS) or Expo Go app (Android)
4. App loads on your device

## Development Environment Setup

### Visual Studio Code Setup (Recommended)

Install these extensions:
- **ES7+ React/Redux/React-Native snippets** - dsznajder.es7-react-js-snippets
- **Prettier** - esbenp.prettier-vscode
- **TypeScript Vue Plugin** - Vue.volar (if using Vue)
- **REST Client** - humao.rest-client

### Environment Variables

Create a `.env.local` file for local development (not committed to git):

```bash
# Example .env.local
# DEBUG=true
# API_URL=http://localhost:3000
```

### IDE Configuration

The project includes VSCode settings in `.vscode/` directory.

## Verification Checklist

After installation, verify everything works:

- [ ] Dependencies installed: `ls node_modules` shows packages
- [ ] Linting passes: `npm run lint` completes without errors
- [ ] Development server starts: `npm start` runs without errors
- [ ] Android runs (if Android SDK installed): `npm run android`
- [ ] iOS runs (if macOS): `npm run ios`
- [ ] Hot reload works: Edit `app/(tabs)/index.tsx` and save, app updates live
- [ ] Basic UI displays: "Alarm Clock" title and "Hello World! 👋" visible

## Common Issues and Solutions

### Issue: "Command not found: npm"

**Solution:**
- Install Node.js from https://nodejs.org/
- Restart terminal/IDE
- Verify: `npm --version`

### Issue: "Metro bundler already in use on port 8081"

**Solution:**

Option 1 - Clear and restart:
```bash
npm start -- --clear
```

Option 2 - Kill the port:
```bash
lsof -i :8081  # Find process
kill -9 <PID>  # Kill it
npm start
```

### Issue: Android emulator not found

**Solution:**
```bash
# List available emulators
$ANDROID_HOME/emulator/emulator -list-avds

# Start an emulator
$ANDROID_HOME/emulator/emulator -avd <EMULATOR_NAME> &

# Then run
npm run android
```

### Issue: iOS build fails - "No simulator found"

**Solution:**
```bash
# List simulators
xcrun simctl list devices

# Start a simulator
xcrun simctl boot <DEVICE_ID>

# Then run
npm run ios
```

### Issue: "ANDROID_HOME is not set"

**Solution:**

Add to your `~/.bashrc`, `~/.zshrc`, or equivalent:

```bash
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

Then reload:
```bash
source ~/.zshrc  # or ~/.bashrc
echo $ANDROID_HOME  # Verify it's set
```

### Issue: "Xcode command line tools not found"

**Solution:**
```bash
xcode-select --install
```

### Issue: "Pod install failed" (iOS)

**Solution:**
```bash
cd ios
pod install --repo-update
cd ..
npm run ios
```

### Issue: "gradle build failed" (Android)

**Solution:**
```bash
cd android
./gradlew clean
cd ..
npm run android
```

## Architecture Overview

The app follows a modular structure:

```
app/                     # File-based routing (Expo Router)
├── (tabs)/             # Tab-based screen group
│   ├── index.tsx       # Home/Alarms screen
│   ├── explore.tsx     # Info screen
│   └── _layout.tsx     # Tab navigation setup
├── modal.tsx           # Modal screen example
└── _layout.tsx         # Root layout with theme

components/            # Reusable UI components
├── themed-text.tsx    # Themed text component
├── themed-view.tsx    # Themed view component
└── ...                # Other components

constants/             # App constants and colors
hooks/                 # Custom React hooks
assets/                # Images, fonts, etc.
```

## Next Steps

1. **Explore the code**: Review `app/(tabs)/index.tsx` - the main home screen
2. **Add features**: Create new screens in the `app/` directory
3. **Styling**: Use `components/` for reusable UI elements
4. **State management**: Consider Redux or Zustand for complex state
5. **Testing**: Set up Jest and React Native testing library

## Resources

- [Expo Official Docs](https://docs.expo.dev)
- [React Native Docs](https://reactnative.dev)
- [Expo Router (Navigation)](https://docs.expo.dev/router/introduction)
- [Expo EAS Build (Cloud Builds)](https://docs.expo.dev/build/introduction/)

## Support

For issues or questions:
- Check [GitHub Issues](https://github.com/search)
- Visit [Expo Discord Community](https://chat.expo.dev)
- Review [React Native Documentation](https://reactnative.dev)
