# ⚡ Speed Race - Quick Start Guide

Get the game running in 5 minutes!

## 📥 Quick Installation

```bash
# 1. Navigate to project
cd /path/to/app_final_hibrida

# 2. Install dependencies
npm install

# 3. Start the game
npm start
```

## 🎮 Quick Launch Options

### Option A: Expo Go (Fastest - Recommended for Testing)
```bash
npm start

# Then:
# - Scan QR code with Expo Go app
# - Or type the URL into Expo Go
```

**Install Expo Go:**
- iOS: App Store → Search "Expo Go"
- Android: Google Play → Search "Expo Go"

### Option B: iOS Simulator
```bash
npm run ios
```

### Option C: Android Emulator
```bash
# Start emulator first, then:
npm run android
```

### Option D: Web Browser
```bash
npm run web
```

## 🏎️ First Game Tips

1. **Home Screen**: Shows best score and level options
2. **Play Button**: Starts Easy level
3. **Controls**: 
   - Swipe LEFT/RIGHT to steer
   - Pause button (⏸) in bottom right
   - Quit button (✕) to exit
4. **Collect coins** for bonus points!
5. **Avoid obstacles** or lose a life

## 🎯 Objective

- Avoid obstacles (red shapes)
- Collect coins (gold circles)
- Survive as long as possible
- Beat your high score!

## 📱 File Structure (Key Files)

```
app/
  ├── index.tsx          → Game entry point
  ├── splash.tsx         → Intro screen
  ├── home.tsx           → Main menu
  ├── game.tsx           → Gameplay
  ├── highscores.tsx     → Score leaderboard
  └── credits.tsx        → Credits

components/3d/
  ├── Car.tsx            → Player car
  ├── Obstacle.tsx       → Obstacles
  ├── Coin.tsx           → Coins
  └── GameScene.tsx      → Main 3D scene

constants/
  └── gameConfig.ts      → Game settings
```

## 🔧 Common Commands

```bash
# Restart dev server
npm start

# Clear cache and rebuild
npm run reset-project

# Check for errors
npm run lint

# Stop server
Ctrl + C
```

## ❓ Troubleshooting Quick Fixes

| Issue | Fix |
|-------|-----|
| Port 8081 in use | `npm start` → press `c` to clear and restart |
| Simulator won't start | Ensure Xcode is installed |
| Android emulator frozen | Close and restart Android Studio |
| 3D not rendering | Try `npm install --legacy-peer-deps` |
| Slow performance | Reduce obstacles in `constants/gameConfig.ts` |

## 📊 Game Levels

| Level | Speed | Difficulty | Obstacles | Coins |
|-------|-------|-----------|-----------|-------|
| 1 | Slow 🟢 | Easy | 5 | 8 |
| 2 | Medium 🟡 | Medium | 10 | 12 |
| 3 | Fast 🔴 | Hard | 15 | 15 |

## 🎨 Customize Game

Edit `constants/gameConfig.ts`:

```typescript
export const GAME_LEVELS: GameLevel[] = [
  {
    id: 1,
    name: 'Beginner',
    speed: 0.1,          // ← Adjust speed
    obstacleCount: 5,    // ← Adjust obstacles
    coinCount: 8,        // ← Adjust coins
    trackLength: 100,    // ← Adjust track length
    difficulty: 'easy',
  },
  // ... more levels
];
```

## 🎵 Add Sounds (Optional)

1. Add audio files to `assets/sounds/`
2. Import in `app/game.tsx`:

```typescript
import { useAudio } from '@/hooks/useAudio';

// In component:
const { loadSound, playSound } = useAudio();

// Load sound
await loadSound(require('@/assets/sounds/coin.mp3'), 'coin');

// Play on coin collect
onCollectCoin={() => {
  playSound('coin');
  collectCoin();
}}
```

## 📈 Performance Tips

1. **Reduce obstacles** if game lags
2. **Close other apps** on test device
3. **Use newer devices** for better 3D performance
4. **Test on both platforms** before release

## 🚀 Next Steps

1. **Read GAME_README.md** for full documentation
2. **Read SETUP.md** for detailed setup instructions
3. **Explore the code** in `components/3d/` and `app/`
4. **Customize** colors, speeds, and levels
5. **Deploy** to app stores when ready

## 🆘 Need Help?

```bash
# View all available scripts
npm run

# Check package versions
npm list

# See Expo documentation
# https://docs.expo.dev/

# See React Three Fiber docs
# https://docs.pmnd.rs/react-three-fiber/
```

## ✨ You're All Set!

Your Speed Race game is ready. Launch it now:

```bash
npm start
```

Then enjoy the racing! 🏁

---

**Pro Tips:**
- 🎮 Start on Easy level to learn controls
- 💰 Prioritize coin collection for points
- ⏸ Use pause to plan ahead on Hard level
- 🏆 Challenge yourself to beat your high score!

Happy racing! 🏎️💨

