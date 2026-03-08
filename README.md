# Crypto Dungeon — Slay the FUD

A roguelike deckbuilder built natively for Solana Seeker.

## What is it

Pick a Solana hero, build a deck from 40+ crypto-themed cards, fight FUD/RUG/HACK enemies through procedurally generated dungeon floors. Your run record ties to `.skr` identity and can be shared to X.

## Features

- 4 heroes (SOL Knight, BONK Berserker, JUP Mage, PYTH Oracle)
- 40+ cards themed after Solana ecosystem concepts
- 10+ enemies including 3 unique bosses
- Relics, events, shop, rest sites
- Meta-progression (reputation system, hero unlocks, leaderboard)
- MWA wallet integration (read-only address / `.skr`)
- One-tap share card to X
- Seeker-optimized UI + haptic feedback

## Tech Stack

- React Native + Expo (TypeScript)
- Zustand (state management)
- AsyncStorage (persistence)
- @solana-mobile/mobile-wallet-adapter
- react-native-reanimated (animations)
- react-native-view-shot + react-native-share

## Build

```bash
cd app
npm install
npx expo prebuild --platform android
cd android
./gradlew assembleDebug --no-daemon --max-workers=1 -x lint
```

APK output: `app/android/app/build/outputs/apk/debug/app-debug.apk`

## Project Structure

```
app/
├── App.tsx                 # Entry point
├── src/
│   ├── screens/            # 10 game screens (Menu, Map, Battle, Reward, etc.)
│   ├── engine/             # Core logic (battle, mapGenerator, metaProgress)
│   ├── data/               # Game content (heroes, cards, enemies, events, relics)
│   ├── store/              # Zustand game state
│   ├── utils/              # Wallet, share, haptics helpers
│   ├── types/              # TypeScript interfaces
│   ├── theme.ts            # Dark theme colors & typography
│   └── components/         # Reusable UI components
├── assets/                 # App icons & splash
├── package.json
├── app.json
└── tsconfig.json
```

## Seeker Integration

- Wallet identity via MWA (read-only, no transaction signing)
- `.skr` display in profile and share contexts
- Share cards for run outcomes (victory/death stats)
- Haptic feedback for card play, damage, boss encounters, victory

## Screenshots

See `screenshots/` for in-game captures on Seeker device.

## License

MIT
