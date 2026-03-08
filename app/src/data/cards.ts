import { Card } from '../types';

export const ALL_CARDS: Card[] = [
  // === ATTACK CARDS (16) ===
  { id: 'atk_01', name: 'Hash Strike',       cost: 1, type: 'attack', rarity: 'common',    effects: [{ type: 'damage', value: 6 }],  description: 'A basic proof-of-work blow. Deal 6 damage.' },
  { id: 'atk_02', name: 'Nonce Slam',         cost: 1, type: 'attack', rarity: 'common',    effects: [{ type: 'damage', value: 6 }],  description: 'Brute-force the solution. Deal 6 damage.' },
  { id: 'atk_03', name: 'Double Spend',       cost: 1, type: 'attack', rarity: 'common',    effects: [{ type: 'damage', value: 4 }, { type: 'damage', value: 4 }], description: 'Strike twice. Deal 4 damage x2.' },
  { id: 'atk_04', name: 'Rug Pull',           cost: 2, type: 'attack', rarity: 'uncommon',  effects: [{ type: 'damage', value: 10 }], description: 'Yank the liquidity. Deal 10 damage.' },
  { id: 'atk_05', name: 'Flash Loan Strike',  cost: 0, type: 'attack', rarity: 'uncommon',  effects: [{ type: 'damage', value: 3 }],  description: 'Borrow power for free. Deal 3 damage.' },
  { id: 'atk_06', name: 'Gas War',            cost: 2, type: 'attack', rarity: 'common',    effects: [{ type: 'damage', value: 8 }, { type: 'vulnerable', value: 1 }], description: 'Outbid everyone. Deal 8 damage. Apply 1 Vulnerable.' },
  { id: 'atk_07', name: '51% Attack',         cost: 3, type: 'attack', rarity: 'rare',      effects: [{ type: 'damage', value: 18 }], description: 'Seize consensus. Deal 18 damage.' },
  { id: 'atk_08', name: 'Sandwich Attack',    cost: 2, type: 'attack', rarity: 'rare',      effects: [{ type: 'damage', value: 6 }, { type: 'damage', value: 6 }], description: 'Front-run and back-run. Deal 6 damage twice.' },
  { id: 'atk_09', name: 'Liquidation Call',   cost: 1, type: 'attack', rarity: 'common',    effects: [{ type: 'damage', value: 5 }, { type: 'weak', value: 1 }], description: 'Margin call. Deal 5 damage. Apply 1 Weak.' },
  { id: 'atk_10', name: 'Exploit Vector',     cost: 1, type: 'attack', rarity: 'uncommon',  effects: [{ type: 'damage', value: 7 }],  description: 'Find the vulnerability. Deal 7 damage.' },
  { id: 'atk_11', name: 'Oracle Manipulation',cost: 2, type: 'attack', rarity: 'rare',      effects: [{ type: 'damage', value: 12 }, { type: 'weak', value: 1 }], description: 'Corrupt the data feed. Deal 12 damage. Apply 1 Weak.' },
  { id: 'atk_12', name: 'Pump & Dump',        cost: 1, type: 'attack', rarity: 'common',    effects: [{ type: 'damage', value: 3 }, { type: 'strength', value: 1 }], description: 'Inflate then crash. Deal 3 damage. Gain 1 Strength.' },
  { id: 'atk_13', name: 'Sybil Rush',         cost: 1, type: 'attack', rarity: 'common',    effects: [{ type: 'damage', value: 2 }, { type: 'damage', value: 2 }, { type: 'damage', value: 2 }], description: 'Spawn fake identities. Deal 2 damage x3.' },
  { id: 'atk_14', name: 'Reorg Strike',       cost: 2, type: 'attack', rarity: 'uncommon',  effects: [{ type: 'damage', value: 14 }], description: 'Rewrite history. Deal 14 damage.' },
  { id: 'atk_15', name: 'Drain Attack',       cost: 1, type: 'attack', rarity: 'common',    effects: [{ type: 'damage', value: 5 }, { type: 'heal', value: 2 }], description: 'Siphon funds. Deal 5 damage. Heal 2.' },
  { id: 'atk_16', name: 'Infinite Mint',      cost: 3, type: 'attack', rarity: 'legendary', effects: [{ type: 'damage', value: 24 }], description: 'Break the supply cap. Deal 24 damage.' },

  // === DEFEND CARDS (8) ===
  { id: 'def_01', name: 'Firewall',           cost: 1, type: 'defend', rarity: 'common',    effects: [{ type: 'block', value: 5 }],   description: 'Raise your defenses. Gain 5 Block.' },
  { id: 'def_02', name: 'Cold Storage',       cost: 1, type: 'defend', rarity: 'common',    effects: [{ type: 'block', value: 5 }],   description: 'Move assets offline. Gain 5 Block.' },
  { id: 'def_03', name: 'Multisig Shield',    cost: 2, type: 'defend', rarity: 'uncommon',  effects: [{ type: 'block', value: 11 }],  description: 'Require multiple signatures. Gain 11 Block.' },
  { id: 'def_04', name: 'Zero-Knowledge Proof',cost: 1,type: 'defend', rarity: 'rare',      effects: [{ type: 'block', value: 7 }, { type: 'draw', value: 1 }], description: 'Prove without revealing. Gain 7 Block. Draw 1.' },
  { id: 'def_05', name: 'Audit Report',       cost: 1, type: 'defend', rarity: 'common',    effects: [{ type: 'block', value: 6 }],   description: 'Certik-approved. Gain 6 Block.' },
  { id: 'def_06', name: 'Timelock',           cost: 0, type: 'defend', rarity: 'common',    effects: [{ type: 'block', value: 3 }],   description: 'Delay execution. Gain 3 Block.' },
  { id: 'def_07', name: 'Hardware Wallet',    cost: 2, type: 'defend', rarity: 'uncommon',  effects: [{ type: 'block', value: 8 }, { type: 'heal', value: 3 }], description: 'Maximum security. Gain 8 Block. Heal 3.' },
  { id: 'def_08', name: 'Consensus Shield',   cost: 3, type: 'defend', rarity: 'rare',      effects: [{ type: 'block', value: 18 }],  description: 'Full network agreement. Gain 18 Block.' },

  // === SKILL CARDS (10) ===
  { id: 'skl_01', name: 'Mempool Scan',       cost: 1, type: 'skill',  rarity: 'common',    effects: [{ type: 'draw', value: 2 }],    description: 'Scout pending tx. Draw 2 cards.' },
  { id: 'skl_02', name: 'Yield Farm',         cost: 1, type: 'skill',  rarity: 'common',    effects: [{ type: 'heal', value: 5 }],    description: 'Harvest rewards. Heal 5 HP.' },
  { id: 'skl_03', name: 'Airdrop',            cost: 0, type: 'skill',  rarity: 'uncommon',  effects: [{ type: 'draw', value: 1 }, { type: 'energy', value: 1 }], description: 'Free tokens! Draw 1. Gain 1 Energy.' },
  { id: 'skl_04', name: 'Stake & Earn',       cost: 1, type: 'skill',  rarity: 'common',    effects: [{ type: 'block', value: 4 }, { type: 'heal', value: 3 }], description: 'Lock and earn. Gain 4 Block. Heal 3.' },
  { id: 'skl_05', name: 'Gas Optimization',   cost: 0, type: 'skill',  rarity: 'rare',      effects: [{ type: 'energy', value: 2 }],  description: 'Reduce overhead. Gain 2 Energy.' },
  { id: 'skl_06', name: 'DEX Aggregator',     cost: 1, type: 'skill',  rarity: 'uncommon',  effects: [{ type: 'draw', value: 3 }],    description: 'Find best routes. Draw 3 cards.' },
  { id: 'skl_07', name: 'Governance Vote',    cost: 1, type: 'skill',  rarity: 'common',    effects: [{ type: 'strength', value: 2 }],description: 'Pass a proposal. Gain 2 Strength.' },
  { id: 'skl_08', name: 'Token Burn',         cost: 0, type: 'skill',  rarity: 'common',    effects: [{ type: 'damage', value: 4 }],  description: 'Deflate supply. Deal 4 damage.' },
  { id: 'skl_09', name: 'Bridge Transfer',    cost: 1, type: 'skill',  rarity: 'uncommon',  effects: [{ type: 'draw', value: 2 }, { type: 'block', value: 3 }], description: 'Cross-chain move. Draw 2. Gain 3 Block.' },
  { id: 'skl_10', name: 'Whale Alert',        cost: 1, type: 'skill',  rarity: 'rare',      effects: [{ type: 'draw', value: 2 }, { type: 'strength', value: 1 }], description: 'Spot big moves. Draw 2. Gain 1 Strength.' },

  // === POWER CARDS (6) ===
  { id: 'pwr_01', name: 'Mining Rig',         cost: 2, type: 'power',  rarity: 'rare',      effects: [{ type: 'strength', value: 2 }],description: 'Permanent hash power. Gain 2 Strength.' },
  { id: 'pwr_02', name: 'Smart Contract',     cost: 2, type: 'power',  rarity: 'rare',      effects: [{ type: 'block', value: 5 }, { type: 'strength', value: 1 }], description: 'Auto-execute. Gain 5 Block + 1 Strength.' },
  { id: 'pwr_03', name: 'DAO Treasury',       cost: 2, type: 'power',  rarity: 'rare',      effects: [{ type: 'heal', value: 8 }],    description: 'Community funds. Heal 8 HP.' },
  { id: 'pwr_04', name: 'Validator Node',     cost: 3, type: 'power',  rarity: 'legendary', effects: [{ type: 'strength', value: 3 }, { type: 'block', value: 6 }], description: 'Run a node. Gain 3 Strength + 6 Block.' },
  { id: 'pwr_05', name: 'DeFi Protocol',      cost: 2, type: 'power',  rarity: 'rare',      effects: [{ type: 'heal', value: 5 }, { type: 'draw', value: 1 }], description: 'Composable money. Heal 5. Draw 1.' },
  { id: 'pwr_06', name: 'Genesis Block',      cost: 3, type: 'power',  rarity: 'legendary', effects: [{ type: 'strength', value: 2 }, { type: 'energy', value: 1 }, { type: 'draw', value: 1 }], description: 'The beginning. Gain 2 Str, 1 Energy, Draw 1.' },
];

export const STARTER_DECK_IDS = [
  'atk_01', 'atk_01', 'atk_02', 'atk_02', 'atk_03',
  'def_01', 'def_01', 'def_02', 'def_06',
  'skl_01',
];

export function getStarterDeck(deckIds?: string[]): Card[] {
  const ids = deckIds || STARTER_DECK_IDS;
  return ids.map(id => {
    const card = ALL_CARDS.find(c => c.id === id);
    if (!card) {
      const fallback = ALL_CARDS[0];
      return { ...fallback, id: `${fallback.id}_${Math.random().toString(36).slice(2, 6)}` };
    }
    return { ...card, id: `${card.id}_${Math.random().toString(36).slice(2, 6)}` };
  });
}

export function getCardById(id: string): Card | undefined {
  return ALL_CARDS.find(c => c.id === id);
}
