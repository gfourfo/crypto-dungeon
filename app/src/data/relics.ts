import { Relic } from '../types';

export const ALL_RELICS: Relic[] = [
  {
    id: 'validator_badge', name: 'Validator Badge', emoji: '⚡',
    description: 'Start each combat with +1 Energy.',
    effect: { type: 'start_combat_energy', value: 1 },
  },
  {
    id: 'bonk_companion', name: 'BONK Companion', emoji: '🐕',
    description: 'Deal 3 damage to a random enemy each turn.',
    effect: { type: 'start_turn_damage', value: 3 },
  },
  {
    id: 'diamond_ring', name: 'Diamond Ring', emoji: '💎',
    description: 'Block no longer expires at end of turn.',
    effect: { type: 'retain_block', value: 1 },
  },
  {
    id: 'pyth_crystal', name: 'Pyth Crystal Ball', emoji: '📊',
    description: 'Always see enemy intent.',
    effect: { type: 'see_intent', value: 1 },
  },
  {
    id: 'seed_locket', name: 'Seed Phrase Locket', emoji: '🔑',
    description: 'Revive once with 50% HP upon death.',
    effect: { type: 'revive', value: 50 },
  },
  {
    id: 'lending_protocol', name: 'Lending Protocol', emoji: '🏦',
    description: 'Gain 1 temporary Strength each turn.',
    effect: { type: 'start_turn_strength', value: 1 },
  },
  {
    id: 'mev_shield', name: 'MEV Shield', emoji: '🎯',
    description: 'Cannot lose Energy from enemies.',
    effect: { type: 'mev_shield', value: 1 },
  },
  {
    id: 'skr_token', name: 'SKR Token', emoji: '🪙',
    description: 'Shop items cost 20% less.',
    effect: { type: 'shop_discount', value: 20 },
  },
  {
    id: 'burning_mechanism', name: 'Burning Mechanism', emoji: '🔥',
    description: 'Exhausting a card deals 3 damage.',
    effect: { type: 'burn_damage', value: 3 },
  },
  {
    id: 'liquidity_pool', name: 'Liquidity Pool', emoji: '🌊',
    description: 'Draw 1 extra card each turn.',
    effect: { type: 'extra_draw', value: 1 },
  },
];

export function getRandomRelic(exclude: string[] = []): Relic {
  const available = ALL_RELICS.filter(r => !exclude.includes(r.id));
  if (available.length === 0) return ALL_RELICS[0];
  return available[Math.floor(Math.random() * available.length)];
}
