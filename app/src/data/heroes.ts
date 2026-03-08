import { HeroDef } from '../types';

export const HEROES: HeroDef[] = [
  {
    id: 'sol_knight',
    name: 'SOL Knight',
    emoji: '\u{1F6E1}\u{FE0F}',
    hp: 80,
    reqReputation: 0,
    passive: 'Proof of History',
    passiveDesc: '+1 Block each turn start',
    starterDeckIds: [
      'atk_01', 'atk_01', 'atk_02', 'atk_02', 'atk_03',
      'def_01', 'def_01', 'def_02', 'def_06',
      'skl_01',
    ],
  },
  {
    id: 'bonk_berserker',
    name: 'BONK Berserker',
    emoji: '\u{2694}\u{FE0F}',
    hp: 60,
    reqReputation: 100,
    passive: 'Meme Power',
    passiveDesc: '2x ATK when HP < 30%',
    starterDeckIds: [
      'atk_01', 'atk_01', 'atk_02', 'atk_03', 'atk_03',
      'atk_05', 'atk_12',
      'def_01', 'def_06',
      'skl_08',
    ],
  },
  {
    id: 'jup_mage',
    name: 'JUP Mage',
    emoji: '\u{1F9D9}',
    hp: 70,
    reqReputation: 300,
    passive: 'Route Optimization',
    passiveDesc: 'Every 3rd card costs -1',
    starterDeckIds: [
      'atk_01', 'atk_01', 'atk_09', 'atk_10',
      'def_01', 'def_02', 'def_06',
      'skl_01', 'skl_03',
      'skl_09',
    ],
  },
  {
    id: 'pyth_oracle',
    name: 'PYTH Oracle',
    emoji: '\u{1F52E}',
    hp: 65,
    reqReputation: 600,
    passive: 'Price Feed',
    passiveDesc: 'See top 2 draw pile cards',
    starterDeckIds: [
      'atk_01', 'atk_01', 'atk_09',
      'def_01', 'def_01', 'def_04', 'def_06',
      'skl_01', 'skl_04',
      'skl_10',
    ],
  },
];

export function getHero(id: string): HeroDef {
  return HEROES.find(h => h.id === id) || HEROES[0];
}
