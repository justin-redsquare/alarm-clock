# Quick Start Guide

Get the Alarm Clock app running in 5 minutes!

## Prerequisites

- Node.js v18+ installed
- For iOS: macOS with Xcode
- For Android: Android SDK installed and emulator ready (optional)

## 1. Install Dependencies (1 minute)

```bash
npm install
```

## 2. Start Development Server (30 seconds)

```bash
npm start
```

You'll see:
```
▄▀▀▀▀▀ ▀▀▀▀▀▄
█ Expo Go ▌
█▀▀▀▀▀ ▀▀▀▀▀▀

› Metro waiting on...
› Press s │ switch to development build
› Press a │ open Android
› Press i │ open iOS simulator
› Press w │ open web
```

## 3. Run on Your Platform (2-3 minutes)

### iOS Simulator (macOS only)
Press `i` in the terminal or run:
```bash
npm run ios
```

### Android Emulator
Press `a` in the terminal or run:
```bash
npm run android
```

**First time?** You need an emulator running. See [SETUP.md](./SETUP.md) for details.

### Web Browser
Press `w` in the terminal or run:
```bash
npm run web
```

## 4. Verify It Works

You should see:
- App title: "Alarm Clock"
- Subtitle: "Hello World! 👋"
- Message: "Your React Native alarm clock app is ready to build amazing features."

## 5. Start Developing!

Edit files in the `app/` directory and see changes instantly:

```bash
# Main home screen
app/(tabs)/index.tsx

# Tab navigation
app/(tabs)/_layout.tsx

# Root layout
app/_layout.tsx
```

## Hot Reload Tips

- **Save a file** → App updates automatically (Fast Refresh)
- **Press `m`** → Developer menu with debugging tools
- **Press `r`** → Reload app manually
- **Press `d`** → Open developer menu (Android)

## File Structure

```
app/                    ← Main app screens
components/            ← Reusable UI components
assets/               ← Images, fonts, etc.
constants/            ← Colors, constants
hooks/                ← Custom React hooks
```

## Next Steps

1. **Review the code** - Check `app/(tabs)/index.tsx`
2. **Add a new screen** - Create `app/settings.tsx`
3. **Create a component** - Add to `components/` folder
4. **Read SETUP.md** - For detailed setup instructions
5. **Read DEVELOPMENT.md** - For development best practices

## Common Commands

```bash
npm start              # Start dev server
npm run ios            # Run on iOS simulator
npm run android        # Run on Android emulator
npm run web            # Run in web browser
npm run lint           # Check code quality
npm run reset-project  # Reset to fresh template
```

## Troubleshooting

**Port already in use?**
```bash
npm start -- --clear
```

**Metro bundler stuck?**
```bash
npm start -- --reset-cache
```

**Need to restart everything?**
```bash
# Kill terminal, then
npm install
npm start
```

## Got Stuck?

- Check [SETUP.md](./SETUP.md) for detailed setup
- See [README.md](./README.md) for full documentation
- Visit [Expo Docs](https://docs.expo.dev) for official help

---

**Happy coding! 🚀**
