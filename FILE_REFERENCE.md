# 📋 Complete File Reference & Quick Navigation

## 🗂️ Project Structure at a Glance

```
AcoustiAI-ReactNative/
│
├─ 📄 Configuration Files
│  ├─ App.js
│  ├─ app.json
│  ├─ package.json
│  ├─ babel.config.js
│  ├─ tsconfig.json
│  ├─ tailwind.config.js
│  └─ .env.example
│
├─ 📱 Screens (5)
│  └─ src/screens/
│     ├─ Landing/Landing.js
│     ├─ Dashboard/Dashboard.js
│     ├─ Technician/Technician.js
│     ├─ Logs/Logs.js
│     └─ About/About.js
│
├─ 🧩 Components (11)
│  └─ src/components/
│     ├─ common/
│     │  ├─ Button.js
│     │  ├─ Card.js
│     │  └─ Badge.js
│     ├─ LiveWaveformGraph.js
│     ├─ DigitalTwin.js
│     ├─ AIIntelligencePanel.js
│     ├─ AIAgentPanel.js
│     ├─ EventTicker.js
│     └─ CriticalAlertModal.js
│
├─ 🧭 Navigation (1)
│  └─ src/navigation/
│     └─ RootNavigator.js
│
├─ 💾 State Management (1)
│  └─ src/context/
│     └─ SimulationContext.js
│
├─ 🎨 Styling & Utils (5)
│  └─ src/
│     ├─ styles/
│     │  ├─ colors.js
│     │  └─ typography.js
│     └─ utils/
│        ├─ constants.js
│        ├─ animations.js
│        └─ chartConfig.js
│
└─ 📖 Documentation (6)
   ├─ README.md
   ├─ QUICK_START.md
   ├─ MIGRATION_GUIDE.md
   ├─ LIBRARY_REPLACEMENTS.md
   ├─ CONVERSION_CHECKLIST.md
   └─ REACT_NATIVE_CONVERSION.md
```

## 📖 Documentation Guide

### Start Here 👇
| File | Purpose | Read Time | When to Read |
|------|---------|-----------|--------------|
| **README.md** | Project overview & features | 5 min | First thing |
| **QUICK_START.md** | Setup & running the app | 10 min | Before running app |
| **CONVERSION_CHECKLIST.md** | Implementation guide | 15 min | Before developing |

### Reference Guides
| File | Purpose | Read Time | When to Read |
|------|---------|-----------|--------------|
| **MIGRATION_GUIDE.md** | Web→Mobile comparison | 20 min | When confused about differences |
| **LIBRARY_REPLACEMENTS.md** | Library conversion reference | 25 min | When needing specific library help |
| **REACT_NATIVE_CONVERSION.md** | General overview | 10 min | For high-level understanding |

## 🚀 Getting Started (Order of Operations)

```
1. Read README.md (understand the project)
   ↓
2. Follow QUICK_START.md (install & run)
   ↓
3. Review CONVERSION_CHECKLIST.md (feature map)
   ↓
4. Start coding! (modify as needed)
   ↓
5. Reference LIBRARY_REPLACEMENTS.md (if stuck)
```

## 📂 File Purposes

### Configuration Files

**App.js**
- Root component
- Sets up providers and navigation
- Entry point for the app
- ~50 lines

**app.json**
- Expo configuration
- App name, icons, splash screen
- Android/iOS specific settings
- Permissions configuration

**package.json**
- 56 npm dependencies
- Scripts (start, build)
- Version information
- Metadata

**babel.config.js**
- NativeWind plugin
- Reanimated plugin
- Development configuration

**tsconfig.json**
- TypeScript configuration
- Path aliases
- Module resolution
- Type checking

**tailwind.config.js**
- Tailwind theme customization
- Custom colors (design tokens)
- Typography extensions

**.env.example**
- Environment variable template
- API configuration
- Feature flags
- Thresholds

### Screen Components

**Landing.js** (~400 lines)
- Hero section
- Feature showcase
- AI pipeline visualization
- Business impact section
- CTA buttons

**Dashboard.js** (~300 lines)
- Live monitoring interface
- Waveform chart
- AI intelligence panel
- Digital twin
- Event ticker
- Control buttons

**Technician.js** (~150 lines)
- Task list
- Machine health summary
- Recommended actions
- Status indicators

**Logs.js** (~150 lines)
- Event history
- Severity filtering
- Statistics
- Timestamped entries

**About.js** (~200 lines)
- Project information
- Technology stack
- Team info
- Links to resources

### Reusable Components

**LiveWaveformGraph.js** (~200 lines)
- LineChart visualization
- Real-time data update
- Score bar
- Listening status

**DigitalTwin.js** (~300 lines)
- Animated machine visualization
- Rotating elements
- Metrics display (vibration, temp, RPM, load)
- Status indicators

**AIIntelligencePanel.js** (~250 lines)
- Prediction display
- Confidence visualization
- Risk level indicator
- Score information

**AIAgentPanel.js** (~100 lines)
- AI decision display
- Recommendations
- Confidence level

**EventTicker.js** (~200 lines)
- FlatList event display
- Real-time updates
- Status indicators
- Scrollable interface

**CriticalAlertModal.js** (~250 lines)
- Modal overlay
- Animated icon
- Status items
- Action buttons
- Dismiss functionality

### Utility Components

**Button.js** (~100 lines)
- Reusable button component
- 4 variants (primary, secondary, danger, warning)
- 3 sizes (sm, md, lg)
- Loading states

**Card.js** (~80 lines)
- Content container
- 3 variants (default, elevated, critical)
- Title support
- Flexible content

