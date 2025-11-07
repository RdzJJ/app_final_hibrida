# 🏎️ SPEED RACE - START HERE

Welcome! This is your 3D racing game built entirely with React Native, Expo, and Three.js.

## 🚀 Quick Start (Choose Your Path)

### ⚡ **Fastest Path (5 minutes)**
👉 **Read this first**: [QUICKSTART.md](./QUICKSTART.md)

```bash
npm install
npm start
```

### 📚 **Want Full Details?**
👉 **Complete guide**: [GAME_README.md](./GAME_README.md)

### 🛠️ **Setting Up Development Environment?**
👉 **Setup guide**: [SETUP.md](./SETUP.md)

### ✅ **Need Requirements Verification?**
👉 **Checklist**: [REQUIREMENTS_CHECKLIST.md](./REQUIREMENTS_CHECKLIST.md)

### 📋 **Project Overview?**
👉 **Summary**: [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)

---

## 📁 What's in This Project?

```
📱 A complete 3D racing game for iOS & Android
├── 🎮 Gameplay: Avoid obstacles, collect coins, beat your score
├── 🎨 3D Graphics: Built with Three.js & React Three Fiber
├── 📊 Leaderboard: High scores persisted locally
├── 🎯 3 Difficulty Levels: Easy → Medium → Hard
└── 📱 Cross-Platform: Works on iOS, Android, and Web
```

---

## 🎮 How to Play

1. **Tap PLAY** on the home screen
2. **Swipe left/right** to steer your car
3. **Collect coins** 🪙 for bonus points
4. **Avoid obstacles** 🚧 or lose a life
5. **Survive as long as possible** ⏱️ to earn points
6. **Beat your high score** 🏆 on the leaderboard

---

## 📋 File Quick Reference

| Purpose | File | Read When |
|---------|------|-----------|
| 🚀 Get running NOW | [QUICKSTART.md](./QUICKSTART.md) | First time |
| 📚 Full documentation | [GAME_README.md](./GAME_README.md) | Want details |
| 🛠️ Setup troubleshooting | [SETUP.md](./SETUP.md) | Having issues |
| ✅ All requirements met? | [REQUIREMENTS_CHECKLIST.md](./REQUIREMENTS_CHECKLIST.md) | Need verification |
| 📊 Project overview | [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) | Technical overview |

---

## 🎯 Key Features

✨ **Splash Screen**
- Animated intro with loading bar
- Auto-transitions to game

🏠 **Home Menu**
- Play button for new game
- High scores leaderboard
- Credits with developer info
- Beautiful dark theme

🎮 **3D Game**
- Real-time 3D graphics with Three.js
- Touch/swipe steering controls
- Procedurally generated obstacles
- Coin collection system
- Pause functionality

📊 **High Scores**
- Top 10 leaderboard
- Persistent storage
- Sorted by points

---

## 💻 Tech Stack

```
Frontend:           React Native + Expo 54
Navigation:         React Navigation + Expo Router
3D Graphics:        Three.js + React Three Fiber
State Management:   React Hooks
Data Persistence:   AsyncStorage
Animations:         React Native Animated
Language:           TypeScript
Audio:              expo-av (ready for sounds)
```

---

## ⚡ One-Minute Setup

```bash
# 1. Install dependencies
npm install

# 2. Start the game
npm start

# 3. Choose platform:
# iOS:     Press 'i'
# Android: Press 'a'
# Expo Go: Scan QR code
```

**That's it!** Your game is running. 🎉

---

## 📱 Running on Your Device

### Using Expo Go (Easiest)
1. Download Expo Go app (App Store or Google Play)
2. Run `npm start`
3. Scan QR code

### On iOS Simulator
```bash
npm run ios
```

### On Android Emulator
```bash
npm run android
```

### On Physical Device
1. Connect device via USB
2. Install Expo Go app
3. Scan QR code from `npm start`

---

## 🎮 Game Controls

| Action | Control |
|--------|---------|
| Steer Left | Swipe/Tap Left |
| Steer Right | Swipe/Tap Right |
| Pause Game | Press ⏸ Button |
| Quit to Menu | Press ✕ Button |

---

## 📊 Difficulty Levels

| Level | Name | Speed | Obstacles | Coins |
|-------|------|-------|-----------|-------|
| 1️⃣ | Beginner 🟢 | Slow | 5 | 8 |
| 2️⃣ | Intermediate 🟡 | Medium | 10 | 12 |
| 3️⃣ | Advanced 🔴 | Fast | 15 | 15 |

---

## 🎯 Gameplay Tips

1. **Start Easy** - Learn controls on level 1
2. **Collect Coins** - Get bonus points (100 each)
3. **Avoid Center** - Stay near lane edges to dodge obstacles
4. **Use Pause** - Plan your moves on hard levels
5. **Watch Lane Markers** - Yellow lines show track bounds

