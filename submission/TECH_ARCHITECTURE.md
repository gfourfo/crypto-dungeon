# Technical Architecture (Text)

- UI: React Native + Expo (TypeScript)
- State: zustand
- Persistence: AsyncStorage
- Seeker integration: @solana-mobile/mobile-wallet-adapter (read-only)
- Share pipeline: react-native-view-shot + react-native-share
- Build: Gradle debug APK for Seeker testing

Flow:
Screens -> Game Engine -> State Store -> Persistence
                     -> Share Card Renderer -> System Share (X)
                     -> Wallet Identity Resolver (.skr)