**Badge.js** (~100 lines)
- Status indicator
- 4 variants (success, warning, error, info)
- 3 sizes (sm, md, lg)

### Navigation

**RootNavigator.js** (~150 lines)
- Bottom tab navigator
- Stack navigators for each tab
- Screen configuration
- Icon setup
- Tab styling

### State Management

**SimulationContext.js** (~350 lines)
- Global state provider
- Demo mode logic
- Waveform generation
- Anomaly detection
- Event tracking
- Alert management
- useSimulation hook

### Styling & Utils

**colors.js** (~50 lines)
- COLORS object (design tokens)
- Neon colors (5)
- Surface colors (5)
- Text colors (6)
- Status colors

**typography.js** (~50 lines)
- TYPOGRAPHY object
- 7 font scales
- Monospace fonts
- Consistent sizing

**constants.js** (~100 lines)
- NAV_LINKS
- MODE_COLORS
- RISK_CONFIG
- STATUS_STYLE
- TWIN_CONFIG

**animations.js** (~50 lines)
- Animation helper functions
- Reanimated hooks
- Shared value setup

**chartConfig.js** (~50 lines)
- Chart configuration
- Color schemes
- Dimension helpers

## 🎯 Quick Reference: What to Edit

### Change App Name
→ `app.json` - `"name"` field

### Change Colors
→ `src/styles/colors.js` - Edit COLORS object

### Add New Screen
→ Create in `src/screens/` and add to `RootNavigator.js`

### Add New Component
→ Create in `src/components/` and import where needed

### Change API Endpoint
→ `.env` - Edit `API_URL`

### Customize Theme
→ `tailwind.config.js` or `src/styles/colors.js`

### Add Animation
→ `src/utils/animations.js` or add inline

## 🔍 How to Find Things

### Need to...
- **Navigate screens?** → Check `RootNavigator.js`
- **Change styling?** → Check `colors.js` and `typography.js`
- **Add state?** → Check `SimulationContext.js`
- **Modify buttons?** → Check `components/common/Button.js`
- **Update chart?** → Check `utils/chartConfig.js`
- **Add animation?** → Check `utils/animations.js` or use Reanimated
- **Create new screen?** → Copy `screens/Landing/` structure

## 📊 File Statistics

| Category | Files | LOC | Purpose |
|----------|-------|-----|---------|
| Screens | 5 | 1,200 | Main UI screens |
| Components | 11 | 1,500 | Reusable UI elements |
| Context | 1 | 350 | State management |
| Utils | 5 | 200 | Helper functions |
| Config | 7 | 150 | App configuration |
| Docs | 6 | 2,000+ | Documentation |
| **Total** | **35** | **3,500+** | **Complete app** |

## 🚀 Build Paths

### Development
```
npm install
npx expo start
→ Choose iOS (i) or Android (a)
```

### Production
```
eas build --platform ios
eas build --platform android
eas build  # Both
```

## 📱 Testing Paths

### Feature Testing
1. **Navigation** - Tap all tabs in `RootNavigator`
2. **Dashboard** - Run demo mode, check animations
3. **Charts** - Verify `LiveWaveformGraph` renders
4. **Alerts** - Check `CriticalAlertModal` display
5. **Lists** - Scroll `EventTicker` FlatList

### Performance Testing
- Use React Native Debugger
- Profile animations with Reanimated DevTools
- Check memory in Xcode/Android Studio

## 🆘 Troubleshooting Paths

| Issue | Solution | File |
|-------|----------|------|
| App won't start | Check README or QUICK_START | `README.md` |
| Chart blank | Check data format | `LIBRARY_REPLACEMENTS.md` |
| Icons missing | Reinstall icons | `QUICK_START.md` |
| Styling wrong | Check COLORS | `src/styles/colors.js` |
| Navigation broken | Check RootNavigator | `src/navigation/RootNavigator.js` |
| State not updating | Check SimulationContext | `src/context/SimulationContext.js` |

## 💡 Pro Tips

1. **Use NativeWind Classes** - Already configured in app.json
2. **Reuse Components** - Button, Card, Badge in every screen
3. **Update Colors Centrally** - All colors in colors.js
4. **Test on Device** - Simulator can be slow
5. **Use DevTools** - Press 'j' in terminal
6. **Check Docs First** - Most answers in 5 guides
7. **Profile Performance** - Use React Native Debugger

## 📚 Learning Path

```
Beginner:
  1. Read README.md
  2. Follow QUICK_START.md
  3. Explore screens/

Intermediate:
  4. Study MIGRATION_GUIDE.md
  5. Modify components
  6. Add new features

Advanced:
  7. Read LIBRARY_REPLACEMENTS.md
  8. Optimize performance
  9. Integrate backend API
```

## 🎓 Key Concepts

- **Screens** = Full page components
- **Components** = Reusable UI elements
- **Context** = Global state management
- **Navigation** = Tab + Stack structure
- **Styling** = NativeWind + StyleSheet
- **Animation** = React Native Reanimated
- **Charts** = react-native-chart-kit

## ✅ Verification Checklist

- [ ] Read README.md (5 min)
- [ ] Run QUICK_START commands (5 min)
- [ ] App launches successfully (2 min)
- [ ] Navigate all 5 tabs (2 min)
- [ ] Test dashboard demo (2 min)
- [ ] Check animations smooth (1 min)
- [ ] Review CONVERSION_CHECKLIST (5 min)
- [ ] Ready to develop! ✨

---

**You're ready to build!** Start with QUICK_START.md 🚀
