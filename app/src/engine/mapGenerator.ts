import { MapNode, MapNodeType } from '../types';

const ROWS_PER_AREA = 7;
const MIN_COLS = 2;
const MAX_COLS = 3;

function pickNodeType(row: number, totalRows: number): MapNodeType {
  if (row === totalRows - 1) return 'boss';
  if (row === 0) return 'battle';

  const rand = Math.random();
  if (row === 2 || row === 4) {
    // Guaranteed shop or rest at rows 2,4
    return rand < 0.5 ? 'shop' : 'rest';
  }
  if (row === 5) {
    // Possible elite
    return rand < 0.3 ? 'elite' : rand < 0.6 ? 'event' : 'battle';
  }
  // Normal rows
  if (rand < 0.45) return 'battle';
  if (rand < 0.7) return 'event';
  if (rand < 0.85) return 'shop';
  return 'rest';
}

export function generateMap(area: number): MapNode[][] {
  const totalRows = ROWS_PER_AREA;
  const map: MapNode[][] = [];

  for (let row = 0; row < totalRows; row++) {
    const cols = row === 0 || row === totalRows - 1
      ? 1
      : MIN_COLS + Math.floor(Math.random() * (MAX_COLS - MIN_COLS + 1));
    const rowNodes: MapNode[] = [];
    for (let col = 0; col < cols; col++) {
      rowNodes.push({
        id: `${area}_${row}_${col}`,
        row,
        col,
        type: pickNodeType(row, totalRows),
        connections: [],
        visited: false,
      });
    }
    map.push(rowNodes);
  }

  // Connect nodes: each node connects to 1-2 nodes in next row
  for (let row = 0; row < totalRows - 1; row++) {
    const current = map[row];
    const next = map[row + 1];
    for (let i = 0; i < current.length; i++) {
      // Always connect to at least one node in next row
      const minIdx = Math.min(i, next.length - 1);
      current[i].connections.push(next[minIdx].id);
      // Sometimes connect to adjacent
      if (next.length > 1 && Math.random() > 0.4) {
        const altIdx = minIdx === 0 ? 1 : minIdx - 1;
        if (!current[i].connections.includes(next[altIdx].id)) {
          current[i].connections.push(next[altIdx].id);
        }
      }
    }
    // Ensure every next-row node is reachable
    for (const nextNode of next) {
      const isReachable = current.some(n => n.connections.includes(nextNode.id));
      if (!isReachable) {
        const randomParent = current[Math.floor(Math.random() * current.length)];
        randomParent.connections.push(nextNode.id);
      }
    }
  }

  return map;
}

export function getNodeById(map: MapNode[][], id: string): MapNode | undefined {
  for (const row of map) {
    for (const node of row) {
      if (node.id === id) return node;
    }
  }
  return undefined;
}

export function getReachableNodes(map: MapNode[][], currentNodeId: string | null): string[] {
  if (!currentNodeId) {
    // Start: first row nodes are reachable
    return map[0]?.map(n => n.id) || [];
  }
  const node = getNodeById(map, currentNodeId);
  return node?.connections || [];
}

export const NODE_ICONS: Record<MapNodeType, string> = {
  battle: '⚔️',
  elite: '🔥',
  event: '❓',
  shop: '🏪',
  rest: '💤',
  boss: '💀',
};
