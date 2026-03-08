import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Animated } from 'react-native';
import { COLORS, FONTS } from '../theme';
import { useGameStore } from '../store/gameStore';
import { Haptics } from '../utils/haptics';

// Sparkle particle for upgrade effect
function SparkleParticle({ delay, x, y }: { delay: number; x: number; y: number }) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const timeout = setTimeout(() => {
      Animated.timing(anim, { toValue: 1, duration: 800, useNativeDriver: true }).start();
    }, delay);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <Animated.Text
      style={{
        position: 'absolute',
        left: x,
        top: y,
        fontSize: 16,
        opacity: anim.interpolate({ inputRange: [0, 0.3, 1], outputRange: [0, 1, 0] }),
        transform: [
          { translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [0, -30] }) },
          { scale: anim.interpolate({ inputRange: [0, 0.4, 1], outputRange: [0.3, 1.2, 0.5] }) },
        ],
      }}
    >
      {'\u2728'}
    </Animated.Text>
  );
}

export function RestScreen() {
  const { player, deck } = useGameStore();
  const rest = useGameStore(s => s.rest);
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [upgradeFlash, setUpgradeFlash] = useState<number | null>(null);
  const flashAnim = useRef(new Animated.Value(0)).current;

  const healAmount = Math.floor(player.maxHp * 0.3);
  const upgradableCards = deck.filter(c => !c.upgraded);

  const handleHeal = () => {
    Haptics.medium();
    rest('heal');
  };

  const handleUpgrade = (idx: number) => {
    Haptics.doubleTap();
    setUpgradeFlash(idx);
    Animated.sequence([
      Animated.timing(flashAnim, { toValue: 1, duration: 200, useNativeDriver: false }),
      Animated.timing(flashAnim, { toValue: 0, duration: 300, useNativeDriver: false }),
    ]).start(() => {
      rest('upgrade', idx);
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>{'\u{1F525}'}</Text>
      <Text style={styles.title}>Rest Site</Text>
      <Text style={styles.subtitle}>Take a moment to recover</Text>

      <View style={styles.hpInfo}>
        <Text style={styles.hpText}>{'\u2764\uFE0F'} {player.hp}/{player.maxHp}</Text>
      </View>

      {!showUpgrade ? (
        <View style={styles.optionsContainer}>
          <TouchableOpacity style={styles.optionBtn} onPress={handleHeal} activeOpacity={0.7}>
            <Text style={styles.optionIcon}>{'\u2764\uFE0F'}</Text>
            <Text style={styles.optionLabel}>Rest</Text>
            <Text style={styles.optionDesc}>Heal {healAmount} HP ({Math.round((healAmount / player.maxHp) * 100)}% of max)</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.optionBtn, styles.upgradeBtn]}
            onPress={() => setShowUpgrade(true)}
            activeOpacity={0.7}
            disabled={upgradableCards.length === 0}
          >
            <Text style={styles.optionIcon}>{'\u2B06\uFE0F'}</Text>
            <Text style={styles.optionLabel}>Upgrade</Text>
            <Text style={styles.optionDesc}>
              {upgradableCards.length > 0
                ? `Upgrade a card (${upgradableCards.length} available)`
                : 'No cards to upgrade'}
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.upgradeContainer}>
          <Text style={styles.upgradeTitle}>{'\u2728'} Choose a card to upgrade:</Text>
          <ScrollView style={styles.cardList}>
            {deck.map((card, idx) => {
              if (card.upgraded) return null;
              const isFlashing = upgradeFlash === idx;
              return (
                <View key={card.id + idx} style={{ position: 'relative' }}>
                  <Animated.View
                    style={[
                      styles.cardRow,
                      isFlashing && {
                        backgroundColor: flashAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [COLORS.bgCard, COLORS.purple],
                        }),
                        borderColor: flashAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [COLORS.grayDark, COLORS.yellow],
                        }),
                      },
                    ]}
                  >
                    <TouchableOpacity
                      style={styles.cardRowInner}
                      onPress={() => handleUpgrade(idx)}
                      activeOpacity={0.7}
                    >
                      <View style={styles.cardInfo}>
                        <Text style={styles.cardName}>{card.name}</Text>
                        <Text style={styles.cardDesc}>{card.description}</Text>
                      </View>
                      <Text style={styles.upgradeArrow}>{'\u2B06\uFE0F'}</Text>
                    </TouchableOpacity>
                  </Animated.View>
                  {isFlashing && (
                    <>
                      <SparkleParticle delay={0} x={20} y={5} />
                      <SparkleParticle delay={100} x={80} y={-5} />
                      <SparkleParticle delay={200} x={140} y={8} />
                      <SparkleParticle delay={150} x={200} y={0} />
                      <SparkleParticle delay={250} x={50} y={15} />
                    </>
                  )}
                </View>
              );
            })}
          </ScrollView>
          <TouchableOpacity style={styles.backBtn} onPress={() => setShowUpgrade(false)} activeOpacity={0.7}>
            <Text style={styles.backBtnText}>BACK</Text>
          </TouchableOpacity>
        </View>
      )}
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
  icon: { fontSize: 52, marginBottom: 8 },
  title: {
    fontSize: FONTS.title,
    fontWeight: 'bold',
    color: COLORS.yellow,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: FONTS.body,
    color: COLORS.gray,
    marginBottom: 24,
  },
  hpInfo: { marginBottom: 24 },
  hpText: { color: COLORS.red, fontSize: FONTS.subtitle, fontWeight: 'bold' },
  optionsContainer: { width: '100%', gap: 16 },
  optionBtn: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: COLORS.accent,
  },
  upgradeBtn: { borderColor: COLORS.purple },
  optionIcon: { fontSize: 36, marginBottom: 8 },
  optionLabel: {
    color: COLORS.white,
    fontSize: FONTS.subtitle,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  optionDesc: {
    color: COLORS.gray,
    fontSize: FONTS.body,
    textAlign: 'center',
  },
  upgradeContainer: { width: '100%', flex: 1, maxHeight: 400 },
  upgradeTitle: {
    color: COLORS.purple,
    fontSize: FONTS.subtitle,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  cardList: { flex: 1 },
  cardRow: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: COLORS.grayDark,
    overflow: 'hidden',
  },
  cardRowInner: {
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardInfo: { flex: 1 },
  cardName: { color: COLORS.white, fontSize: FONTS.body, fontWeight: 'bold' },
  cardDesc: { color: COLORS.gray, fontSize: FONTS.small, marginTop: 2 },
  upgradeArrow: { fontSize: 22, marginLeft: 12 },
  backBtn: {
    marginTop: 12,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.grayDark,
    borderRadius: 8,
  },
  backBtnText: { color: COLORS.gray, fontSize: FONTS.body, fontWeight: 'bold' },
});