---

## 📚 Documentation Structure

```
📖 START_HERE.md          ← You are here
│
├─ 🚀 QUICKSTART.md        (5-minute setup)
├─ 🛠️  SETUP.md             (detailed setup + troubleshooting)
├─ 📚 GAME_README.md        (complete documentation)
├─ 📊 PROJECT_SUMMARY.md    (technical architecture)
└─ ✅ REQUIREMENTS_CHECKLIST.md (requirements verification)
```

---

## 🆘 Troubleshooting Quick Links

| Issue | Solution |
|-------|----------|
| Port in use | See SETUP.md → Troubleshooting |
| 3D not rendering | See GAME_README.md → Troubleshooting |
| Slow performance | See PROJECT_SUMMARY.md → Performance |
| AsyncStorage not working | See GAME_README.md → Troubleshooting |
| Can't connect to device | See SETUP.md → Device Setup |

---

## 🚀 Next Steps

### First Time?
1. Read [QUICKSTART.md](./QUICKSTART.md) (5 minutes)
2. Run `npm install && npm start`
3. Play the game on your device

### Want to Customize?
1. Read [GAME_README.md](./GAME_README.md) → Customization section
2. Edit `constants/gameConfig.ts`
3. Hot reload will apply changes

### Need to Deploy?
1. Read [SETUP.md](./SETUP.md) → Building for Release
2. Create app store accounts
3. Follow deployment steps

### Having Issues?
1. Check relevant troubleshooting section
2. See [SETUP.md](./SETUP.md) → Troubleshooting
3. Check console logs in terminal

---

## 📁 Project Structure Quick Overview

```
app/                    ← App screens
├─ index.tsx           (Splash entry)
├─ splash.tsx          (Intro screen)
├─ home.tsx            (Main menu)
├─ game.tsx            (Gameplay)
├─ highscores.tsx      (Leaderboard)
└─ credits.tsx         (Credits)

components/
├─ 3d/                 (3D Game objects)
│  ├─ Car.tsx          (Player car model)
│  ├─ Obstacle.tsx     (Obstacles)
│  ├─ Coin.tsx         (Collectibles)
│  └─ GameScene.tsx    (Main 3D scene)
├─ GameHUD.tsx         (HUD/UI overlay)
└─ (other components)

hooks/                  ← Custom React hooks
├─ useGameState.ts     (Game state management)
└─ useAudio.ts         (Audio handling)

utils/                  ← Utility functions
├─ storage.ts          (AsyncStorage API)
└─ physics.ts          (Collision detection)

constants/              ← Configuration
└─ gameConfig.ts       (Game settings)

types/                  ← TypeScript types
└─ index.ts
```

---

## 🎨 Customization Examples

### Change Game Speed
```typescript
// constants/gameConfig.ts
speed: 0.1  // Change to 0.2 for faster
```

### Adjust Difficulty
```typescript
obstacleCount: 5  // Add more obstacles
coinCount: 8      // Add more coins
```

### Change Colors
```typescript
// constants/gameConfig.ts
car: '#ff6b6b'    // Change car color
coin: '#ffd666'   // Change coin color
```

See [GAME_README.md](./GAME_README.md) for more customization examples.

---

## 💡 Pro Tips

- **First Run**: Expect 2-4 second load time as Three.js initializes
- **Performance**: If lagging, reduce obstacle count in config
- **Multiple Levels**: Complete level to unlock next difficulty
- **Best Scores**: Collect coins AND survive long for highest score
- **Sound**: Add your own audio files to `assets/sounds/` (infrastructure ready)

---

## 📞 Getting Help

1. **Quick Answer?** → [QUICKSTART.md](./QUICKSTART.md)
2. **Technical Question?** → [GAME_README.md](./GAME_README.md)
3. **Setup Problem?** → [SETUP.md](./SETUP.md)
4. **Need Details?** → [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)

---

## 🎉 You're Ready!

Everything is set up and ready to go. Just run:

```bash
npm start
```

Then start playing! 🏁

---

## 📄 More Information

- **Full Docs**: [GAME_README.md](./GAME_README.md)
- **Setup Guide**: [SETUP.md](./SETUP.md)
- **Quick Start**: [QUICKSTART.md](./QUICKSTART.md)
- **Requirements**: [REQUIREMENTS_CHECKLIST.md](./REQUIREMENTS_CHECKLIST.md)
- **Architecture**: [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)

---

**Status**: ✅ **READY TO PLAY**

Enjoy Speed Race! 🏎️💨

**Developed by**: Samuel Pérez © 2025
**Platform**: iOS • Android • Web
**Engine**: React Native • Expo • Three.js

