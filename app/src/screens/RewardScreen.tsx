import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, FONTS } from '../theme';
import { useGameStore } from '../store/gameStore';
import { Haptics } from '../utils/haptics';

export function RewardScreen() {
  const { floor, player, enemy, rewardCards } = useGameStore();
  const addCardToDeck = useGameStore(s => s.addCardToDeck);
  const skipReward = useGameStore(s => s.skipReward);

  const enemyName = enemy?.name || 'Enemy';

  return (
    <View style={styles.container}>
      <Text style={styles.title}>VICTORY</Text>
      <Text style={styles.subtitle}>{enemyName} Eliminated</Text>

      <View style={styles.rewardBox}>
        <Text style={styles.rewardLabel}>Rewards</Text>

        <Text style={styles.cardLabel}>Choose a card to add to your deck:</Text>
        {rewardCards.map((card, idx) => {
          const typeColor = card.type === 'attack' ? COLORS.red : card.type === 'defend' ? COLORS.blue : card.type === 'skill' ? COLORS.accent : COLORS.purple;
          return (
            <TouchableOpacity
              key={card.id + idx}
              style={[styles.cardRow, { borderLeftColor: typeColor, borderLeftWidth: 3 }]}
              onPress={() => { Haptics.medium(); addCardToDeck(card); }}
              activeOpacity={0.7}
            >
              <View style={styles.cardInfo}>
                <View style={styles.cardHeader}>
                  <Text style={styles.cardName}>{card.name}</Text>
                  <View style={[styles.costBadge, { backgroundColor: card.cost === 0 ? COLORS.accent : COLORS.yellow }]}>
                    <Text style={styles.costText}>{card.cost}</Text>
                  </View>
                </View>
                <Text style={styles.cardDesc}>{card.description}</Text>
                <Text style={[styles.rarityText, { color: typeColor }]}>
                  {card.rarity.toUpperCase()} {card.type.toUpperCase()}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      <TouchableOpacity style={styles.skipBtn} onPress={skipReward} activeOpacity={0.7}>
        <Text style={styles.skipBtnText}>SKIP - Continue</Text>
      </TouchableOpacity>

      <Text style={styles.floorInfo}>
        Cleared Floor {floor} | HP: {player.hp}/{player.maxHp} | Gold: {player.gold}
      </Text>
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
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: COLORS.accent,
    letterSpacing: 3,
  },
  subtitle: {
    fontSize: FONTS.subtitle,
    color: COLORS.gray,
    marginBottom: 24,
    marginTop: 4,
  },
  rewardBox: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 12,
    padding: 16,
    width: '100%',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.accent,
  },
  rewardLabel: {
    color: COLORS.accent,
    fontSize: FONTS.subtitle,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  cardLabel: {
    color: COLORS.gray,
    fontSize: FONTS.body,
    marginBottom: 8,
  },
  cardRow: {
    backgroundColor: COLORS.bg,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  cardInfo: { flex: 1 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  cardName: { color: COLORS.white, fontSize: FONTS.body, fontWeight: 'bold', flex: 1 },
  costBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  costText: { color: COLORS.bg, fontWeight: 'bold', fontSize: FONTS.small },
  cardDesc: { color: COLORS.gray, fontSize: FONTS.small, marginTop: 2 },
  rarityText: { fontSize: 10, fontWeight: 'bold', marginTop: 4 },
  skipBtn: {
    borderWidth: 1,
    borderColor: COLORS.grayDark,
    paddingHorizontal: 40,
    paddingVertical: 14,
    borderRadius: 8,
  },
  skipBtnText: {
    color: COLORS.gray,
    fontSize: FONTS.body,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  floorInfo: {
    color: COLORS.grayDark,
    fontSize: FONTS.small,
    marginTop: 16,
  },
});
