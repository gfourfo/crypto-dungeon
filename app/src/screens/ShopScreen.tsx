import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { COLORS, FONTS } from '../theme';
import { useGameStore } from '../store/gameStore';
import { Haptics } from '../utils/haptics';

export function ShopScreen() {
  const { shopItems, player, deck, relics } = useGameStore();
  const buyShopItem = useGameStore(s => s.buyShopItem);
  const removeCard = useGameStore(s => s.removeCard);
  const goToMap = useGameStore(s => s.goToMap);
  const [showRemove, setShowRemove] = useState(false);

  const removeCost = 75;
  const hasDiscount = relics.some(r => r.effect.type === 'shop_discount');

  const getDisplayCost = (cost: number) => {
    if (hasDiscount) return Math.floor(cost * 0.8);
    return cost;
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.title}>Shop</Text>
        <Text style={styles.goldText}>{player.gold} Gold</Text>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {/* Shop items */}
        {shopItems.map((item, idx) => {
          const displayCost = getDisplayCost(item.cost);
          const canBuy = !item.sold && player.gold >= displayCost;
          return (
            <TouchableOpacity
              key={idx}
              style={[styles.itemRow, item.sold && styles.itemSold]}
              onPress={() => { if (canBuy) { Haptics.medium(); buyShopItem(idx); } }}
              disabled={!canBuy}
              activeOpacity={0.7}
            >
              <View style={styles.itemInfo}>
                {item.type === 'card' && item.card && (
                  <>
                    <Text style={styles.itemName}>{item.card.name}</Text>
                    <Text style={styles.itemDesc}>{item.card.description}</Text>
                    <Text style={[styles.itemType, { color: item.card.type === 'attack' ? COLORS.red : item.card.type === 'defend' ? COLORS.blue : COLORS.accent }]}>
                      {item.card.type.toUpperCase()} | Cost: {item.card.cost}
                    </Text>
                  </>
                )}
                {item.type === 'relic' && item.relic && (
                  <>
                    <Text style={styles.itemName}>{item.relic.emoji} {item.relic.name}</Text>
                    <Text style={styles.itemDesc}>{item.relic.description}</Text>
                    <Text style={[styles.itemType, { color: COLORS.purple }]}>RELIC</Text>
                  </>
                )}
              </View>
              <View style={styles.priceContainer}>
                {item.sold ? (
                  <Text style={styles.soldText}>SOLD</Text>
                ) : (
                  <Text style={[styles.priceText, !canBuy && styles.priceCantAfford]}>
                    {displayCost}g
                  </Text>
                )}
              </View>
            </TouchableOpacity>
          );
        })}

        {/* Remove card option */}
        <TouchableOpacity
          style={[styles.itemRow, styles.removeRow]}
          onPress={() => setShowRemove(!showRemove)}
          activeOpacity={0.7}
        >
          <View style={styles.itemInfo}>
            <Text style={styles.itemName}>Remove a Card</Text>
            <Text style={styles.itemDesc}>Thin your deck for better draws</Text>
          </View>
          <Text style={[styles.priceText, player.gold < removeCost && styles.priceCantAfford]}>
            {removeCost}g
          </Text>
        </TouchableOpacity>

        {showRemove && (
          <View style={styles.removeList}>
            {deck.map((card, idx) => (
              <TouchableOpacity
                key={card.id + idx}
                style={styles.removeCardRow}
                onPress={() => {
                  removeCard(idx, removeCost);
                  setShowRemove(false);
                }}
                disabled={player.gold < removeCost}
                activeOpacity={0.7}
              >
                <Text style={styles.removeCardName}>{card.name}</Text>
                <Text style={styles.removeCardDesc}>{card.description}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>

      <TouchableOpacity style={styles.leaveBtn} onPress={goToMap} activeOpacity={0.7}>
        <Text style={styles.leaveBtnText}>LEAVE SHOP</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg, paddingTop: 48 },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  title: { color: COLORS.accent, fontSize: FONTS.title, fontWeight: 'bold' },
  goldText: { color: COLORS.yellow, fontSize: FONTS.subtitle, fontWeight: 'bold' },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 16, paddingBottom: 16 },
  itemRow: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 10,
    padding: 14,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.grayDark,
  },
  itemSold: { opacity: 0.3 },
  itemInfo: { flex: 1 },
  itemName: { color: COLORS.white, fontSize: FONTS.body, fontWeight: 'bold' },
  itemDesc: { color: COLORS.gray, fontSize: FONTS.small, marginTop: 2 },
  itemType: { fontSize: 10, fontWeight: 'bold', marginTop: 4 },
  priceContainer: { marginLeft: 12 },
  priceText: {
    color: COLORS.yellow,
    fontSize: FONTS.subtitle,
    fontWeight: 'bold',
  },
  priceCantAfford: { color: COLORS.red },
  soldText: { color: COLORS.grayDark, fontSize: FONTS.body, fontWeight: 'bold' },
  removeRow: { borderColor: COLORS.red },
  removeList: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 10,
    padding: 8,
    marginBottom: 8,
  },
  removeCardRow: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.grayDark,
  },
  removeCardName: { color: COLORS.white, fontSize: FONTS.body, fontWeight: 'bold' },
  removeCardDesc: { color: COLORS.gray, fontSize: FONTS.small },
  leaveBtn: {
    backgroundColor: COLORS.accentDark,
    margin: 16,
    marginBottom: 36,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  leaveBtnText: { color: COLORS.white, fontSize: FONTS.body, fontWeight: 'bold', letterSpacing: 1 },
});
