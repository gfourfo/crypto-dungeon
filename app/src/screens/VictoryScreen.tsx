import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { COLORS, FONTS } from '../theme';
import { useGameStore } from '../store/gameStore';
import { getHero } from '../data/heroes';
import { shareToX } from '../utils/share';
import { getDisplayName } from '../utils/wallet';
import { Haptics } from '../utils/haptics';

export function VictoryScreen() {
  const { floor, player, relics, deck, runStats, meta, wallet } = useGameStore();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const crownScale = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Haptics.doubleTap();
    setTimeout(() => Haptics.long(), 300);
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.sequence([
        Animated.timing(crownScale, { toValue: 1.4, duration: 400, useNativeDriver: true }),
        Animated.timing(crownScale, { toValue: 1, duration: 200, useNativeDriver: true }),
      ]),
    ]).start();
  }, []);
  const goToMenu = useGameStore(s => s.goToMenu);
  const startNewGame = useGameStore(s => s.startNewGame);
  const hero = getHero(runStats.heroId);

  const handleShare = () => {
    shareToX({
      trigger: 'victory',
      heroName: hero.name,
      heroEmoji: hero.emoji,
      floor,
      enemiesDefeated: runStats.enemiesDefeated,
      cardsPlayed: runStats.cardsPlayed,
      reputation: meta.reputation,
      skrName: getDisplayName(wallet),
    });
  };

  return (
    <View style={styles.container}>
      <Animated.Text style={[styles.crown, { opacity: fadeAnim, transform: [{ scale: crownScale }] }]}>{'\u{1F451}'}</Animated.Text>
      <Text style={styles.title}>CHAIN HALT DEFEATED!</Text>
      <Text style={styles.subtitle}>The blockchain is restored</Text>

      <View style={styles.heroInfo}>
        <Text style={styles.heroEmoji}>{hero.emoji}</Text>
        <Text style={styles.heroName}>{hero.name}</Text>
      </View>

      <View style={styles.statsBox}>
        <Text style={styles.statLabel}>Victory Stats</Text>
        <StatRow label="Floors Cleared" value={String(floor)} />
        <StatRow label="Final HP" value={`${player.hp}/${player.maxHp}`} color={COLORS.accent} />
        <StatRow label="Enemies Defeated" value={String(runStats.enemiesDefeated)} />
        <StatRow label="Cards Played" value={String(runStats.cardsPlayed)} />
        <StatRow label="Gold Earned" value={String(runStats.goldEarned)} color={COLORS.yellow} />
        <StatRow label="Deck Size" value={String(deck.length)} />
        <StatRow label="Relics" value={relics.length > 0 ? relics.map(r => r.emoji).join(' ') : 'None'} />
      </View>

      <View style={styles.repBox}>
        <Text style={styles.repGain}>+100 Reputation</Text>
        <Text style={styles.repTotal}>Total: {meta.reputation}</Text>
      </View>

      <TouchableOpacity style={styles.shareBtn} onPress={handleShare} activeOpacity={0.7}>
        <Text style={styles.shareText}>{'\u{1F4E4}'} SHARE TO X</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.playAgainBtn} onPress={() => startNewGame()} activeOpacity={0.7}>
        <Text style={styles.playAgainText}>PLAY AGAIN</Text>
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
  crown: { fontSize: 56, marginBottom: 4 },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: COLORS.yellow,
    letterSpacing: 2,
    textAlign: 'center',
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
    borderColor: COLORS.yellow,
  },
  statLabel: {
    color: COLORS.yellow,
    fontSize: FONTS.subtitle,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  repBox: {
    backgroundColor: COLORS.yellow,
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
  playAgainBtn: {
    backgroundColor: COLORS.yellow,
    paddingHorizontal: 40,
    paddingVertical: 14,
    borderRadius: 8,
    marginBottom: 12,
  },
  playAgainText: {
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
