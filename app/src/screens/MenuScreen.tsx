import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { COLORS, FONTS } from '../theme';
import { useGameStore } from '../store/gameStore';
import { HEROES } from '../data/heroes';
import { getDisplayName } from '../utils/wallet';

export function MenuScreen() {
  const startNewGame = useGameStore(s => s.startNewGame);
  const selectHero = useGameStore(s => s.selectHero);
  const selectedHero = useGameStore(s => s.selectedHero);
  const meta = useGameStore(s => s.meta);
  const loadMeta = useGameStore(s => s.loadMeta);
  const wallet = useGameStore(s => s.wallet);
  const connectWallet = useGameStore(s => s.connectWallet);
  const disconnectWallet = useGameStore(s => s.disconnectWallet);
  const loadWallet = useGameStore(s => s.loadWallet);
  const goToProfile = useGameStore(s => s.goToProfile);

  useEffect(() => {
    loadMeta();
    loadWallet();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.titleBlock}>
        <Text style={styles.titleEmoji}>{'\u2694\uFE0F'}</Text>
        <Text style={styles.title}>CRYPTO DUNGEON</Text>
        <Text style={styles.subtitle}>Slay the FUD</Text>
      </View>

      <View style={styles.repBar}>
        <Text style={styles.repText}>Reputation: {meta.reputation}</Text>
        <Text style={styles.statsText}>
          Runs: {meta.totalRuns} | Wins: {meta.totalWins} | Best: Floor {meta.bestFloor}
        </Text>
      </View>

      <View style={styles.heroSection}>
        <Text style={styles.heroTitle}>Choose Your Hero</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.heroScroll}>
          {HEROES.map(hero => {
            const unlocked = meta.unlockedHeroes.includes(hero.id);
            const isSelected = selectedHero === hero.id && unlocked;
            return (
              <TouchableOpacity
                key={hero.id}
                style={[
                  styles.heroCard,
                  !unlocked && styles.heroLocked,
                  isSelected && styles.heroSelected,
                ]}
                onPress={() => unlocked && selectHero(hero.id)}
                disabled={!unlocked}
                activeOpacity={0.7}
              >
                <Text style={styles.heroEmoji}>{unlocked ? hero.emoji : '\u{1F512}'}</Text>
                <Text style={styles.heroName}>{hero.name}</Text>
                <Text style={styles.heroHp}>HP: {hero.hp}</Text>
                {unlocked ? (
                  <>
                    <Text style={styles.heroPassive}>{hero.passive}</Text>
                    <Text style={styles.heroDesc}>{hero.passiveDesc}</Text>
                  </>
                ) : (
                  <Text style={styles.heroLockText}>Rep {hero.reqReputation} to unlock</Text>
                )}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <TouchableOpacity style={styles.playBtn} onPress={() => startNewGame(selectedHero)} activeOpacity={0.7}>
        <Text style={styles.playBtnText}>ENTER DUNGEON</Text>
      </TouchableOpacity>

      <View style={styles.bottomRow}>
        {wallet.connected ? (
          <TouchableOpacity style={styles.walletConnected} onPress={disconnectWallet} activeOpacity={0.7}>
            <Text style={styles.walletConnectedText}>{'\u{1F517}'} {getDisplayName(wallet)}</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.walletBtn} onPress={connectWallet} activeOpacity={0.7}>
            <Text style={styles.walletBtnText}>Connect Wallet</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.profileBtn} onPress={goToProfile} activeOpacity={0.7}>
          <Text style={styles.profileBtnText}>{'\u{1F3C6}'} Profile</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.version}>v0.5 Sprint-5</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  titleBlock: { alignItems: 'center', marginBottom: 20 },
  titleEmoji: { fontSize: 48, marginBottom: 8 },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.white,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: FONTS.subtitle,
    color: COLORS.accent,
    marginTop: 4,
    fontWeight: 'bold',
  },
  repBar: {
    marginBottom: 16,
    alignItems: 'center',
  },
  repText: {
    color: COLORS.yellow,
    fontSize: FONTS.subtitle,
    fontWeight: 'bold',
  },
  statsText: {
    color: COLORS.gray,
    fontSize: FONTS.small,
    marginTop: 4,
  },
  heroSection: { width: '100%', marginBottom: 24 },
  heroTitle: {
    color: COLORS.gray,
    fontSize: FONTS.body,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  heroScroll: { paddingHorizontal: 4, gap: 10 },
  heroCard: {
    width: 130,
    backgroundColor: COLORS.bgCard,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.grayDark,
  },
  heroLocked: {
    borderColor: COLORS.grayDark,
    opacity: 0.45,
  },
  heroSelected: {
    borderColor: COLORS.accent,
    backgroundColor: '#1A2E2A',
  },
  heroEmoji: { fontSize: 36, marginBottom: 6 },
  heroName: { color: COLORS.white, fontSize: FONTS.body, fontWeight: 'bold', textAlign: 'center' },
  heroHp: { color: COLORS.red, fontSize: FONTS.small, fontWeight: 'bold', marginTop: 2 },
  heroPassive: { color: COLORS.accent, fontSize: 10, fontWeight: 'bold', textAlign: 'center', marginTop: 4 },
  heroDesc: { color: COLORS.gray, fontSize: 10, textAlign: 'center', marginTop: 2 },
  heroLockText: { color: COLORS.yellow, fontSize: 10, textAlign: 'center', marginTop: 4 },
  playBtn: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: 48,
    paddingVertical: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  playBtnText: {
    color: COLORS.bg,
    fontSize: FONTS.subtitle,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  bottomRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  walletBtn: {
    borderWidth: 1,
    borderColor: COLORS.purple,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  walletBtnText: {
    color: COLORS.purple,
    fontSize: FONTS.body,
    fontWeight: 'bold',
  },
  walletConnected: {
    borderWidth: 1,
    borderColor: COLORS.accent,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#1A2E2A',
  },
  walletConnectedText: {
    color: COLORS.accent,
    fontSize: FONTS.body,
    fontWeight: 'bold',
  },
  profileBtn: {
    borderWidth: 1,
    borderColor: COLORS.yellow,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  profileBtnText: {
    color: COLORS.yellow,
    fontSize: FONTS.body,
    fontWeight: 'bold',
  },
  version: {
    position: 'absolute',
    bottom: 40,
    color: COLORS.grayDark,
    fontSize: FONTS.small,
  },
});
