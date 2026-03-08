import { Card, Player, Enemy, BattleState, CardEffect } from '../types';
import { getNextIntent } from '../data/enemies';

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function initBattle(deck: Card[]): BattleState {
  const drawPile = shuffle(deck);
  return {
    hand: [],
    drawPile,
    discardPile: [],
    exhaustPile: [],
    turn: 1,
    playerTurn: true,
    frozenCards: [],
    cardsPlayedThisTurn: 0,
    bossCloneHp: 0,
    bossDoubleDamage: false,
  };
}

export function drawCards(battle: BattleState, count: number): BattleState {
  const newBattle = { ...battle, hand: [...battle.hand], drawPile: [...battle.drawPile], discardPile: [...battle.discardPile] };
  for (let i = 0; i < count; i++) {
    if (newBattle.drawPile.length === 0) {
      if (newBattle.discardPile.length === 0) break;
      newBattle.drawPile = shuffle(newBattle.discardPile);
      newBattle.discardPile = [];
    }
    const card = newBattle.drawPile.pop()!;
    newBattle.hand.push(card);
  }
  return newBattle;
}

export interface PlayCardResult {
  player: Player;
  enemy: Enemy;
  battle: BattleState;
}

export function applyEffects(
  effects: CardEffect[],
  player: Player,
  enemy: Enemy,
): { player: Player; enemy: Enemy } {
  let p = { ...player };
  let e = { ...enemy };
  for (const fx of effects) {
    switch (fx.type) {
      case 'damage': {
        const totalDmg = fx.value + p.strength;
        const afterBlock = Math.max(0, totalDmg - e.block);
        e.block = Math.max(0, e.block - totalDmg);
        e.hp = Math.max(0, e.hp - afterBlock);
        break;
      }
      case 'block':
        p.block += fx.value;
        break;
      case 'heal':
        p.hp = Math.min(p.maxHp, p.hp + fx.value);
        break;
      case 'energy':
        p.energy += fx.value;
        break;
      case 'strength':
        p.strength += fx.value;
        break;
      case 'weak':
        // Simplified: reduce enemy strength
        e.strength = Math.max(0, e.strength - fx.value);
        break;
      case 'vulnerable':
        // Simplified: deal bonus damage next hit (stored as negative block)
        e.block = Math.max(0, e.block - fx.value * 2);
        break;
      case 'poison':
        e.hp = Math.max(0, e.hp - fx.value);
        break;
      case 'draw':
        // Handled separately
        break;
    }
  }
  return { player: p, enemy: e };
}

export function playCard(
  cardIndex: number,
  player: Player,
  enemy: Enemy,
  battle: BattleState,
): PlayCardResult | null {
  const card = battle.hand[cardIndex];
  if (!card || player.energy < card.cost) return null;

  let p = { ...player, energy: player.energy - card.cost };
  let e = { ...enemy };

  const result = applyEffects(card.effects, p, e);
  p = result.player;
  e = result.enemy;

  let newBattle: BattleState = {
    ...battle,
    hand: battle.hand.filter((_, i) => i !== cardIndex),
    discardPile: [...battle.discardPile, card],
  };

  // Handle draw effects
  const drawCount = card.effects.filter(fx => fx.type === 'draw').reduce((sum, fx) => sum + fx.value, 0);
  if (drawCount > 0) {
    newBattle = drawCards(newBattle, drawCount);
  }

  return { player: p, enemy: e, battle: newBattle };
}

export function executeEnemyTurn(
  player: Player,
  enemy: Enemy,
  turn: number,
): { player: Player; enemy: Enemy } {
  let p = { ...player, block: 0 }; // Reset player block at start of enemy turn
  let e = { ...enemy };
  const intent = e.intent;

  switch (intent.type) {
    case 'attack': {
      const totalDmg = intent.value + e.strength;
      const afterBlock = Math.max(0, totalDmg - p.block);
      p.block = Math.max(0, p.block - totalDmg);
      p.hp = Math.max(0, p.hp - afterBlock);
      break;
    }
    case 'defend':
      e.block += intent.value;
      break;
    case 'buff':
      e.strength += intent.value;
      break;
    case 'debuff':
      p.strength = Math.max(0, p.strength - intent.value);
      break;
  }

  // Set next intent
  const nextIntent = getNextIntent(e.id, turn + 1);
  e.intent = nextIntent;

  return { player: p, enemy: e };
}

export function startPlayerTurn(
  player: Player,
  battle: BattleState,
): { player: Player; battle: BattleState } {
  const p = { ...player, energy: player.maxEnergy, block: 0 };
  // Reset enemy block is handled elsewhere
  const newBattle = drawCards(
    { ...battle, hand: [], turn: battle.turn + 1, playerTurn: true },
    5,
  );
  // Discard remaining hand cards
  const withDiscard: BattleState = {
    ...newBattle,
    discardPile: [...battle.discardPile, ...battle.hand, ...newBattle.discardPile.filter(c => !battle.discardPile.includes(c))],
  };
  return { player: p, battle: withDiscard };
}
