# 🚀 Speed Race - Developer Setup Guide

Complete instructions for setting up the Speed Race game development environment.

## 📋 Prerequisites

Before you start, ensure you have:

- **Node.js** 16.0.0 or higher ([Download](https://nodejs.org/))
- **npm** 7.0.0 or higher (comes with Node.js)
- **Expo CLI** (`npm install -g expo-cli`)
- **Git** (optional, for version control)

### For iOS Development
- **macOS** 11 or later
- **Xcode** 13 or later from App Store
- **Xcode Command Line Tools**: `xcode-select --install`
- **CocoaPods** (included with Xcode)

### For Android Development
- **Android Studio** ([Download](https://developer.android.com/studio))
- **Android SDK** 21 or higher
- **Java Development Kit (JDK)** 11 or higher
- **ANDROID_HOME** environment variable set

### For Web Development
- Any modern browser (Chrome, Firefox, Safari, Edge)

## 🛠️ Installation Steps

### Step 1: Navigate to Project Directory

```bash
cd /path/to/app_final_hibrida
```

### Step 2: Install Node Dependencies

```bash
npm install
```

If you encounter peer dependency conflicts:

```bash
npm install --legacy-peer-deps
```

### Step 3: Verify Installation

Check that all key packages are installed:

```bash
npm list expo expo-router expo-av @react-three/fiber three
```

You should see version numbers for each package (no errors).

### Step 4: Clear Cache (Recommended)

```bash
npm run reset-project
```

This clears Expo cache and Metro bundler cache.

## 🍎 iOS Development Setup

### 1. Install iOS Dependencies

```bash
npx expo prebuild --platform ios
```

This generates the native iOS project.

### 2. Install CocoaPods

```bash
cd ios
pod install
cd ..
```

### 3. Open iOS Project

```bash
xcode-select --install
open ios/racing.xcworkspace
```

### 4. Configure Xcode

1. Select "racing" project in Xcode
2. Go to Signing & Capabilities
3. Set Team to your Apple ID or leave as "None" for local development
4. Set Bundle Identifier (e.g., `com.yourusername.speedrace`)

### 5. Run on iOS Simulator

```bash
npm run ios
```

Or directly from Xcode:
- Select `racing` scheme
- Select iOS Simulator target
- Press Play button (⌘R)

### 6. Run on Physical iPhone

```bash
# Create production build
npm run ios -- --device

# Or use Xcode
# Select "racing" scheme
# Select your iPhone device
# Press Play button
```

## 🤖 Android Development Setup

### 1. Install Android Dependencies

```bash
npx expo prebuild --platform android
```

### 2. Setup Android Studio

1. Open Android Studio
2. Create or select an Android Virtual Device (AVD):
   - **API Level**: 30 or higher
   - **CPU**: x86_64 (recommended)
   - **RAM**: 2-4 GB
   - **Storage**: 2-4 GB

### 3. Run on Android Emulator

```bash
# Start emulator (if not already running)
emulator -avd YourAVDName &

# Start the development server
npm start
```

Then press `a` in the terminal.

### 4. Run on Physical Android Device

1. Enable Developer Mode:
   - Go to Settings → About Phone
   - Tap Build Number 7 times
   - Go to Settings → Developer Options
   - Enable USB Debugging

2. Connect device via USB

3. Run:
   ```bash
   npm run android
   ```

## 🌐 Web Development Setup

### 1. Start Development Server

```bash
npm run web
```

This automatically opens `http://localhost:19006` in your default browser.

### 2. Debugging

- Open Browser DevTools (F12)
- Use React DevTools for component inspection
- Check Console for errors

### 3. Build for Production

```bash
npm run build:web
```

Outputs to `web-build/` directory.

## 📱 Expo Go (Easiest Option)

For quick testing without native builds:

### 1. Install Expo Go

- **iOS**: Download from App Store
- **Android**: Download from Google Play

### 2. Start Development Server

```bash
npm start
```

You'll see a QR code in the terminal.

### 3. Connect Device

- Scan QR code with Expo Go (built-in camera)
- Or manually paste the URL in Expo Go

## 🔧 Configuration

### app.json

Key settings for your project:

```json
{
  "expo": {
    "name": "racing",
    "slug": "racing",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/images/icon.png",
    "splash": {
      "image": "./assets/images/splash-icon.png"
    }
  }
}
```

Customize:
- `name`: Your app name
- `icon`: App icon (1024x1024 minimum)
- `splash`: Splash screen image
- `version`: Semantic versioning

### Environment Variables

Create `.env.local`:

```bash
# Optional: Add environment-specific settings
EXPO_PUBLIC_API_URL=http://localhost:3000
EXPO_PUBLIC_ENV=development
```

Access in code:

```typescript
const apiUrl = process.env.EXPO_PUBLIC_API_URL;
```

## 🐛 Troubleshooting

### Error: "expo: command not found"

Install globally:

```bash
npm install -g expo-cli
```

### Error: "Cannot find module 'expo-router'"

Reinstall dependencies:

```bash
rm -rf node_modules package-lock.json
npm install
```

### Error: "Port 8081 already in use"

Kill the process:

```bash
# macOS/Linux
lsof -i :8081 | grep LISTEN | awk '{print $2}' | xargs kill -9

# Windows
netstat -ano | findstr :8081
taskkill /PID <PID> /F
```

### Error: "No simulator available"

For iOS:

```bash
# List available simulators
xcrun simctl list devices

# Create new simulator
xcrun simctl create "iPhone 15 Pro" com.apple.CoreSimulator.SimDeviceType.iPhone-15-Pro com.apple.CoreSimulator.SimRuntime.iOS-17-0
```

For Android:

1. Open Android Studio
2. Tools → Device Manager
3. Create new Virtual Device
4. Launch the device before running the app

### 3D Graphics Not Rendering

Ensure Three.js is compatible:

```bash
npm list three react-three-fiber expo-three

# Should show compatible versions
```

If issues persist:

```bash
npm install three@latest react-three-fiber@latest --legacy-peer-deps
```

### Performance Issues

1. **Reduce obstacles**:
   ```typescript
   // In constants/gameConfig.ts
   obstacleCount: 5  // Reduce from 15
   ```

2. **Lower graphics quality**:
   - Reduce shadow resolution
   - Lower geometry complexity

3. **Profile performance**:
   ```bash
   # Enable React DevTools Profiler
   npm start -- --dev-client
   ```

## 📊 Debugging

### React DevTools

```bash
npm start -- --dev-client
```

Then in your app, shake device or press Ctrl+M (Android) / Cmd+D (iOS).

### Console Logging

View logs in terminal:

```bash
npm start
```

Or in Xcode:
- Product → Scheme → Edit Scheme
- Run → Console

### Network Debugging

Use Charles Proxy or Proxyman to inspect network traffic:

1. Install Charles Proxy
2. Set device proxy to point to Charles
3. View all network requests in Charles

## 🚀 First Build

### iOS

```bash
# Create iOS project
npx expo prebuild --platform ios --clean

# Build for simulator
npm run ios

# Build for device
npm run ios -- --device
```

### Android

```bash
# Create Android project
npx expo prebuild --platform android --clean

# Build for emulator
npm run android
```

## 📦 Building for Release

### iOS Release Build

```bash
# Create production build
npx eas build --platform ios --profile release

# Or local build
xcodebuild -workspace ios/racing.xcworkspace -scheme racing -configuration Release
```

### Android Release Build

```bash
# Create production build
npx eas build --platform android --profile release

# Or local build
cd android
./gradlew assembleRelease
cd ..
```

## 🔐 Security Checklist

- [ ] Sensitive data stored securely (not in code)
- [ ] API keys in environment variables
- [ ] AsyncStorage data encrypted if needed
- [ ] HTTPS for all network requests
- [ ] Input validation on all forms
- [ ] Remove debug logging in production

## 📈 Performance Optimization

1. **Code Splitting**:
   ```typescript
   const GameScene = lazy(() => import('./GameScene'));
   ```

2. **Memoization**:
   ```typescript
   const MemoComponent = React.memo(Component);
   ```

3. **Image Optimization**:
   - Use appropriate size for icons (1024x1024 max)
   - Use WebP format when possible

4. **Bundle Analysis**:
   ```bash
   npx expo build:web --profile preview
   ```

## 📚 Learning Resources

- **Expo Documentation**: https://docs.expo.dev/
- **React Native**: https://reactnative.dev/
- **Three.js**: https://threejs.org/
- **React Three Fiber**: https://docs.pmnd.rs/react-three-fiber/
- **React Navigation**: https://reactnavigation.org/

## ✅ Verification Checklist

After setup, verify:

- [ ] `npm install` completed without errors
- [ ] `npm start` runs successfully
- [ ] App loads in Expo Go on phone
- [ ] 3D graphics render properly
- [ ] Navigation between screens works
- [ ] High scores persist after app close
- [ ] Game is playable for full level

## 🎉 You're Ready!

Your development environment is now set up. Start building and testing!

```bash
npm start
```

Happy coding! 🚀

