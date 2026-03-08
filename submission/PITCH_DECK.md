# Crypto Dungeon

## Slay the FUD. Build Your Deck. Own Your Run.

A roguelike deckbuilder built from the ground up for Solana Seeker.

---

## The Problem

Seeker is a powerful mobile device purpose-built for crypto — but it lacks native game content that actually feels good to play on it. Most crypto games today fall into one of two traps: they require on-chain transactions just to start playing (wallet setup, gas fees, token purchases), or they're lazy web wrappers that ignore the mobile hardware entirely.

Seeker owners deserve games that treat the device as a first-class gaming platform, not an afterthought.

---

## The Solution: Crypto Dungeon

Crypto Dungeon is a zero-cost, client-side roguelike deckbuilder where every card, enemy, and mechanic is themed around crypto and Solana concepts. No tokens required to play. No mandatory on-chain transactions. Just pure gameplay — with optional wallet identity integration.

Players pick one of four Solana-themed heroes, build a deck of 40+ crypto-themed cards, and battle through procedurally generated dungeon floors filled with FUD Spreaders, MEV Bots, Rug Pullers, and three unique bosses.

---

## Heroes

Four playable heroes, each with a unique passive ability rooted in Solana concepts:

**SOL Knight** — 80 HP, unlocked by default. Passive: "Proof of History" grants +1 Block each turn start. A balanced frontliner built for learning the game.

**BONK Berserker** — 60 HP, unlocks at 100 reputation. Passive: "Meme Power" doubles ATK when HP drops below 30%. High risk, high reward — a glass cannon that thrives on the edge.

**JUP Mage** — 70 HP, unlocks at 300 reputation. Passive: "Route Optimization" makes every 3rd card cost 1 less energy. A technical hero rewarding careful sequencing and combo play.

**PYTH Oracle** — 65 HP, unlocks at 600 reputation. Passive: "Price Feed" reveals the top 2 cards in your draw pile. Information advantage — see the future and plan ahead.

---

## Cards & Combat

40 cards across four types:

**Attack (16 cards)** — Hash Strike, Double Spend, 51% Attack, Sandwich Attack, Flash Loan Strike, Infinite Mint, and more. Damage ranges from 3 (free Flash Loan) to 24 (legendary Infinite Mint).

**Defend (8 cards)** — Firewall, Cold Storage, Multisig Shield, Zero-Knowledge Proof, Hardware Wallet, Consensus Shield. Block values from 3 (free Timelock) to 18 (Consensus Shield).

**Skill (10 cards)** — Mempool Scan draws 2 cards, Airdrop gives a free card + energy, DEX Aggregator draws 3, Whale Alert draws 2 + grants Strength. Utility cards that power combos.

**Power (6 cards)** — Mining Rig, Smart Contract, DAO Treasury, Validator Node, DeFi Protocol, Genesis Block. Permanent upgrades that define your build direction.

Status effects include Strength, Block, Weak, Vulnerable, and energy management — creating deep tactical decisions every turn.

---

## Enemies & Bosses

**7 normal enemies**: MEV Bot, FUD Spreader, Bug, Phisher, Rug Puller, Dust Attacker, Sybil Clone — each with distinct attack patterns and behaviors.

**3 elite enemies** for mid-floor challenge spikes.

**3 unique bosses** — one per dungeon floor, each with special mechanics that test different aspects of your deck. Defeating all three completes a run.

---

## Dungeon Structure

Each run consists of 3 procedurally generated floors. A branching node map lets players choose their path through combat encounters, random events, shops, rest sites, and elite battles.

**Events** present narrative choices with crypto-themed dilemmas. **Shops** let you buy cards and relics with gold earned from combat. **Rest sites** offer a choice: heal HP or upgrade a card. Every decision shapes your run.

---

## Relics

10 permanent upgrade relics that fundamentally change how you play:

Validator Badge (+1 starting Energy), BONK Companion (3 auto-damage per turn), Diamond Ring (Block persists between turns), Pyth Crystal Ball (always see enemy intent), Seed Phrase Locket (revive once at 50% HP), Lending Protocol (+1 Strength per turn), MEV Shield (immune to energy drain), SKR Token (20% shop discount), Burning Mechanism (exhausting cards deals damage), Liquidity Pool (+1 card draw per turn).

---

## Meta-Progression

A reputation system tracks cumulative performance across runs. Earning reputation unlocks new heroes (BONK at 100, JUP at 300, PYTH at 600), access to harder content, and a local leaderboard tracking best runs by hero and score.

Progression persists via AsyncStorage — your growth stays on your device, no account required.

---

## Seeker-Native Integration

**Mobile Wallet Adapter (MWA)** — Read-only wallet connection via `@solana-mobile/mobile-wallet-adapter`. No transaction signing, no gas fees. Connect your wallet to display your `.skr` identity on your profile and share cards.

**Share to X** — One-tap share card rendered via `react-native-view-shot`. After a victory or death, generate a styled card showing your hero, floor reached, cards played, and `.skr` identity — then share directly to X.

**Haptic Feedback** — Tactile vibrations on card play, damage taken, boss encounters, and victory. Makes combat feel physical and responsive on Seeker hardware.

**Seeker-Optimized UI** — Dark theme designed for the 1200x2670 display at 480dpi. Touch targets, scroll behavior, and layout all tuned for Seeker's narrow 2.5:1 aspect ratio.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React Native 0.83 + Expo 55 |
| Language | TypeScript |
| State | Zustand |
| Persistence | AsyncStorage |
| Wallet | @solana-mobile/mobile-wallet-adapter |
| Animations | react-native-reanimated |
| Share | react-native-view-shot + react-native-share |
| Build | Gradle → Android APK |

25 source files across 7 modules: screens, engine, data, store, utils, types, components.

---

## What's Next

**Near term**: More heroes, more cards, more relics, more events. Expand the content pool to increase replayability and deck diversity.

**Medium term**: Online leaderboard backed by Solana — submit run scores on-chain for a global competitive board. Optional on-chain achievement NFTs as badges for completing milestones.

**Long term**: Multiplayer draft mode, community-created card packs, seasonal content drops via dApp Store updates. Build Crypto Dungeon into the go-to game for the Seeker ecosystem.

---

## Why Seeker Users Will Love It

Crypto Dungeon is the game Seeker was waiting for — a polished, addictive deckbuilder that turns crypto concepts into gameplay without requiring any on-chain cost to play. Your `.skr` identity ties your runs to your wallet. One tap shares your victories to X. Every card play buzzes in your hand. It's built for Seeker from line one.
