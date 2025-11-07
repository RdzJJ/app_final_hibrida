# 🏎️ SPEED RACE - 3D Racing Game

A single-player 3D racing game built with React Native, Expo, and Three.js. Experience fast-paced racing action with stunning 3D graphics on both iOS and Android devices.

![Expo SDK](https://img.shields.io/badge/Expo-51+-blue.svg)
![React Native](https://img.shields.io/badge/React%20Native-0.81+-red.svg)
![License](https://img.shields.io/badge/License-MIT-green.svg)

## 📱 Features

### ✨ Core Gameplay
- **3D Racing Experience**: Real-time 3D graphics powered by Three.js and React Three Fiber
- **Multiple Levels**: 3 difficulty levels (Easy, Medium, Hard) with progressive challenges
- **Obstacle Avoidance**: Dynamic obstacles with various shapes (cubes, spheres, pyramids)
- **Coin Collection**: Collect coins to earn bonus points
- **Lives System**: Start with 3 lives, lose one on collision
- **Score System**: Earn points through time survived and coins collected

### 🎮 Game Mechanics
- **Tap/Swipe Controls**: Intuitive steering using screen touch
- **Auto-Forward Movement**: Car moves forward automatically; player controls steering
- **Collision Detection**: AABB-based collision system for accurate gameplay
- **Pause Menu**: Pause and resume your game anytime
- **Level Progression**: Complete levels to unlock harder challenges

### 📊 Persistent Features
- **High Score Leaderboard**: Top 10 scores stored locally
- **AsyncStorage Integration**: Scores persist between app sessions
- **Best Score Display**: See your best achievement on the home menu

### 🎨 UI/UX Enhancements
- **Animated Screens**: Smooth transitions between game screens
- **Modern Dark UI**: Professional dark theme with colorful accents
- **Real-time HUD**: Live score, lives, time, and coin counter
- **Game Over Screen**: Summary of your performance
- **Credits Screen**: Auto-scrolling credits with game information

## 🛠️ Technology Stack

### Frontend Framework
- **React Native** 0.81.5
- **Expo** ~54.0.23
- **TypeScript** ~5.9.2

### 3D Graphics
- **Three.js** 0.181.0
- **React Three Fiber** (r3f)
- **@react-three/drei** 10.7.6

### Navigation & State
- **React Navigation** 7.1.8
- **Expo Router** ~6.0.14
- **React Native Reanimated** ~4.1.1
- **React Native Gesture Handler** ~2.28.0

### Data Persistence
- **AsyncStorage** (expo-async-storage)
- **Expo Audio** (expo-av)

## 📂 Project Structure

```
app_final_hibrida/
├── app/
│   ├── _layout.tsx              # Root navigation setup
│   ├── index.tsx                # Splash screen entry
│   ├── splash.tsx               # Splash screen component
│   ├── home.tsx                 # Home menu screen
│   ├── game.tsx                 # Main game screen
│   ├── highscores.tsx           # High scores leaderboard
│   ├── credits.tsx              # Credits screen
│   └── (tabs)/                  # Original tab structure
├── components/
│   ├── 3d/
│   │   ├── Car.tsx              # 3D car model
│   │   ├── Obstacle.tsx         # Obstacle objects
│   │   ├── Coin.tsx             # Collectible coin
│   │   ├── GameScene.tsx        # Main 3D scene
│   │   └── index.ts             # Exports
│   ├── GameHUD.tsx              # On-screen HUD overlay
│   └── ... (other UI components)
├── hooks/
│   ├── useGameState.ts          # Game state management
│   ├── useAudio.ts              # Audio management
│   └── ... (other hooks)
├── utils/
│   ├── storage.ts               # AsyncStorage helpers
│   ├── physics.ts               # Collision detection
│   └── ... (other utilities)
├── constants/
│   ├── gameConfig.ts            # Game configuration
│   ├── theme.ts                 # Theme constants
│   └── colors.ts                # Color palette
├── types/
│   └── index.ts                 # TypeScript definitions
├── assets/
│   ├── images/                  # Game assets
│   ├── sounds/                  # Audio files (add your own)
│   └── lottie/                  # Lottie animations
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm
- Expo CLI (`npm install -g expo-cli`)
- iOS: Xcode (for iOS development)
- Android: Android Studio (for Android development)

### Installation

1. **Clone/Navigate to Project**
   ```bash
   cd /path/to/app_final_hibrida
   ```

2. **Install Dependencies**
   ```bash
   npm install
   # or with legacy-peer-deps if needed
   npm install --legacy-peer-deps
   ```

3. **Start the Development Server**
   ```bash
   npm start
   ```

   Then press:
   - `i` for iOS simulator
   - `a` for Android emulator
   - `w` for web (browser)

4. **On Physical Devices**
   - Download Expo Go app from App Store (iOS) or Google Play (Android)
   - Scan QR code from terminal

### Development Commands

```bash
# Start development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on Web
npm run web

# Lint code
npm run lint

# Reset project (clears cache)
npm run reset-project
```

## 🎮 Game Controls

### In-Game
- **Steering**: Tap and drag left/right on screen to steer the car
- **Pause Button**: ⏸ button in bottom right (toggles to ▶ when paused)
- **Quit Button**: ✕ button to return to menu

### Menu Navigation
- **Play**: Start a new game
- **High Scores**: View top 10 scores
- **Credits**: See developer information
- **Back**: Return to previous screen

## 🎯 Game Levels

| Level | Name | Speed | Obstacles | Coins | Difficulty |
|-------|------|-------|-----------|-------|------------|
| 1 | Beginner | 0.1 | 5 | 8 | Easy 🟢 |
| 2 | Intermediate | 0.15 | 10 | 12 | Medium 🟡 |
| 3 | Advanced | 0.2 | 15 | 15 | Hard 🔴 |

## 📊 Scoring System

- **Time Survived**: Base points accumulated by staying alive
- **Coins Collected**: +100 points per coin
- **Level Completion**: Bonus points for completing difficult levels
- **Lives Remaining**: Bonus multiplier based on remaining lives

Example: Complete Level 3 with 2/3 lives remaining = High Score!

## 🎨 3D Elements

### Car Model
- Simple low-poly design for performance
- Realistic wheels and windows
- Color: Red (#ff6b6b)
- Smooth steering response

### Obstacles
Three types of obstacles randomly generated:
- **Cubes** (Dark Red): Standard obstacle
- **Spheres** (Dark Red): Rolling hazard
- **Pyramids** (Dark Red): Pointy challenge

All obstacles have:
- Rotating animation for visual effect
- Shadow beneath for depth perception
- Collision bounding boxes

### Collectibles
- **Coins**: Gold spinning coins with glow effect
- Auto-collection on proximity
- Visual feedback: Scale down and fade out

### Environment
- **Track**: Dark gray asphalt with yellow lane markers
- **Sky**: Blue gradient background
- **Lighting**: Ambient + Directional lights for realism
- **Camera**: Third-person perspective following car

## 💾 Data Persistence

### AsyncStorage Keys
- `game_high_scores`: Array of top 10 GameScore objects
- `game_last_level`: Last level played (number)
- `game_best_score`: Best score achieved (number)

### Score Data Structure
```typescript
interface GameScore {
  id: string;              // Unique ID
  playerName: string;      // Player name
  score: number;           // Total points
  level: number;           // Level completed
  timestamp: number;       // Date/time (ms)
  timeSurvived: number;   // Seconds survived
  coinsCollected: number; // Number of coins
}
```

## 🔧 Configuration

Edit `constants/gameConfig.ts` to customize:

```typescript
// Starting lives
START_LIVES: 3

// Points per coin
COIN_POINTS: 100

// Maximum score
MAX_SCORE: 999999

// Track width (for steering bounds)
TRACK_WIDTH: 5

// Level configurations
GAME_LEVELS: [
  // Customize difficulty, speeds, etc.
]
```

## 🐛 Troubleshooting

### Issue: 3D Objects Not Rendering
- **Solution**: Ensure Three.js is properly installed and expo-three is linked
- Try: `npm install three expo-three --save --legacy-peer-deps`

### Issue: Game Freezes During Collision
- **Solution**: Physics calculations may be expensive. Reduce obstacle/coin count in gameConfig.ts

### Issue: Poor Performance on Older Devices
- **Solutions**:
  1. Reduce track length in level config
  2. Decrease number of obstacles
  3. Lower camera resolution
  4. Use simpler collision detection (already using AABB)

### Issue: AsyncStorage Not Persisting Scores
- **Solution**: Ensure `expo-async-storage` is properly installed
- Check device storage permissions (Android)

### Issue: Audio Not Playing
- **Solution**: Audio hooks are set up but sound files need to be added
- Place audio files in `assets/sounds/`
- Load in game.tsx using `useAudio()` hook

## 📱 Platform-Specific Setup

### iOS
- Runs on iPhone 6s and later
- Supports iPad (landscape + portrait)
- Uses native gesture recognition

### Android
- Supports Android 7.0 (API 24) and later
- Optimized for various screen sizes
- Uses native touch events

### Web (Experimental)
- Limited 3D performance due to browser constraints
- Best on desktop browsers (Chrome, Firefox, Safari)
- Mobile web not fully optimized

## 🎮 Gameplay Tips

1. **Start Slow**: Learn the mechanics on Easy level first
2. **Anticipate Obstacles**: Obstacles spawn in patterns; learn to predict
3. **Collect Coins**: Prioritize coin collection for higher scores
4. **Smooth Steering**: Avoid jerky movements; use gradual touches
5. **Watch the Edges**: Lane markers show track boundaries
6. **Pause Strategically**: Use pause to plan ahead on hard levels

## 🔮 Future Enhancements

- [ ] Multiplayer racing
- [ ] Power-ups and special items
- [ ] Track variety and different environments
- [ ] Car customization
- [ ] Sound effects and background music
- [ ] Achievements and badges
- [ ] Daily challenges
- [ ] Online leaderboards
- [ ] Tutorial level
- [ ] Settings menu (difficulty, sound, etc.)

## 📜 License

This project is part of the Universidad de Pontificia Bolivariana - Aplicaciones Móviles coursework.

Developed by: **Samuel Pérez** © 2025

## 🙏 Credits

Built with:
- **Expo & React Native** - Cross-platform development
- **Three.js** - 3D graphics
- **React Three Fiber** - React integration for Three.js
- **React Navigation** - Screen navigation
- **AsyncStorage** - Local persistence

Special thanks to the React Native and Expo communities!

## 📞 Support

For issues or questions:
1. Check the Troubleshooting section
2. Review the code comments
3. Check Expo documentation: https://docs.expo.dev/
4. React Three Fiber docs: https://docs.pmnd.rs/react-three-fiber/

---

**Happy Racing! 🏁**

Enjoy SPEED RACE and may your scores be high! 🚀

