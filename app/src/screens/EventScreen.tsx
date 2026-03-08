import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, FONTS } from '../theme';
import { useGameStore } from '../store/gameStore';
import { Haptics } from '../utils/haptics';

export function EventScreen() {
  const { currentEvent, player } = useGameStore();
  const applyEventEffect = useGameStore(s => s.applyEventEffect);
  const goToMap = useGameStore(s => s.goToMap);
  const [result, setResult] = useState<string | null>(null);

  if (!currentEvent) return null;

  const handleChoice = (option: 'A' | 'B') => {
    Haptics.medium();
    const effects = option === 'A' ? currentEvent.optionA.effects : currentEvent.optionB.effects;

    // Check if player can afford gold cost
    const goldEffect = effects.find(e => e.type === 'gold' && e.value < 0);
    if (goldEffect && player.gold < Math.abs(goldEffect.value)) {
      setResult("Not enough gold!");
      return;
    }

    const desc = option === 'A' ? currentEvent.optionA.description : currentEvent.optionB.description;
    setResult(desc);

    // Delay transition so player can see result
    setTimeout(() => {
      applyEventEffect(effects);
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>{currentEvent.emoji}</Text>
      <Text style={styles.title}>{currentEvent.name}</Text>
      <Text style={styles.description}>{currentEvent.description}</Text>

      {!result ? (
        <View style={styles.optionsContainer}>
          <TouchableOpacity style={styles.optionBtn} onPress={() => handleChoice('A')} activeOpacity={0.7}>
            <Text style={styles.optionLabel}>{currentEvent.optionA.label}</Text>
            <Text style={styles.optionDesc}>{currentEvent.optionA.description}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.optionBtn, styles.optionBtnB]} onPress={() => handleChoice('B')} activeOpacity={0.7}>
            <Text style={styles.optionLabel}>{currentEvent.optionB.label}</Text>
            <Text style={styles.optionDesc}>{currentEvent.optionB.description}</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>{result}</Text>
        </View>
      )}

      <View style={styles.statsRow}>
        <Text style={styles.statText}>HP {player.hp}/{player.maxHp}</Text>
        <Text style={styles.goldStatText}>{player.gold} Gold</Text>
      </View>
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
  emoji: { fontSize: 64, marginBottom: 16 },
  title: {
    fontSize: FONTS.title,
    fontWeight: 'bold',
    color: COLORS.accent,
    marginBottom: 12,
    textAlign: 'center',
  },
  description: {
    fontSize: FONTS.body,
    color: COLORS.gray,
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 22,
    paddingHorizontal: 16,
  },
  optionsContainer: { width: '100%', gap: 12 },
  optionBtn: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.accent,
  },
  optionBtnB: { borderColor: COLORS.purple },
  optionLabel: {
    color: COLORS.white,
    fontSize: FONTS.subtitle,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  optionDesc: {
    color: COLORS.gray,
    fontSize: FONTS.body,
  },
  resultContainer: {
    backgroundColor: COLORS.bgCard,
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.accent,
  },
  resultText: {
    color: COLORS.accent,
    fontSize: FONTS.subtitle,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  statsRow: {
    position: 'absolute',
    top: 48,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statText: { color: COLORS.red, fontSize: FONTS.body, fontWeight: 'bold' },
  goldStatText: { color: COLORS.yellow, fontSize: FONTS.body, fontWeight: 'bold' },
});
