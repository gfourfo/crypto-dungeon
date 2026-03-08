// Share Card - rendered as a visual card for sharing
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, FONTS } from '../theme';

interface ShareCardProps {
  type: 'death' | 'victory';
  heroName: string;
  heroEmoji: string;
  floor: number;
  hp: number;
  maxHp: number;
  killedBy?: string;
  enemiesDefeated: number;
  cardsPlayed: number;
  goldEarned: number;
  reputation: number;
  skrName: string;
  totalRuns: number;
  bestFloor: number;
}

export function ShareCard(props: ShareCardProps) {
  const isDeath = props.type === 'death';

  return (
    <View style={styles.card}>
      <Text style={styles.header}>{'\u2694\uFE0F'} CRYPTO DUNGEON</Text>
      <View style={styles.divider} />

      <Text style={[styles.mainTitle, isDeath ? styles.deathColor : styles.victoryColor]}>
        {isDeath ? `\u{1F480} FELL AT FLOOR ${props.floor}` : `\u{1F451} CHAIN HALT DEFEATED!`}
      </Text>

      <View style={styles.heroRow}>
        <Text style={styles.heroEmoji}>{props.heroEmoji}</Text>
        <View>
          <Text style={styles.heroName}>{props.heroName}</Text>
          <Text style={[styles.hpText, isDeath ? styles.deathColor : styles.victoryColor]}>
            {'\u2764\uFE0F'} {props.hp}/{props.maxHp} HP
          </Text>
        </View>
      </View>

      {isDeath && props.killedBy && (
        <Text style={styles.killedBy}>{'\u2694\uFE0F'} Killed by: {props.killedBy}</Text>
      )}

      <View style={styles.statsBlock}>
        <Text style={styles.statsTitle}>{'\u{1F4CA}'} This Run:</Text>
        <Text style={styles.statLine}>{'\u2022'} {props.floor} floors cleared</Text>
        <Text style={styles.statLine}>{'\u2022'} {props.enemiesDefeated} enemies defeated</Text>
        <Text style={styles.statLine}>{'\u2022'} {props.cardsPlayed} cards played</Text>
        <Text style={styles.statLine}>{'\u2022'} {props.goldEarned} gold earned</Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.skrName}>{'\u{1F3C6}'} {props.skrName}</Text>
        <Text style={styles.totalStats}>
          Total: {props.totalRuns} runs {'\u00B7'} Best: Floor {props.bestFloor}
        </Text>
        <Text style={styles.tagline}>Can you survive the dungeon?</Text>
        <Text style={styles.hashtag}>#CryptoDungeon #Solana</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.bg,
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    borderColor: COLORS.accent,
    width: 320,
  },
  header: {
    color: COLORS.accent,
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 2,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.grayDark,
    marginVertical: 10,
  },
  mainTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 14,
  },
  deathColor: { color: COLORS.red },
  victoryColor: { color: COLORS.yellow },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 10,
  },
  heroEmoji: { fontSize: 32 },
  heroName: { color: COLORS.white, fontSize: FONTS.subtitle, fontWeight: 'bold' },
  hpText: { fontSize: FONTS.body },
  killedBy: {
    color: COLORS.red,
    fontSize: FONTS.body,
    marginBottom: 10,
  },
  statsBlock: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  statsTitle: {
    color: COLORS.gray,
    fontSize: FONTS.body,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  statLine: {
    color: COLORS.white,
    fontSize: FONTS.body,
    paddingVertical: 1,
  },
  footer: {
    alignItems: 'center',
  },
  skrName: {
    color: COLORS.accent,
    fontSize: FONTS.subtitle,
    fontWeight: 'bold',
  },
  totalStats: {
    color: COLORS.gray,
    fontSize: FONTS.small,
    marginTop: 2,
  },
  tagline: {
    color: COLORS.gray,
    fontSize: FONTS.small,
    fontStyle: 'italic',
    marginTop: 6,
  },
  hashtag: {
    color: COLORS.grayDark,
    fontSize: 10,
    marginTop: 4,
  },
});
