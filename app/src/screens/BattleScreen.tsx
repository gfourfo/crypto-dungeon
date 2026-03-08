import React, { useRef, useState, useEffect, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Animated } from 'react-native';
import { COLORS, FONTS } from '../theme';
import { useGameStore } from '../store/gameStore';
import { Card } from '../types';
import { Haptics } from '../utils/haptics';

// ─── Floating Damage Number ───
function FloatingDamage({ value, color, onDone }: { value: number; color: string; onDone: () => void }) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: 1,
      duration: 900,
      useNativeDriver: true,
    }).start(() => onDone());
  }, []);

  return (
    <Animated.Text
      style={[
        floatStyles.text,
        {
          color,
          opacity: anim.interpolate({ inputRange: [0, 0.3, 1], outputRange: [0, 1, 0] }),
          transform: [
            { translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [0, -60] }) },
            { scale: anim.interpolate({ inputRange: [0, 0.2, 0.5, 1], outputRange: [0.5, 1.4, 1.1, 0.8] }) },
          ],
        },
      ]}
    >
      -{value}
    </Animated.Text>
  );
}
const floatStyles = StyleSheet.create({
  text: { position: 'absolute', fontSize: 28, fontWeight: 'bold', zIndex: 100, textShadowColor: '#000', textShadowOffset: { width: 1, height: 1 }, textShadowRadius: 3 },
});

// ─── HP Bar ───
function HPBar({ current, max, color }: { current: number; max: number; color: string }) {
  const pct = Math.max(0, Math.min(100, (current / max) * 100));
  return (
    <View style={hpStyles.track}>
      <View style={[hpStyles.fill, { width: `${pct}%`, backgroundColor: color }]} />
      <Text style={hpStyles.text}>{current}/{max}</Text>
    </View>
  );
}
const hpStyles = StyleSheet.create({
  track: { height: 20, backgroundColor: COLORS.grayDark, borderRadius: 10, overflow: 'hidden', justifyContent: 'center' },
  fill: { position: 'absolute', left: 0, top: 0, bottom: 0, borderRadius: 10 },
  text: { color: COLORS.white, fontSize: FONTS.small, fontWeight: 'bold', textAlign: 'center' },
});

// ─── Intent Badge ───
function IntentBadge({ intent }: { intent: { type: string; value: number } }) {
  const icons: Record<string, string> = { attack: '\u2694\uFE0F', defend: '\u{1F6E1}\uFE0F', buff: '\u2B06\uFE0F', debuff: '\u2B07\uFE0F' };
  const colors: Record<string, string> = { attack: COLORS.red, defend: COLORS.blue, buff: COLORS.yellow, debuff: COLORS.purple };
  return (
    <View style={[intentStyles.badge, { borderColor: colors[intent.type] || COLORS.gray, backgroundColor: `${colors[intent.type] || COLORS.gray}20` }]}>
      <Text style={[intentStyles.text, { color: colors[intent.type] || COLORS.gray }]}>
        {icons[intent.type] || '?'} {intent.value}
      </Text>
    </View>
  );
}
const intentStyles = StyleSheet.create({
  badge: { borderWidth: 1.5, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 3 },
  text: { fontSize: FONTS.body, fontWeight: 'bold' },
});

// ─── Card View ───
function CardView({ card, canPlay, frozen, onPlay, animating }: { card: Card; canPlay: boolean; frozen: boolean; onPlay: () => void; animating: boolean }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(1)).current;
  const translateYAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (animating) {
      Animated.parallel([
        Animated.timing(scaleAnim, { toValue: 0.3, duration: 300, useNativeDriver: true }),
        Animated.timing(opacityAnim, { toValue: 0, duration: 300, useNativeDriver: true }),
        Animated.timing(translateYAnim, { toValue: -200, duration: 300, useNativeDriver: true }),
      ]).start();
    }
  }, [animating]);

  const typeColors: Record<string, string> = { attack: COLORS.red, defend: COLORS.blue, skill: COLORS.accent, power: COLORS.purple };
  const borderColor = typeColors[card.type] || COLORS.grayDark;
  const costColor = card.cost === 0 ? COLORS.accent : card.cost <= 2 ? COLORS.yellow : COLORS.red;

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }, { translateY: translateYAnim }], opacity: opacityAnim }}>
      <TouchableOpacity
        style={[
          cardStyles.card,
          { borderColor: canPlay ? borderColor : COLORS.grayDark },
          !canPlay && cardStyles.cardDisabled,
          frozen && cardStyles.cardFrozen,
        ]}
        onPress={onPlay}
        disabled={!canPlay || frozen}
        activeOpacity={0.7}
      >
        {frozen && <Text style={cardStyles.frozenIcon}>{'\u{1F512}'}</Text>}
        <View style={cardStyles.header}>
          <View style={[cardStyles.costBadge, { backgroundColor: costColor }]}>
            <Text style={cardStyles.costText}>{card.cost}</Text>
          </View>
          <Text style={cardStyles.name} numberOfLines={1}>{card.name}</Text>
        </View>
        <View style={[cardStyles.typeBadge, { backgroundColor: typeColors[card.type] || COLORS.gray }]}>
          <Text style={cardStyles.typeText}>{card.type.toUpperCase()}</Text>
        </View>
        <Text style={cardStyles.desc} numberOfLines={2}>{card.description}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}
