// Share to X utility
import { Share, Platform } from 'react-native';

export type ShareTrigger = 'death' | 'victory' | 'boss_defeat' | 'hero_unlock' | 'legendary_find';

interface ShareData {
  trigger: ShareTrigger;
  heroName: string;
  heroEmoji: string;
  floor: number;
  killedBy?: string;
  enemiesDefeated?: number;
  cardsPlayed?: number;
  reputation?: number;
  skrName?: string;
  bossName?: string;
  legendaryName?: string;
}

function buildShareText(data: ShareData): string {
  const identity = data.skrName || 'Anonymous';
  const tag = '#CryptoDungeon #Solana #SeekerBuild';

  switch (data.trigger) {
    case 'death':
      return [
        `\u{1F480} LIQUIDATED at Floor ${data.floor}`,
        '',
        `${data.heroEmoji} ${data.heroName}`,
        `\u2694\uFE0F Killed by: ${data.killedBy || 'Unknown'}`,
        `\u{1F4CA} ${data.enemiesDefeated || 0} enemies defeated`,
        '',
        `\u{1F3C6} ${identity}`,
        `Can you survive longer?`,
        tag,
      ].join('\n');

    case 'victory':
      return [
        `\u{1F451} CHAIN HALT DEFEATED!`,
        '',
        `${data.heroEmoji} ${data.heroName}`,
        `\u2764\uFE0F Survived all ${data.floor} floors`,
        `\u{1F4CA} ${data.enemiesDefeated || 0} enemies defeated`,
        `\u{1F0CF} ${data.cardsPlayed || 0} cards played`,
        '',
        `\u{1F3C6} ${identity}`,
        `Think you can do it?`,
        tag,
      ].join('\n');

    case 'boss_defeat':
      return [
        `\u{1F4A5} Boss Defeated: ${data.bossName || 'Unknown'}!`,
        '',
        `${data.heroEmoji} ${data.heroName} cleared Floor ${data.floor}`,
        '',
        `\u{1F3C6} ${identity}`,
        tag,
      ].join('\n');

    case 'hero_unlock':
      return [
        `\u{1F389} New Hero Unlocked!`,
        '',
        `${data.heroEmoji} ${data.heroName}`,
        `Reputation: ${data.reputation || 0}`,
        '',
        `\u{1F3C6} ${identity}`,
        tag,
      ].join('\n');

    case 'legendary_find':
      return [
        `\u2728 Legendary Found!`,
        '',
        `${data.legendaryName || 'Unknown'}`,
        `Found by ${data.heroEmoji} ${data.heroName} on Floor ${data.floor}`,
        '',
        `\u{1F3C6} ${identity}`,
        tag,
      ].join('\n');

    default:
      return `\u2694\uFE0F Crypto Dungeon ${tag}`;
  }
}

export async function shareToX(data: ShareData): Promise<boolean> {
  try {
    const message = buildShareText(data);
    const result = await Share.share(
      { message },
      { dialogTitle: 'Share your run' }
    );
    return result.action === Share.sharedAction;
  } catch (error) {
    console.log('[Share] Error sharing:', error);
    return false;
  }
}
