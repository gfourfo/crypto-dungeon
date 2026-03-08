import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { COLORS, FONTS } from '../theme';
import { useGameStore } from '../store/gameStore';
import { HEROES } from '../data/heroes';
import { getDisplayName } from '../utils/wallet';

export function ProfileScreen() {
  const meta = useGameStore(s => s.meta);
  const wallet = useGameStore(s => s.wallet);
  const goToMenu = useGameStore(s => s.goToMenu);

  const displayName = getDisplayName(wallet);
  const unlocked = HEROES.filter(h => meta.unlockedHeroes.includes(h.id));
  const locked = HEROES.filter(h => !meta.unlockedHeroes.includes(h.id));

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TouchableOpacity style={styles.backBtn} onPress={goToMenu} activeOpacity={0.7}>
        <Text style={styles.backText}>{'\u2190'} Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>{'\u{1F3C6}'} Profile</Text>
      <Text style={styles.playerName}>{displayName}</Text>

      {wallet.connected && (
        <View style={styles.walletBadge}>
          <Text style={styles.walletBadgeText}>{'\u{1F517}'} Wallet Connected</Text>
        </View>
      )}

      <View style={styles.statsBox}>
        <Text style={styles.sectionTitle}>Career Stats</Text>
        <StatRow label="Total Reputation" value={String(meta.reputation)} color={COLORS.yellow} />
        <StatRow label="Total Runs" value={String(meta.totalRuns)} />
        <StatRow label="Total Wins" value={String(meta.totalWins)} color={COLORS.accent} />
        <StatRow label="Best Floor" value={String(meta.bestFloor)} />
        <StatRow label="Win Rate" value={meta.totalRuns > 0 ? `${Math.round(meta.totalWins / meta.totalRuns * 100)}%` : '0%'} />
      </View>

      <View style={styles.heroesBox}>
        <Text style={styles.sectionTitle}>Heroes Unlocked ({unlocked.length}/{HEROES.length})</Text>
        {unlocked.map(hero => (
          <View key={hero.id} style={styles.heroRow}>
            <Text style={styles.heroEmoji}>{hero.emoji}</Text>
            <View style={styles.heroInfo}>
              <Text style={styles.heroName}>{hero.name}</Text>
              <Text style={styles.heroPassive}>{hero.passiveDesc}</Text>
            </View>
          </View>
        ))}
        {locked.map(hero => (
          <View key={hero.id} style={[styles.heroRow, styles.heroLocked]}>
            <Text style={styles.heroEmoji}>{'\u{1F512}'}</Text>
            <View style={styles.heroInfo}>
              <Text style={styles.heroNameLocked}>{hero.name}</Text>
              <Text style={styles.heroLockReq}>Reputation {hero.reqReputation} to unlock</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.leaderboardBox}>
        <Text style={styles.sectionTitle}>{'\u{1F4CA}'} Leaderboard</Text>
        <Text style={styles.leaderboardNote}>Local scores - connect wallet for .skr identity</Text>
        <View style={styles.lbRow}>
          <Text style={styles.lbRank}>#1</Text>
          <Text style={styles.lbName}>{displayName}</Text>
          <Text style={styles.lbScore}>Floor {meta.bestFloor}</Text>
        </View>
        <View style={[styles.lbRow, { opacity: 0.5 }]}>
          <Text style={styles.lbRank}>#2</Text>
          <Text style={styles.lbName}>---</Text>
          <Text style={styles.lbScore}>---</Text>
        </View>
        <View style={[styles.lbRow, { opacity: 0.3 }]}>
          <Text style={styles.lbRank}>#3</Text>
          <Text style={styles.lbName}>---</Text>
          <Text style={styles.lbScore}>---</Text>
        </View>
      </View>
    </ScrollView>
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
    paddingVertical: 6,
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
  },
  content: {
    padding: 24,
    paddingTop: 48,
    paddingBottom: 40,
  },
  backBtn: {
    marginBottom: 16,
  },
  backText: {
    color: COLORS.accent,
    fontSize: FONTS.subtitle,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: 4,
  },
  playerName: {
    fontSize: FONTS.subtitle,
    color: COLORS.accent,
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 12,
  },
  walletBadge: {
    alignSelf: 'center',
    backgroundColor: '#1A2E2A',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 4,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.accent,
  },
  walletBadgeText: {
    color: COLORS.accent,
    fontSize: FONTS.small,
    fontWeight: 'bold',
  },
  statsBox: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.grayDark,
  },
  sectionTitle: {
    color: COLORS.white,
    fontSize: FONTS.subtitle,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  heroesBox: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.grayDark,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.grayDark,
  },
  heroLocked: { opacity: 0.4 },
  heroEmoji: { fontSize: 28 },
  heroInfo: { flex: 1 },
  heroName: { color: COLORS.white, fontSize: FONTS.body, fontWeight: 'bold' },
  heroNameLocked: { color: COLORS.gray, fontSize: FONTS.body, fontWeight: 'bold' },
  heroPassive: { color: COLORS.gray, fontSize: FONTS.small },
  heroLockReq: { color: COLORS.yellow, fontSize: FONTS.small },
  leaderboardBox: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.grayDark,
  },
  leaderboardNote: {
    color: COLORS.grayDark,
    fontSize: FONTS.small,
    fontStyle: 'italic',
    marginBottom: 10,
  },
  lbRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.grayDark,
  },
  lbRank: {
    color: COLORS.yellow,
    fontSize: FONTS.subtitle,
    fontWeight: 'bold',
    width: 40,
  },
  lbName: {
    color: COLORS.white,
    fontSize: FONTS.body,
    flex: 1,
  },
  lbScore: {
    color: COLORS.accent,
    fontSize: FONTS.body,
    fontWeight: 'bold',
  },
});
