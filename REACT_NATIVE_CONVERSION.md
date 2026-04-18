# AcoustiAI React Native Conversion Guide

## 📱 Project Overview
This document provides complete instructions for converting the AcoustiAI web app to React Native using Expo.

## 🗂️ New Project Structure
```
AcoustiAI-ReactNative/
├── app.json
├── package.json
├── App.js
├── .env.example
├── babel.config.js
├── tsconfig.json (optional)
├── src/
│   ├── navigation/
│   │   ├── RootNavigator.js
│   │   └── BottomTabNavigator.js
│   ├── screens/
│   │   ├── Landing/
│   │   │   ├── Landing.js
│   │   │   └── LandingHero.js
│   │   ├── Dashboard/
│   │   │   └── Dashboard.js
│   │   ├── Technician/
│   │   │   └── Technician.js
│   │   ├── Logs/
│   │   │   └── Logs.js
│   │   └── About/
│   │       └── About.js
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── LiveWaveformGraph.js
│   │   ├── AIIntelligencePanel.js
│   │   ├── AIAgentPanel.js
│   │   ├── DigitalTwin.js
│   │   ├── EventTicker.js
│   │   ├── CriticalAlertModal.js
│   │   └── common/
│   │       ├── Button.js
│   │       ├── Card.js
│   │       └── Badge.js
│   ├── context/
│   │   └── SimulationContext.js
│   ├── styles/
│   │   ├── colors.js
│   │   ├── typography.js
│   │   └── spacing.js
│   ├── utils/
│   │   ├── animations.js
│   │   ├── chartConfig.js
│   │   └── constants.js
│   └── assets/
│       └── icons/
├── eas.json
└── app.config.js
```

## 🚀 Installation Steps

### Step 1: Create New Expo Project
```bash
npx create-expo-app AcoustiAI-ReactNative
cd AcoustiAI-ReactNative
```

### Step 2: Install Dependencies
```bash
npm install \
  expo expo-router expo-status-bar \
  react-native react-native-safe-area-context \
  @react-navigation/native @react-navigation/bottom-tabs @react-navigation/native-stack \
  react-native-screens react-native-gesture-handler \
  react-native-reanimated \
  react-native-chart-kit \
  react-native-svg \
  react-native-vector-icons \
  expo-vector-icons \
  nativewind \
  tailwindcss \
  tweetnacl

npm install --save-dev @types/react-native typescript babel-plugin-nativewind
```

### Step 3: Configure Project Files
The converted files below should be copied to the new project.

### Step 4: Start Development
```bash
npx expo start
# Press 'i' for iOS simulator or 'a' for Android emulator
```

## 📦 Key Library Replacements

| Web Library | React Native | Why |
|-------------|--------------|-----|
| react-router-dom | @react-navigation/native | Mobile-optimized navigation |
| Tailwind CSS | NativeWind + StyleSheet | Mobile styling approach |
| Recharts | react-native-chart-kit | React Native compatible charts |
| Framer Motion | react-native-reanimated | Mobile smooth animations |
| lucide-react | expo-vector-icons | Mobile icon support |
| HTML elements | React Native components | Mobile components (View, Text, etc) |

## 🔧 Major Changes

### 1. Component Structure
- All HTML elements converted to React Native components
- View → Container/Layout
- Text → Text component
- Div/Section → ScrollView/View
- Button → Pressable

### 2. Styling
- Inline styles converted to NativeWind & React Native StyleSheet
- Flexbox used consistently (same as web)
- Colors use the same design tokens
- Responsive design via Dimensions API

### 3. Navigation
- React Router → React Navigation (Bottom Tab + Native Stack)
- Mobile-optimized navigation drawer instead of top navbar
- Touch-friendly buttons and spacing

### 4. Animations
- Framer Motion → React Native Reanimated
- Smooth 60fps animations
- Gesture-driven interactions

### 5. Business Logic
- All API calls unchanged
- SimulationContext preserved
- Event emitters work the same

## 📱 Platform-Specific Notes

### iOS
- Use Safe Area (SafeAreaView) for notch handling
- Vector icons auto-linked
- Test on iPhone 14+

### Android
- Use SafeAreaView for status bar
- Test on Android 11+
- Ensure vector icon linking

## ⚙️ Configuration

### app.json
Update with your app name, description, and icons.

### babel.config.js
Includes NativeWind plugin for Tailwind integration.

### package.json
All dependencies pinned for consistency.

## 🎯 Testing Checklist

- [ ] Navigation works on both tabs
- [ ] Animations smooth at 60fps
- [ ] Live waveform graph renders
- [ ] Digital twin visualization animates
- [ ] Charts display correctly
- [ ] Modal overlays work
- [ ] Event ticker scrolls
- [ ] Icons display
- [ ] Colors match design tokens
- [ ] Safe area respected on notch devices

## 🚨 Common Issues & Solutions

### Issue: Charts not rendering
- Ensure react-native-svg is installed
- Check chart dimensions (use screenWidth hook)

### Issue: Animations laggy
- Use useSharedValue from Reanimated
- Use worklet directive for animations
- Avoid too many simultaneous animations

### Issue: Vector icons not showing
- Run: `npx expo-vector-icons@latest install`
- Verify icon font names in expo-vector-icons docs

### Issue: Navigation not working
- Ensure NavigationContainer wraps root
- Check linking configuration
- Test on actual device/emulator

## 📚 Additional Resources
- [React Navigation Docs](https://reactnavigation.org/)
- [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)
- [NativeWind](https://www.nativewind.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [react-native-chart-kit](https://github.com/indiespirit/react-native-chart-kit)
