# Learn Zhuyin - Mobile Learning App 🎓

A comprehensive mobile application designed to help foreigners learn Zhuyin (Bopomofo), Taiwan's phonetic system for Mandarin Chinese.

## 📱 Features

### 🔤 Character Recognition
- Learn all 37 Zhuyin characters
- Interactive character detail pages with audio pronunciation
- Categorized by type (Initials, Medials, Finals)
- Multiple choice quizzes to test recognition
- Progress tracking for each character with mastery levels

### 🎯 Combination Practice
- Learn how Zhuyin characters combine to form syllables
- Interactive keyboard for building combinations
- Real-time validation of valid combinations
- Practice quizzes with various question types
- Audio playback for correct pronunciation

### 🎮 Word Matching Game
- Match Chinese characters with their Zhuyin pronunciation
- Three difficulty levels (Easy, Medium, Hard)
- 3-6 pairs per game depending on difficulty
- Visual feedback for correct/incorrect matches
- Score tracking and best scores

### 📊 Progress Tracking
- Comprehensive statistics dashboard
- Character mastery breakdown (New/Learning/Mastered)
- Quiz performance by type
- Recent activity feed
- Spaced repetition system for optimal learning

### ⚙️ Settings
- Adjustable TTS (Text-to-Speech) speed (0.5x - 1.25x)
- Auto-play audio toggle
- Pinyin display toggle
- Daily learning goal customization (5-20 characters)
- Export/import progress data
- Clear all progress option

## 🚀 Tech Stack

- **Framework**: React Native 0.81.5 with Expo SDK 54
- **Language**: TypeScript 5.0+
- **Navigation**: React Navigation 6 (Stack + Bottom Tabs)
- **State Management**: Zustand
- **Storage**: AsyncStorage with Zustand persist
- **Audio**: Expo Speech (TTS) for pronunciation
- **UI Components**: React Native Paper (Material Design)

## 📁 Project Structure

```
project001/
├── App.tsx                    # Main app entry
├── src/
│   ├── components/
│   │   ├── common/            # AudioButton, etc.
│   │   ├── quiz/              # MatchingPairs, etc.
│   │   └── zhuyin/            # ZhuyinCharacter, ZhuyinKeyboard
│   ├── data/
│   │   └── zhuyin/            # characters.ts, combinations.ts, words.ts
│   ├── navigation/
│   │   ├── AppNavigator.tsx
│   │   ├── TabNavigator.tsx
│   │   ├── LearnNavigator.tsx
│   │   ├── PracticeNavigator.tsx
│   │   └── ProgressNavigator.tsx
│   ├── screens/
│   │   ├── character-recognition/  # CharacterList, Detail, Quiz
│   │   ├── combination-practice/    # Builder, Quiz
│   │   ├── home/                    # HomeScreen
│   │   ├── progress/                # ProgressScreen
│   │   ├── settings/                # SettingsScreen
│   │   └── word-matching/           # WordMatchingGame, WordList
│   ├── services/
│   │   ├── audio/             # AudioService (TTS)
│   │   ├── quiz/              # QuizGenerator
│   │   └── storage/           # StorageService, ProgressService
│   ├── store/
│   │   ├── useProgressStore.ts
│   │   ├── useQuizStore.ts
│   │   └── useSettingsStore.ts
│   ├── types/
│   │   ├── navigation.ts
│   │   ├── progress.ts
│   │   └── zhuyin.ts
│   └── utils/
│       ├── spacedRepetition.ts
│       └── zhuyinUtils.ts
└── assets/                    # Icons and images
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ and npm
- Expo CLI: `npm install -g expo-cli`
- iOS Simulator (Mac) or Android Emulator

### Installation Steps

1. **Navigate to project directory**
   ```bash
   cd /Users/phoebe/Documents/project001
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npx expo start
   ```

4. **Run on a device**
   - Press `i` for iOS Simulator
   - Press `a` for Android Emulator
   - Scan QR code with Expo Go app on physical device

## 📚 Learning Content

### Characters (37 total)
- **Initials** (21): ㄅ ㄆ ㄇ ㄈ ㄉ ㄊ ㄋ ㄌ ㄍ ㄎ ㄏ ㄐ ㄑ ㄒ ㄓ ㄔ ㄕ ㄖ ㄗ ㄘ ㄙ
- **Medials** (3): ㄧ ㄨ ㄩ
- **Finals** (13): ㄚ ㄛ ㄜ ㄝ ㄞ ㄟ ㄠ ㄡ ㄢ ㄣ ㄤ ㄥ ㄦ

### Words Database
- 100+ common HSK 1 words
- Categorized by topic (numbers, family, verbs, common words, etc.)
- Difficulty levels 1-3
- Full Zhuyin annotations with tone marks

### Combinations
- ~100 most common syllable combinations
- Phonological validation rules implemented
- Example words for each combination

## 🎯 Spaced Repetition System

The app uses a simplified spaced repetition algorithm:

| Mastery Level | Label | Review Interval |
|--------------|-------|----------------|
| 0 | New | Immediate |
| 1 | Introduced | 1 day |
| 2 | Learning | 3 days |
| 3 | Known | 7 days |
| 4 | Familiar | 14 days |
| 5 | Mastered | 30 days |

Progress automatically adjusts based on quiz performance:
- Correct answer: +1 or +2 mastery level (with streak bonus)
- Incorrect answer: -1 mastery level

## 🎨 Creating App Icons

The app is configured to use icons at:
- `./assets/icon.png` (1024x1024)
- `./assets/adaptive-icon.png` (1024x1024 for Android)
- `./assets/splash.png` (2048x2048)

### Recommended Approach

1. **Design Your Icon**
   - Create a 1024x1024px icon with Zhuyin-related imagery
   - Use the app's primary color: `#6200ee` (Material Purple)
   - Keep design simple and recognizable at small sizes
   - Consider using a Zhuyin character like ㄅ or ㄓ

