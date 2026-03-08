// Core game types for Crypto Dungeon

export type CardType = 'attack' | 'defend' | 'skill' | 'power';
export type Rarity = 'common' | 'uncommon' | 'rare' | 'legendary';
export type EffectType = 'damage' | 'block' | 'draw' | 'heal' | 'energy' | 'poison' | 'strength' | 'weak' | 'vulnerable';

export interface CardEffect {
  type: EffectType;
  value: number;
}

export interface Card {
  id: string;
  name: string;
  cost: number;
  type: CardType;
  rarity: Rarity;
  effects: CardEffect[];
  description: string;
  upgraded?: boolean;
}

export interface Enemy {
  id: string;
  name: string;
  emoji: string;
  hp: number;
  maxHp: number;
  block: number;
  intent: EnemyIntent;
  strength: number;
  type: 'normal' | 'elite' | 'boss';
}

export interface EnemyIntent {
  type: 'attack' | 'defend' | 'buff' | 'debuff';
  value: number;
}

export interface Player {
  hp: number;
  maxHp: number;
  block: number;
  energy: number;
  maxEnergy: number;
  strength: number;
  gold: number;
}

export interface Relic {
  id: string;
  name: string;
  emoji: string;
  description: string;
  effect: RelicEffect;
}

export interface RelicEffect {
  type: 'start_combat_energy' | 'start_turn_damage' | 'retain_block' | 'see_intent' | 'revive' | 'start_turn_strength' | 'mev_shield' | 'shop_discount' | 'burn_damage' | 'extra_draw';
  value: number;
}

export interface DungeonEvent {
  id: string;
  name: string;
  emoji: string;
  description: string;
  optionA: EventOption;
  optionB: EventOption;
}

export interface EventOption {
  label: string;
  description: string;
  effects: EventEffect[];
}

export interface EventEffect {
  type: 'heal' | 'damage' | 'gold' | 'max_hp' | 'random_card' | 'random_relic' | 'upgrade_card' | 'remove_card';
  value: number;
}

export type MapNodeType = 'battle' | 'elite' | 'event' | 'shop' | 'rest' | 'boss';

export interface MapNode {
  id: string;
  row: number;
  col: number;
  type: MapNodeType;
  connections: string[];
  visited: boolean;
}

export type GamePhase = 'menu' | 'map' | 'battle' | 'reward' | 'event' | 'shop' | 'rest' | 'death' | 'victory' | 'profile';

export type HeroId = 'sol_knight' | 'bonk_berserker' | 'jup_mage' | 'pyth_oracle';

export interface HeroDef {
  id: HeroId;
  name: string;
  emoji: string;
  hp: number;
  reqReputation: number;
  passive: string;
  passiveDesc: string;
  starterDeckIds: string[];
}

export interface BattleState {
  hand: Card[];
  drawPile: Card[];
  discardPile: Card[];
  exhaustPile: Card[];
  turn: number;
  playerTurn: boolean;
  frozenCards: number[];
  cardsPlayedThisTurn: number;
  bossCloneHp: number;
  bossDoubleDamage: boolean;
}

export interface RunStats {
  floorsCleared: number;
  enemiesDefeated: number;
  cardsPlayed: number;
  goldEarned: number;
  heroId: HeroId;
  killedBy: string;
}

export interface MetaProgress {
  reputation: number;
  totalRuns: number;
  totalWins: number;
  bestFloor: number;
  unlockedHeroes: HeroId[];
}

export interface ShopItem {
  type: 'card' | 'relic';
  card?: Card;
  relic?: Relic;
  cost: number;
  sold: boolean;
}

export interface WalletState {
  connected: boolean;
  publicKey: string | null;
  skrName: string | null;
}

export interface GameState {
  phase: GamePhase;
  player: Player;
  enemy: Enemy | null;
  battle: BattleState;
  floor: number;
  area: number;
  deck: Card[];
  relics: Relic[];
  map: MapNode[][];
  currentNodeId: string | null;
  currentEvent: DungeonEvent | null;
  shopItems: ShopItem[];
  rewardCards: Card[];
  selectedHero: HeroId;
  runStats: RunStats;
  meta: MetaProgress;
  wallet: WalletState;

  startNewGame: (heroId?: HeroId) => void;
  startBattle: (enemy: Enemy) => void;
  playCard: (cardIndex: number) => void;
  endTurn: () => void;
  drawCards: (count: number) => void;
  goToReward: () => void;
  goToMenu: () => void;
  goToMap: () => void;
  goToProfile: () => void;
  selectMapNode: (nodeId: string) => void;
  addCardToDeck: (card: Card) => void;
  skipReward: () => void;
  applyEventEffect: (effects: EventEffect[]) => void;
  buyShopItem: (index: number) => void;
  removeCard: (cardIndex: number, cost: number) => void;
  rest: (type: 'heal' | 'upgrade', cardIndex?: number) => void;
  addRelic: (relic: Relic) => void;
  loadMeta: () => Promise<void>;
  selectHero: (heroId: HeroId) => void;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => Promise<void>;
  loadWallet: () => Promise<void>;
}