const cardStyles = StyleSheet.create({
  card: {
    width: 115,
    backgroundColor: COLORS.bgCard,
    borderRadius: 10,
    padding: 10,
    marginHorizontal: 4,
    borderWidth: 1.5,
  },
  cardDisabled: { opacity: 0.35 },
  cardFrozen: { opacity: 0.5, borderColor: COLORS.blue },
  frozenIcon: { position: 'absolute', top: 2, right: 4, fontSize: 14, zIndex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
  costBadge: { width: 22, height: 22, borderRadius: 11, justifyContent: 'center', alignItems: 'center', marginRight: 5 },
  costText: { color: COLORS.bg, fontSize: FONTS.card, fontWeight: 'bold' },
  name: { color: COLORS.white, fontSize: FONTS.card, fontWeight: 'bold', flex: 1 },
  typeBadge: { alignSelf: 'flex-start', borderRadius: 4, paddingHorizontal: 6, paddingVertical: 2, marginBottom: 4 },
  typeText: { color: COLORS.bg, fontSize: 9, fontWeight: 'bold' },
  desc: { color: COLORS.gray, fontSize: 10, lineHeight: 14 },
});

// ─── Main Battle Screen ───
export function BattleScreen() {
  const { player, enemy, battle, floor, relics } = useGameStore();
  const playCard = useGameStore(s => s.playCard);
  const endTurn = useGameStore(s => s.endTurn);

  // Animation state
  const [animatingCardIdx, setAnimatingCardIdx] = useState<number | null>(null);
  const [damageFloats, setDamageFloats] = useState<{ id: number; value: number; color: string }[]>([]);
  const floatCounter = useRef(0);

  // Enemy hit flash
  const enemyFlash = useRef(new Animated.Value(1)).current;
  const enemyShake = useRef(new Animated.Value(0)).current;

  // Boss entrance
  const bossScale = useRef(new Animated.Value(0.3)).current;
  const bossGlow = useRef(new Animated.Value(0)).current;
  const [bossEntranceDone, setBossEntranceDone] = useState(false);

  const prevEnemyHp = useRef(enemy?.hp ?? 0);

  const isBoss = enemy?.type === 'boss';

  // Boss entrance animation
  useEffect(() => {
    if (isBoss && !bossEntranceDone) {
      Haptics.heavy();
      Animated.sequence([
        Animated.timing(bossScale, { toValue: 1.2, duration: 400, useNativeDriver: true }),
        Animated.timing(bossScale, { toValue: 1, duration: 200, useNativeDriver: true }),
      ]).start(() => setBossEntranceDone(true));
      Animated.loop(
        Animated.sequence([
          Animated.timing(bossGlow, { toValue: 1, duration: 1500, useNativeDriver: false }),
          Animated.timing(bossGlow, { toValue: 0, duration: 1500, useNativeDriver: false }),
        ])
      ).start();
    } else if (!isBoss) {
      bossScale.setValue(1);
      setBossEntranceDone(true);
    }
  }, [isBoss]);

  // Detect enemy HP changes for damage float
  useEffect(() => {
    if (!enemy) return;
    const diff = prevEnemyHp.current - enemy.hp;
    if (diff > 0) {
      Haptics.medium();
      const id = ++floatCounter.current;
      setDamageFloats(prev => [...prev, { id, value: diff, color: COLORS.red }]);
      // Flash enemy
      Animated.sequence([
        Animated.timing(enemyFlash, { toValue: 0.2, duration: 60, useNativeDriver: true }),
        Animated.timing(enemyFlash, { toValue: 1, duration: 60, useNativeDriver: true }),
        Animated.timing(enemyFlash, { toValue: 0.2, duration: 60, useNativeDriver: true }),
        Animated.timing(enemyFlash, { toValue: 1, duration: 100, useNativeDriver: true }),
      ]).start();
      // Shake
      Animated.sequence([
        Animated.timing(enemyShake, { toValue: 8, duration: 40, useNativeDriver: true }),
        Animated.timing(enemyShake, { toValue: -8, duration: 40, useNativeDriver: true }),
        Animated.timing(enemyShake, { toValue: 5, duration: 40, useNativeDriver: true }),
        Animated.timing(enemyShake, { toValue: 0, duration: 40, useNativeDriver: true }),
      ]).start();
    }
    prevEnemyHp.current = enemy.hp;
  }, [enemy?.hp]);

  const handlePlayCard = useCallback((idx: number) => {
    Haptics.light();
    setAnimatingCardIdx(idx);
    setTimeout(() => {
      playCard(idx);
      setAnimatingCardIdx(null);
    }, 250);
  }, [playCard]);

  const handleEndTurn = useCallback(() => {
    Haptics.light();
    endTurn();
  }, [endTurn]);

  const removeDamageFloat = useCallback((id: number) => {
    setDamageFloats(prev => prev.filter(f => f.id !== id));
  }, []);

  if (!enemy) return null;

  const bossAnimScale = isBoss && !bossEntranceDone ? bossScale : undefined;
  const bossBorderColor = isBoss
    ? bossGlow.interpolate({ inputRange: [0, 1], outputRange: [COLORS.red, COLORS.yellow] })
    : undefined;

  return (
    <View style={styles.container}>
      {/* Top bar */}
      <View style={styles.topBar}>
        <Text style={styles.floorText}>Floor {floor}</Text>
        <Text style={styles.goldText}>{'\u{1FA99}'} {player.gold}</Text>
        {relics.length > 0 && <Text style={styles.relicIcons}>{relics.map(r => r.emoji).join(' ')}</Text>}
      </View>

      {/* Enemy zone */}
      <Animated.View style={[
        styles.enemyZone,
        { opacity: enemyFlash, transform: [{ translateX: enemyShake }, ...(bossAnimScale ? [{ scale: bossAnimScale }] : [])] },
      ]}>
        {isBoss && (
          <Animated.View style={[styles.bossAura, bossBorderColor ? { borderColor: bossBorderColor } : null]} />
        )}
        <Text style={[styles.enemyEmoji, isBoss && styles.bossEmoji]}>{enemy.emoji || '\u{1F916}'}</Text>
        <Text style={[styles.enemyName, isBoss && styles.bossName]}>{enemy.name}</Text>
        {isBoss && <Text style={styles.bossTag}>BOSS</Text>}
        <View style={styles.hpBarWrap}>
          <HPBar current={enemy.hp} max={enemy.maxHp} color={COLORS.red} />
        </View>
        <View style={styles.enemyStats}>
          <IntentBadge intent={enemy.intent} />
          {enemy.block > 0 && <Text style={styles.blockText}>{'\u{1F6E1}\uFE0F'} {enemy.block}</Text>}
          {enemy.strength > 0 && <Text style={styles.strText}>{'\u{1F4AA}'} {enemy.strength}</Text>}
        </View>

        {/* Floating damage numbers */}
        {damageFloats.map(f => (
          <FloatingDamage key={f.id} value={f.value} color={f.color} onDone={() => removeDamageFloat(f.id)} />
        ))}

        {/* Boss-specific UI */}
        {enemy.id === 'smart_contract_exploit' && battle.bossCloneHp > 0 && (
          <View style={styles.bossInfo}>
            <Text style={styles.bossInfoText}>{'\u{1F4A3}'} Clone HP: {battle.bossCloneHp}/30</Text>
          </View>
        )}
        {enemy.id === 'smart_contract_exploit' && battle.bossDoubleDamage && (
          <Text style={styles.bossBuffText}>{'\u{1F4A5}'} Clone destroyed! 2x damage!</Text>
        )}
        {enemy.id === 'market_crash' && (
          <View style={styles.bossInfo}>
            <Text style={styles.bossInfoText}>{'\u{1F4CA}'} All lose 10% HP/turn</Text>
          </View>
        )}
        {enemy.id === 'chain_halt' && battle.frozenCards.length > 0 && (
          <View style={styles.bossInfo}>
            <Text style={styles.bossInfoText}>{'\u{1F512}'} {battle.frozenCards.length} cards frozen</Text>
          </View>
        )}
      </Animated.View>

      {/* Player zone */}
      <View style={styles.playerZone}>
        <View style={styles.playerRow}>
          <Text style={styles.playerLabel}>You</Text>
          <View style={styles.energyBadge}>
            <Text style={styles.energyText}>{'\u26A1'} {player.energy}/{player.maxEnergy}</Text>
          </View>
        </View>
        <HPBar current={player.hp} max={player.maxHp} color={COLORS.accent} />
        <View style={styles.playerStats}>
          {player.block > 0 && <Text style={styles.blockText}>{'\u{1F6E1}\uFE0F'} {player.block}</Text>}
          {player.strength > 0 && <Text style={styles.strText}>{'\u{1F4AA}'} {player.strength}</Text>}
          <Text style={styles.pileText}>
            Draw: {battle.drawPile.length} | Disc: {battle.discardPile.length}
          </Text>
        </View>
      </View>

      {/* Hand */}
      <View style={styles.handContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.handScroll}>
          {battle.hand.map((card, i) => (
            <CardView
              key={card.id + i}
              card={card}
              canPlay={player.energy >= card.cost}
              frozen={battle.frozenCards.includes(i)}
              onPlay={() => handlePlayCard(i)}
              animating={animatingCardIdx === i}
            />
          ))}
        </ScrollView>
      </View>

      {/* End turn */}
      <TouchableOpacity style={styles.endTurnBtn} onPress={handleEndTurn} activeOpacity={0.7}>
        <Text style={styles.endTurnText}>END TURN</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg, paddingTop: 48 },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16, marginBottom: 8, alignItems: 'center' },
  floorText: { color: COLORS.accent, fontSize: FONTS.body, fontWeight: 'bold' },
  goldText: { color: COLORS.yellow, fontSize: FONTS.body, fontWeight: 'bold' },
  relicIcons: { fontSize: FONTS.body },
  enemyZone: { alignItems: 'center', paddingHorizontal: 32, paddingVertical: 12 },
  enemyEmoji: { fontSize: 52, marginBottom: 6 },
  bossEmoji: { fontSize: 72 },
  enemyName: { color: COLORS.red, fontSize: FONTS.subtitle, fontWeight: 'bold', marginBottom: 4 },
  bossName: { fontSize: 22, color: COLORS.yellow, textShadowColor: COLORS.red, textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 8 },
  bossTag: {
    backgroundColor: COLORS.red,
    color: COLORS.white,
    fontSize: 11,
    fontWeight: 'bold',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 6,
    marginBottom: 6,
    overflow: 'hidden',
    letterSpacing: 2,
  },
  bossAura: {
    position: 'absolute',
    top: -10,
    left: '15%',
    right: '15%',
    bottom: -10,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: COLORS.red,
    opacity: 0.4,
  },
  hpBarWrap: { width: '80%', marginTop: 2 },
  enemyStats: { flexDirection: 'row', gap: 10, marginTop: 8, alignItems: 'center' },
  blockText: { color: COLORS.blue, fontSize: FONTS.body, fontWeight: 'bold' },
  strText: { color: COLORS.yellow, fontSize: FONTS.body, fontWeight: 'bold' },
  bossInfo: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 5,
    marginTop: 8,
    borderWidth: 1,
    borderColor: COLORS.red,
  },
  bossInfoText: { color: COLORS.red, fontSize: FONTS.small, fontWeight: 'bold' },
  bossBuffText: { color: COLORS.yellow, fontSize: FONTS.small, fontWeight: 'bold', marginTop: 4 },
  playerZone: { flex: 1, justifyContent: 'center', paddingHorizontal: 32 },
  playerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  playerLabel: { color: COLORS.accent, fontSize: FONTS.subtitle, fontWeight: 'bold' },
  playerStats: { flexDirection: 'row', gap: 10, marginTop: 8, alignItems: 'center', flexWrap: 'wrap' },
  energyBadge: {
    backgroundColor: COLORS.accent,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  energyText: { color: COLORS.bg, fontSize: FONTS.body, fontWeight: 'bold' },
  pileText: { color: COLORS.gray, fontSize: FONTS.small },
  handContainer: { paddingVertical: 8 },
  handScroll: { paddingHorizontal: 8 },
  endTurnBtn: {
    backgroundColor: COLORS.accentDark,
    margin: 16,
    marginBottom: 40,
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.accent,
  },
  endTurnText: { color: COLORS.white, fontSize: FONTS.subtitle, fontWeight: 'bold', letterSpacing: 2 },
});
