import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { COLORS, FONTS } from '../theme';
import { useGameStore } from '../store/gameStore';
import { getHero } from '../data/heroes';
import { calculateReputation } from '../engine/metaProgress';
import { shareToX } from '../utils/share';
import { getDisplayName } from '../utils/wallet';
import { Haptics } from '../utils/haptics';

export function DeathScreen() {
  const { floor, player, runStats, meta, area, wallet } = useGameStore();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const skullScale = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Haptics.long();
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.sequence([
        Animated.timing(skullScale, { toValue: 1.3, duration: 300, useNativeDriver: true }),
        Animated.timing(skullScale, { toValue: 1, duration: 200, useNativeDriver: true }),
      ]),
    ]).start();
  }, []);
  const goToMenu = useGameStore(s => s.goToMenu);
  const startNewGame = useGameStore(s => s.startNewGame);
  const hero = getHero(runStats.heroId);

  const repGain = calculateReputation(runStats, false, area - 1, 0);

  const handleShare = () => {
    shareToX({
      trigger: 'death',
      heroName: hero.name,
      heroEmoji: hero.emoji,
      floor: runStats.floorsCleared,
      killedBy: runStats.killedBy,
      enemiesDefeated: runStats.enemiesDefeated,
      cardsPlayed: runStats.cardsPlayed,
      reputation: meta.reputation,
      skrName: getDisplayName(wallet),
    });
  };

  return (
    <View style={styles.container}>
      <Animated.Text style={[styles.skull, { opacity: fadeAnim, transform: [{ scale: skullScale }] }]}>{'\u{1F480}'}</Animated.Text>
      <Text style={styles.title}>LIQUIDATED</Text>
      <Text style={styles.subtitle}>Your wallet has been drained</Text>

      <View style={styles.heroInfo}>
        <Text style={styles.heroEmoji}>{hero.emoji}</Text>
        <Text style={styles.heroName}>{hero.name}</Text>
      </View>

      <View style={styles.statsBox}>
        <Text style={styles.statLabel}>Run Summary</Text>
        <StatRow label="Killed By" value={runStats.killedBy || 'Unknown'} color={COLORS.red} />
        <StatRow label="Floors Cleared" value={String(runStats.floorsCleared)} />
        <StatRow label="Enemies Defeated" value={String(runStats.enemiesDefeated)} />
        <StatRow label="Cards Played" value={String(runStats.cardsPlayed)} />
        <StatRow label="Gold Earned" value={String(runStats.goldEarned)} color={COLORS.yellow} />
        <StatRow label="Final HP" value={`0/${player.maxHp}`} color={COLORS.red} />
      </View>

      <View style={styles.repBox}>
        <Text style={styles.repGain}>+{repGain} Reputation</Text>
        <Text style={styles.repTotal}>Total: {meta.reputation}</Text>
      </View>

      <TouchableOpacity style={styles.shareBtn} onPress={handleShare} activeOpacity={0.7}>
        <Text style={styles.shareText}>{'\u{1F4E4}'} SHARE TO X</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.retryBtn} onPress={() => startNewGame()} activeOpacity={0.7}>
        <Text style={styles.retryText}>TRY AGAIN</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.menuBtn} onPress={goToMenu} activeOpacity={0.7}>
        <Text style={styles.menuText}>MAIN MENU</Text>
      </TouchableOpacity>
    </View>
  );
}

function StatRow({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <View style={statStyles.row}>
      <Text style={statStyles.key}>{label}</Text>
      <Text style={[statStyles.val, color ? { color } : null]}>{value}</Text>
    </View>
  );
}
const statStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.grayDark,
  },
  key: { color: COLORS.gray, fontSize: FONTS.body },
  val: { color: COLORS.white, fontSize: FONTS.body, fontWeight: 'bold' },
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  skull: { fontSize: 56, marginBottom: 4 },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.red,
    letterSpacing: 3,
  },
  subtitle: {
    fontSize: FONTS.body,
    color: COLORS.gray,
    marginBottom: 16,
    marginTop: 4,
  },
  heroInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
  },
  heroEmoji: { fontSize: 28 },
  heroName: { color: COLORS.white, fontSize: FONTS.subtitle, fontWeight: 'bold' },
  statsBox: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 12,
    padding: 16,
    width: '100%',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.red,
  },
  statLabel: {
    color: COLORS.red,
    fontSize: FONTS.subtitle,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  repBox: {
    backgroundColor: COLORS.accent,
    borderRadius: 8,
    paddingHorizontal: 24,
    paddingVertical: 10,
    marginBottom: 20,
    alignItems: 'center',
  },
  repGain: {
    color: COLORS.bg,
    fontSize: FONTS.subtitle,
    fontWeight: 'bold',
  },
  repTotal: {
    color: COLORS.bg,
    fontSize: FONTS.small,
    opacity: 0.8,
  },
  shareBtn: {
    backgroundColor: COLORS.blue,
    paddingHorizontal: 40,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  shareText: {
    color: COLORS.white,
    fontSize: FONTS.body,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  retryBtn: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: 40,
    paddingVertical: 14,
    borderRadius: 8,
    marginBottom: 12,
  },
  retryText: {
    color: COLORS.bg,
    fontSize: FONTS.subtitle,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  menuBtn: {
    borderWidth: 1,
    borderColor: COLORS.grayDark,
    paddingHorizontal: 40,
    paddingVertical: 12,
    borderRadius: 8,
  },
  menuText: {
    color: COLORS.gray,
    fontSize: FONTS.body,
    fontWeight: 'bold',
  },
});
