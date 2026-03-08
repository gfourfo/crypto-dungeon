import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { COLORS, FONTS } from '../theme';
import { useGameStore } from '../store/gameStore';
import { getReachableNodes, NODE_ICONS } from '../engine/mapGenerator';
import { Haptics } from '../utils/haptics';

const NODE_SIZE = 64;
const NODE_GAP = 20;

export function MapScreen() {
  const { map, currentNodeId, floor, area, player, relics } = useGameStore();
  const selectMapNode = useGameStore(s => s.selectMapNode);

  const reachable = getReachableNodes(map, currentNodeId);

  const areaNames = ['', 'Devnet Depths', 'Testnet Tunnels', 'Mainnet Summit'];

  return (
    <View style={styles.container}>
      {/* Top bar */}
      <View style={styles.topBar}>
        <Text style={styles.areaText}>
          Area {area}: {areaNames[area] || 'Unknown'}
        </Text>
        <Text style={styles.floorText}>Floor {floor}</Text>
      </View>
      <View style={styles.statsBar}>
        <Text style={styles.hpText}>{'❤️'} {player.hp}/{player.maxHp}</Text>
        <Text style={styles.goldText}>{'🪙'} {player.gold}</Text>
        {relics.length > 0 && (
          <Text style={styles.relicText}>{relics.map(r => r.emoji).join(' ')}</Text>
        )}
      </View>

      {/* Map */}
      <ScrollView style={styles.mapScroll} contentContainerStyle={styles.mapContent}>
        {[...map].reverse().map((row, reverseIdx) => {
          const rowIdx = map.length - 1 - reverseIdx;
          return (
            <View key={rowIdx} style={styles.mapRowContainer}>
              {/* Row label */}
              <Text style={styles.rowLabel}>F{rowIdx + (area - 1) * 7 + 1}</Text>

              {/* Nodes */}
              <View style={styles.nodeRow}>
                {row.map(node => {
                  const isReachable = reachable.includes(node.id);
                  const isVisited = node.visited;
                  const isCurrent = node.id === currentNodeId;

                  return (
                    <TouchableOpacity
                      key={node.id}
                      style={[
                        styles.node,
                        isReachable && styles.nodeReachable,
                        isVisited && !isCurrent && styles.nodeVisited,
                        isCurrent && styles.nodeCurrent,
                        node.type === 'boss' && styles.nodeBoss,
                      ]}
                      onPress={() => { if (isReachable) { Haptics.light(); selectMapNode(node.id); } }}
                      disabled={!isReachable}
                      activeOpacity={0.7}
                    >
                      <Text style={[styles.nodeIcon, node.type === 'boss' && styles.bossIcon]}>
                        {NODE_ICONS[node.type]}
                      </Text>
                      <Text style={[
                        styles.nodeLabel,
                        isReachable && styles.nodeLabelReachable,
                        isVisited && styles.nodeLabelVisited,
                      ]}>
                        {node.type === 'boss' ? 'BOSS' : node.type.charAt(0).toUpperCase() + node.type.slice(1)}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Connection indicator */}
              {rowIdx < map.length - 1 && (
                <View style={styles.connectionArea}>
                  <View style={styles.connLine} />
                </View>
              )}
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg, paddingTop: 48 },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 4,
  },
  areaText: { color: COLORS.accent, fontSize: FONTS.subtitle, fontWeight: 'bold' },
  floorText: { color: COLORS.gray, fontSize: FONTS.body },
  statsBar: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 12,
    gap: 16,
    alignItems: 'center',
  },
  hpText: { color: COLORS.red, fontSize: FONTS.body, fontWeight: 'bold' },
  goldText: { color: COLORS.yellow, fontSize: FONTS.body, fontWeight: 'bold' },
  relicText: { fontSize: FONTS.body },
  mapScroll: { flex: 1 },
  mapContent: { paddingHorizontal: 16, paddingBottom: 40, alignItems: 'center' },
  mapRowContainer: { alignItems: 'center', marginBottom: 4 },
  rowLabel: {
    color: COLORS.grayDark,
    fontSize: 10,
    marginBottom: 4,
    fontWeight: 'bold',
  },
  nodeRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: NODE_GAP,
  },
  node: {
    width: NODE_SIZE,
    height: NODE_SIZE,
    backgroundColor: COLORS.bgCard,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.grayDark,
  },
  nodeReachable: {
    borderColor: COLORS.accent,
    shadowColor: COLORS.accent,
    shadowOpacity: 0.6,
    shadowRadius: 10,
    elevation: 6,
  },
  nodeVisited: {
    opacity: 0.35,
    borderColor: COLORS.grayDark,
  },
  nodeCurrent: {
    borderColor: COLORS.yellow,
    opacity: 1,
    shadowColor: COLORS.yellow,
    shadowOpacity: 0.4,
    shadowRadius: 6,
  },
  nodeBoss: {
    width: NODE_SIZE + 8,
    height: NODE_SIZE + 8,
    borderWidth: 3,
  },
  nodeIcon: { fontSize: 24 },
  bossIcon: { fontSize: 30 },
  nodeLabel: {
    color: COLORS.gray,
    fontSize: 9,
    fontWeight: 'bold',
    marginTop: 2,
  },
  nodeLabelReachable: { color: COLORS.accent },
  nodeLabelVisited: { color: COLORS.grayDark },
  connectionArea: {
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  connLine: {
    width: 2,
    height: 20,
    backgroundColor: COLORS.grayDark,
  },
});