2. **Generate Assets**
   Use a tool like:
   - [Expo Icon Generator](https://icon.expo.fyi/)
   - Figma + export
   - Canva or Adobe Illustrator

3. **Place in assets folder**
   ```bash
   cp your-icon.png ./assets/icon.png
   cp your-icon.png ./assets/adaptive-icon.png
   cp your-splash.png ./assets/splash.png
   ```

## 📦 Building for Production

### Using EAS Build (Recommended)

1. **Install EAS CLI**
   ```bash
   npm install -g eas-cli
   ```

2. **Login to Expo**
   ```bash
   eas login
   ```

3. **Configure the project**
   ```bash
   eas build:configure
   ```

4. **Build for iOS and Android**
   ```bash
   # Build for both platforms
   eas build --platform all

   # Or build separately
   eas build --platform ios
   eas build --platform android
   ```

5. **Submit to stores** (optional)
   ```bash
   eas submit --platform ios
   eas submit --platform android
   ```

### Local Development Build

```bash
# iOS
npx expo run:ios

# Android
npx expo run:android
```

## 🧪 Testing

The app has been manually tested for:
- ✅ Character learning flow and detail screens
- ✅ Character quizzes (10 questions)
- ✅ Combination building with keyboard
- ✅ Combination quizzes
- ✅ Word matching game (all 3 difficulty levels)
- ✅ Progress tracking and statistics
- ✅ Settings persistence across app restarts
- ✅ Audio pronunciation (TTS) for all content
- ✅ Navigation between all screens
- ✅ Data export functionality
- ✅ Quiz history tracking
- ✅ Best score tracking per quiz type

## 🐛 Known Issues & Limitations

1. **Audio Quality**: Uses device TTS instead of pre-recorded native speaker audio
2. **Network Requirement**: TTS requires internet connection for first-time voice download
3. **Limited Dictionary**: No integrated Chinese-English dictionary
4. **No Handwriting**: No handwriting recognition for writing practice
5. **Icon Warning**: Placeholder icon warnings in development (normal behavior)

## 🚧 Future Enhancements

### Version 1.1 (High Priority)
- Pre-recorded audio with native Taiwanese Mandarin speakers
- Full SM-2 spaced repetition algorithm (more sophisticated)
- Expand to 500+ words
- Dark mode support
- Achievement badges and streak tracking
- More quiz question types

### Version 1.2 (Medium Priority)
- Cloud sync for multi-device progress
- Advanced quiz types (drag-and-drop, typing practice)
- Handwriting recognition for writing Zhuyin
- Speaking practice with speech recognition
- Offline dictionary integration

### Version 2.0 (Future)
- Social features (leaderboards, friend competitions)
- Custom flashcard creation
- AI-powered adaptive learning
- Integrated Chinese character (Hanzi) learning alongside Zhuyin
- Video lessons and tutorials

## 📖 Usage Guide

### Getting Started
1. **Home Tab**: Start here for overview and quick access
2. **Learn Tab**:
   - Browse all 37 characters
   - Practice building combinations
   - Take quizzes to test knowledge
3. **Practice Tab**:
   - Play word matching games
   - Browse complete word list
4. **Progress Tab**:
   - View detailed statistics
   - Access settings
   - Export your progress

### Tips for Best Learning
- Practice daily for 15-20 minutes
- Start with character recognition before moving to combinations
- Use audio playback to learn proper pronunciation
- Review characters that are "due for review" regularly
- Adjust TTS speed to your comfort level
- Use word matching games to reinforce learning

## 🔧 Configuration

### Key Settings in app.json

```json
{
  "expo": {
    "name": "Learn Zhuyin",
    "slug": "learn-zhuyin",
    "version": "1.0.0",
    "primaryColor": "#6200ee",
    "ios": {
      "bundleIdentifier": "com.learnzhuyin.app",
      "buildNumber": "1"
    },
    "android": {
      "package": "com.learnzhuyin.app",
      "versionCode": 1
    }
  }
}
```

## 📊 Development Stats

- **Total Development Time**: 7 days
- **Total Files Created**: 50+
- **Lines of Code**: ~5000+
- **Features Implemented**: 15+
- **Screens**: 12
- **Components**: 10+
- **Services**: 5
- **Data Records**: 200+ (characters, combinations, words)

## 📄 License

This project is for educational purposes.

## 👏 Acknowledgments

- Zhuyin character data and romanization references
- HSK word lists for vocabulary
- React Native and Expo communities
- Taiwan Ministry of Education for phonetic standards
- Material Design for UI guidelines

## 📞 Support & Contact

For issues or questions:
- Review this README and code comments
- Check TypeScript types for data structure details
- Test on latest Expo SDK version
- Ensure all dependencies are installed

## 🎯 Project Completion Status

✅ **COMPLETE - Version 1.0.0**

All planned features for v1.0 have been implemented and tested:
- ✅ Character recognition system
- ✅ Combination practice
- ✅ Word matching games
- ✅ Progress tracking
- ✅ Settings management
- ✅ Spaced repetition
- ✅ Audio pronunciation
- ✅ Data persistence

---

**Built with ❤️ for Mandarin Chinese learners**

Version 1.0.0 | Completed: December 2025 | Expo SDK 54 | React Native 0.81.5
