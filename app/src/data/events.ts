import { DungeonEvent } from '../types';

export const ALL_EVENTS: DungeonEvent[] = [
  {
    id: 'airdrop_notification',
    name: 'Airdrop Notification',
    emoji: '\u{1F3B0}',
    description: 'A mysterious notification pops up on your terminal: "Claim your free tokens!"',
    optionA: {
      label: 'Claim It',
      description: 'Receive a random card + 50 gold',
      effects: [{ type: 'random_card', value: 1 }, { type: 'gold', value: 50 }],
    },
    optionB: {
      label: 'Ignore',
      description: 'Probably a scam. Nothing happens.',
      effects: [],
    },
  },
  {
    id: 'mysterious_oracle',
    name: 'Mysterious Oracle',
    emoji: '\u{1F52E}',
    description: 'A glowing oracle node offers you insight into the blockchain\'s future.',
    optionA: {
      label: 'Consult Oracle',
      description: 'Upgrade a random card',
      effects: [{ type: 'upgrade_card', value: 1 }],
    },
    optionB: {
      label: 'Take the Offering',
      description: 'Heal 10 HP',
      effects: [{ type: 'heal', value: 10 }],
    },
  },
  {
    id: 'abandoned_wallet',
    name: 'Abandoned Wallet',
    emoji: '\u{1F4B0}',
    description: 'You find an abandoned hardware wallet on the dungeon floor. It might be booby-trapped...',
    optionA: {
      label: 'Take the Funds',
      description: 'Gain 100 gold but take 15 damage',
      effects: [{ type: 'gold', value: 100 }, { type: 'damage', value: 15 }],
    },
    optionB: {
      label: 'Leave It',
      description: 'Gain 5 max HP',
      effects: [{ type: 'max_hp', value: 5 }],
    },
  },
  {
    id: 'stray_bonk',
    name: 'Stray BONK',
    emoji: '\u{1F415}',
    description: 'A lost BONK dog wanders the corridors, looking for a friend.',
    optionA: {
      label: 'Adopt It',
      description: 'Gain a random relic',
      effects: [{ type: 'random_relic', value: 1 }],
    },
    optionB: {
      label: 'Feed It',
      description: 'Heal 20 HP',
      effects: [{ type: 'heal', value: 20 }],
    },
  },
  {
    id: 'defi_protocol',
    name: 'DeFi Protocol',
    emoji: '\u{2697}\u{FE0F}',
    description: 'An ancient DeFi protocol hums with untapped yield. Deposit your health for power?',
    optionA: {
      label: 'Deposit 30 HP',
      description: 'Lose 30 HP, gain a random card',
      effects: [{ type: 'damage', value: 30 }, { type: 'random_card', value: 1 }],
    },
    optionB: {
      label: 'Withdraw',
      description: 'Heal 15 HP',
      effects: [{ type: 'heal', value: 15 }],
    },
  },
  {
    id: 'ancient_whitepaper',
    name: 'Ancient Whitepaper',
    emoji: '\u{1F4DC}',
    description: 'A crumbling whitepaper from the genesis era. Its knowledge could upgrade your arsenal.',
    optionA: {
      label: 'Read It',
      description: 'Upgrade a card',
      effects: [{ type: 'upgrade_card', value: 1 }],
    },
    optionB: {
      label: 'Burn It',
      description: 'Remove a card from your deck',
      effects: [{ type: 'remove_card', value: 1 }],
    },
  },
  {
    id: 'nft_marketplace',
    name: 'NFT Marketplace',
    emoji: '\u{1F3AA}',
    description: 'A pop-up marketplace offers rare digital artifacts.',
    optionA: {
      label: 'Buy (-75 gold)',
      description: 'Spend 75 gold for a random relic',
      effects: [{ type: 'gold', value: -75 }, { type: 'random_relic', value: 1 }],
    },
    optionB: {
      label: 'Sell a Card',
      description: 'Remove a card, gain 50 gold',
      effects: [{ type: 'remove_card', value: 1 }, { type: 'gold', value: 50 }],
    },
  },
];

export function getRandomEvent(): DungeonEvent {
  return ALL_EVENTS[Math.floor(Math.random() * ALL_EVENTS.length)];
}
