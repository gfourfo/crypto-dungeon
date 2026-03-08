import { Enemy, EnemyIntent } from '../types';

export interface EnemyTemplate {
  id: string;
  name: string;
  emoji: string;
  hp: number;
  type: 'normal' | 'elite' | 'boss';
  patterns: EnemyIntent[];
}

// 7 Normal enemies
export const NORMAL_ENEMIES: EnemyTemplate[] = [
  {
    id: 'mev_bot', name: 'MEV Bot', emoji: '\u{1F916}', hp: 25, type: 'normal',
    patterns: [
      { type: 'attack', value: 8 },
      { type: 'attack', value: 5 },
    ],
  },
  {
    id: 'fud_spreader', name: 'FUD Spreader', emoji: '\u{1F4C9}', hp: 30, type: 'normal',
    patterns: [
      { type: 'attack', value: 6 },
      { type: 'debuff', value: 1 },
      { type: 'attack', value: 8 },
    ],
  },
  {
    id: 'bug', name: 'Bug', emoji: '\u{1F41B}', hp: 20, type: 'normal',
    patterns: [
      { type: 'attack', value: 10 },
      { type: 'defend', value: 5 },
    ],
  },
  {
    id: 'phisher', name: 'Phisher', emoji: '\u{1F3A3}', hp: 22, type: 'normal',
    patterns: [
      { type: 'attack', value: 4 },
      { type: 'attack', value: 4 },
      { type: 'attack', value: 4 },
    ],
  },
  {
    id: 'scammer', name: 'Scammer', emoji: '\u{1F480}', hp: 35, type: 'normal',
    patterns: [
      { type: 'attack', value: 12 },
      { type: 'debuff', value: 1 },
      { type: 'attack', value: 8 },
      { type: 'defend', value: 6 },
    ],
  },
  {
    id: 'shill', name: 'Shill', emoji: '\u{1F921}', hp: 18, type: 'normal',
    patterns: [
      { type: 'buff', value: 2 },
      { type: 'attack', value: 5 },
      { type: 'attack', value: 7 },
    ],
  },
  {
    id: 'sniper_bot', name: 'Sniper Bot', emoji: '\u{23F0}', hp: 28, type: 'normal',
    patterns: [
      { type: 'defend', value: 10 },
      { type: 'defend', value: 10 },
      { type: 'attack', value: 25 },
    ],
  },
];

// 3 Elite enemies
export const ELITE_ENEMIES: EnemyTemplate[] = [
  {
    id: 'whale', name: 'Whale', emoji: '\u{1F433}', hp: 80, type: 'elite',
    patterns: [
      { type: 'attack', value: 10 },
      { type: 'defend', value: 8 },
      { type: 'attack', value: 15 },
    ],
  },
  {
    id: 'rug_puller', name: 'Rug Puller', emoji: '\u{1F3F4}', hp: 60, type: 'elite',
    patterns: [
      { type: 'debuff', value: 2 },
      { type: 'attack', value: 12 },
      { type: 'attack', value: 8 },
      { type: 'buff', value: 2 },
    ],
  },
  {
    id: 'oracle_manipulator', name: 'Oracle Manipulator', emoji: '\u{1F50C}', hp: 70, type: 'elite',
    patterns: [
      { type: 'attack', value: 11 },
      { type: 'buff', value: 3 },
      { type: 'defend', value: 12 },
      { type: 'attack', value: 16 },
    ],
  },
];

// 3 Boss enemies with unique mechanics
export const BOSS_ENEMIES: EnemyTemplate[] = [
  {
    id: 'smart_contract_exploit', name: 'Smart Contract Exploit', emoji: '\u{1F4A3}', hp: 120, type: 'boss',
    patterns: [
      { type: 'attack', value: 12 },
      { type: 'defend', value: 10 },
      { type: 'attack', value: 15 },
      { type: 'buff', value: 2 },
    ],
  },
  {
    id: 'market_crash', name: 'Market Crash', emoji: '\u{1F4CA}', hp: 160, type: 'boss',
    patterns: [
      { type: 'attack', value: 10 },
      { type: 'debuff', value: 2 },
      { type: 'attack', value: 18 },
      { type: 'defend', value: 15 },
      { type: 'attack', value: 20 },
    ],
  },
  {
    id: 'chain_halt', name: 'Chain Halt', emoji: '\u{1F512}', hp: 200, type: 'boss',
    patterns: [
      { type: 'attack', value: 14 },
      { type: 'buff', value: 3 },
      { type: 'attack', value: 12 },
      { type: 'defend', value: 20 },
      { type: 'attack', value: 22 },
      { type: 'debuff', value: 3 },
    ],
  },
];

const ALL_TEMPLATES = [...NORMAL_ENEMIES, ...ELITE_ENEMIES, ...BOSS_ENEMIES];

export function spawnEnemy(floor: number, type?: 'normal' | 'elite' | 'boss'): Enemy {
  const pool = type === 'boss' ? BOSS_ENEMIES : type === 'elite' ? ELITE_ENEMIES : NORMAL_ENEMIES;
  const template = pool[Math.floor(Math.random() * pool.length)];
  const area = Math.floor((floor - 1) / 7);
  const hpScale = 1 + area * 0.3 + (floor - 1) * 0.05;
  const scaledHp = Math.floor(template.hp * hpScale);
  return {
    id: template.id,
    name: template.name,
    emoji: template.emoji,
    hp: scaledHp,
    maxHp: scaledHp,
    block: 0,
    intent: template.patterns[0],
    strength: 0,
    type: template.type,
  };
}

export function spawnBoss(area: number): Enemy {
  const bossIdx = Math.min(area - 1, BOSS_ENEMIES.length - 1);
  const template = BOSS_ENEMIES[bossIdx];
  const hpScale = 1 + (area - 1) * 0.2;
  const scaledHp = Math.floor(template.hp * hpScale);
  return {
    id: template.id,
    name: template.name,
    emoji: template.emoji,
    hp: scaledHp,
    maxHp: scaledHp,
    block: 0,
    intent: template.patterns[0],
    strength: area > 1 ? (area - 1) * 2 : 0,
    type: 'boss',
  };
}

export function getNextIntent(enemyId: string, turn: number): EnemyIntent {
  const template = ALL_TEMPLATES.find(e => e.id === enemyId);
  if (!template) return { type: 'attack', value: 6 };
  return template.patterns[turn % template.patterns.length];
}
