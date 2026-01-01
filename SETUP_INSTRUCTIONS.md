# Setup Instructions for Learn Zhuyin App

## Current Status

✅ Project structure created
✅ Configuration files ready (package.json, tsconfig.json, app.json)
✅ TypeScript types defined
✅ Navigation setup complete
✅ HomeScreen created

## Next Steps (Once Node.js is Installed)

### 1. Verify Node.js Installation

After installing Node.js from https://nodejs.org/, open a new terminal and verify:

```bash
node --version  # Should show v20.x.x or similar
npm --version   # Should show 10.x.x or similar
```

### 2. Install Dependencies

```bash
cd /Users/phoebe/Documents/project001
npm install
```

This will install all required packages (~200MB, may take 2-5 minutes).

### 3. Start the Development Server

```bash
npx expo start
```

This will:
- Start the Expo development server
- Show a QR code in the terminal
- Open a browser with Expo Dev Tools

### 4. Run on Simulator/Emulator

**For iOS (macOS only):**
```bash
# Press 'i' in the terminal, or
npx expo run:ios
```

**For Android:**
```bash
# Press 'a' in the terminal, or
npx expo run:android
```

**For Web (for quick testing):**
```bash
# Press 'w' in the terminal
```

### 5. Run on Physical Device

1. Install "Expo Go" app from App Store (iOS) or Play Store (Android)
2. Scan the QR code shown in terminal with your phone
3. App will load on your device

## Troubleshooting

### If `npx` command not found:
```bash
npm install -g npm@latest
```

### If Expo installation fails:
```bash
npm install -g expo-cli
```

### If iOS simulator doesn't open:
- Install Xcode from Mac App Store
- Run: `xcode-select --install`
- Open Xcode once to accept license

### If Android emulator doesn't start:
- Install Android Studio
- Set up an AVD (Android Virtual Device)
- Add to PATH: `export ANDROID_HOME=$HOME/Library/Android/sdk`

## What's Already Built

- ✅ Project configuration (TypeScript, Babel, Expo)
- ✅ Type definitions for all data models
- ✅ Navigation structure (4 tabs: Home, Learn, Practice, Progress)
- ✅ Home screen with welcome message and quick start
- ⏳ Learn screens (Day 2-3)
- ⏳ Practice screens (Day 4-5)
- ⏳ Progress screens (Day 6)

## Development Workflow

Once the app is running:

1. Edit files in `src/` directory
2. Save - app will automatically reload (Hot Reload)
3. Check terminal for errors
4. Test on simulator/device

## Next Implementation Steps (Day 1 Remaining)

Since you can't run the app yet without Node.js, here's what will happen next:

### After Node.js Installation:
1. Run `npm install`
2. Start Expo dev server
3. Test app on iOS/Android simulator
4. Fix any startup issues

### Day 2 Tasks:
1. Create Zhuyin character data (37 characters)
2. Implement AudioService with TTS
3. Implement StorageService
4. Create Zustand stores

### Day 3-7:
Follow the plan in `/Users/phoebe/.claude/plans/jolly-imagining-fairy.md`

## Quick Reference Commands

```bash
npm install           # Install dependencies
npx expo start        # Start dev server
npx expo start --ios  # Start with iOS
npx expo start --android # Start with Android
npm run web           # Start web version
npx expo doctor       # Check for issues
npm install [package] # Add new package
```

## Expected File Sizes

- `node_modules/`: ~200MB
- Total project: ~220MB
- After build: iOS ~40MB, Android ~25MB

## Timeline

- **Day 1** (Today): Setup + Foundation (WAITING FOR NODE.JS)
- **Day 2**: Data layer + Services
- **Day 3**: Character Recognition feature
- **Day 4**: Combination Practice feature
- **Day 5**: Word Matching feature
- **Day 6**: Progress tracking + Polish
- **Day 7**: Testing + Build + Deploy

## Contact & Resources

- Expo Docs: https://docs.expo.dev/
- React Native Paper: https://callstack.github.io/react-native-paper/
- React Navigation: https://reactnavigation.org/

---

**Ready to continue?** Once Node.js is installed, run `npm install` and let me know!
