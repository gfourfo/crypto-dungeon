import { create } from 'zustand';
import { GameState, Player, Enemy, BattleState, Card, MapNode, DungeonEvent, EventEffect, ShopItem, Relic, HeroId, RunStats, MetaProgress, WalletState } from '../types';
import { getStarterDeck, ALL_CARDS } from '../data/cards';
import { spawnEnemy, spawnBoss } from '../data/enemies';
import { getRandomEvent } from '../data/events';
import { getRandomRelic, ALL_RELICS } from '../data/relics';
import { generateMap, getNodeById, getReachableNodes } from '../engine/mapGenerator';
import { initBattle, drawCards, playCard as enginePlayCard, executeEnemyTurn } from '../engine/battle';
import { getHero } from '../data/heroes';
import { loadMetaProgress, saveMetaProgress, calculateReputation, checkUnlocks } from '../engine/metaProgress';
import { connectWallet as mwaConnect, disconnectWallet as mwaDisconnect, loadWalletState } from '../utils/wallet';

const DEFAULT_WALLET: WalletState = {
  connected: false,
  publicKey: null,
  skrName: null,
};

const DEFAULT_PLAYER: Player = {
  hp: 80,
  maxHp: 80,
  block: 0,
  energy: 3,
  maxEnergy: 3,
  strength: 0,
  gold: 0,
};

const EMPTY_BATTLE: BattleState = {
  hand: [],
  drawPile: [],
  discardPile: [],
  exhaustPile: [],
  turn: 1,
  playerTurn: true,
  frozenCards: [],
  cardsPlayedThisTurn: 0,
  bossCloneHp: 0,
  bossDoubleDamage: false,
};

const DEFAULT_RUN_STATS: RunStats = {
  floorsCleared: 0,
  enemiesDefeated: 0,
  cardsPlayed: 0,
  goldEarned: 0,
  heroId: 'sol_knight',
  killedBy: '',
};

const DEFAULT_META: MetaProgress = {
  reputation: 0,
  totalRuns: 0,
  totalWins: 0,
  bestFloor: 0,
  unlockedHeroes: ['sol_knight'],
};

function generateShopItems(relicIds: string[]): ShopItem[] {
  const items: ShopItem[] = [];
  const shuffled = [...ALL_CARDS].sort(() => Math.random() - 0.5);
  const cardCount = 3 + Math.floor(Math.random() * 2);
  for (let i = 0; i < cardCount && i < shuffled.length; i++) {
    const card = shuffled[i];
    const baseCost = card.rarity === 'common' ? 50 : card.rarity === 'uncommon' ? 75 : card.rarity === 'rare' ? 150 : 250;
    items.push({ type: 'card', card: { ...card, id: `${card.id}_shop_${Math.random().toString(36).slice(2, 6)}` }, cost: baseCost, sold: false });
  }
  const relic1 = getRandomRelic(relicIds);
  items.push({ type: 'relic', relic: relic1, cost: 150, sold: false });
  if (Math.random() > 0.5) {
    const relic2 = getRandomRelic([...relicIds, relic1.id]);
    items.push({ type: 'relic', relic: relic2, cost: 200, sold: false });
  }
  return items;
}

function generateRewardCards(floor: number): Card[] {
  const pool = ALL_CARDS.filter(c => c.rarity !== 'legendary' || floor >= 10);
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 3).map(c => ({
    ...c,
    id: `${c.id}_reward_${Math.random().toString(36).slice(2, 6)}`,
  }));
}

// Boss mechanic helpers
function applyBossTurnEffects(
  bossId: string,
  turn: number,
  player: Player,
  enemy: Enemy,
  battle: BattleState,
): { player: Player; enemy: Enemy; battle: BattleState } {
  let p = { ...player };
  let e = { ...enemy };
  let b = { ...battle };

  switch (bossId) {
    case 'smart_contract_exploit': {
      // Every 3 turns: spawn a clone (30 HP)
      if (turn % 3 === 0 && b.bossCloneHp <= 0) {
        b = { ...b, bossCloneHp: 30, bossDoubleDamage: false };
      }
      // Clone attacks for 8
      if (b.bossCloneHp > 0) {
        const cloneDmg = 8;
        const afterBlock = Math.max(0, cloneDmg - p.block);
        p.block = Math.max(0, p.block - cloneDmg);
        p.hp = Math.max(0, p.hp - afterBlock);
      }
      break;
    }
    case 'market_crash': {
      // Every turn: both lose 10% current HP
      const playerLoss = Math.floor(p.hp * 0.1);
      const enemyLoss = Math.floor(e.hp * 0.1);
      p.hp = Math.max(1, p.hp - playerLoss);
      e.hp = Math.max(1, e.hp - enemyLoss);
      // Every 5 turns: AoE 20 damage
      if (turn % 5 === 0) {
        const aoe = 20;
        const afterBlock = Math.max(0, aoe - p.block);
        p.block = Math.max(0, p.block - aoe);
        p.hp = Math.max(0, p.hp - afterBlock);
      }
      break;
    }
    case 'chain_halt': {
      // Every 2 turns: freeze 1 random hand card
      if (turn % 2 === 0 && b.hand.length > 0) {
        const unfrozen = b.hand.map((_, i) => i).filter(i => !b.frozenCards.includes(i));
        if (unfrozen.length > 0) {
          const idx = unfrozen[Math.floor(Math.random() * unfrozen.length)];
          b = { ...b, frozenCards: [...b.frozenCards, idx] };
        }
      }
      break;
    }
  }

  return { player: p, enemy: e, battle: b };
}

export const useGameStore = create<GameState>((set, get) => ({
  phase: 'menu',
  player: { ...DEFAULT_PLAYER },
  enemy: null,
  battle: { ...EMPTY_BATTLE },
  floor: 1,
  area: 1,
  deck: [],
  relics: [],
  map: [],
  currentNodeId: null,
  currentEvent: null,
  shopItems: [],
  rewardCards: [],
  selectedHero: 'sol_knight',
  runStats: { ...DEFAULT_RUN_STATS },
  meta: { ...DEFAULT_META },
  wallet: { ...DEFAULT_WALLET },

  loadWallet: async () => {
    const wallet = await loadWalletState();
    set({ wallet });
  },

  connectWallet: async () => {
    const wallet = await mwaConnect();
    set({ wallet });
  },

  disconnectWallet: async () => {
    const wallet = await mwaDisconnect();
    set({ wallet });
  },

  loadMeta: async () => {
    const meta = await loadMetaProgress();
    set({ meta });
  },

  selectHero: (heroId: HeroId) => {
    set({ selectedHero: heroId });
  },

  startNewGame: (heroId?: HeroId) => {
    const hero = getHero(heroId || get().selectedHero);
    const deck = getStarterDeck(hero.starterDeckIds);
    const map = generateMap(1);
    const p: Player = {
      hp: hero.hp,
      maxHp: hero.hp,
      block: 0,
      energy: 3,
      maxEnergy: 3,
      strength: 0,
      gold: 0,
    };
    set({
      phase: 'map',
      player: p,
      enemy: null,
      battle: { ...EMPTY_BATTLE },
      floor: 1,
      area: 1,
      deck,
      relics: [],
      map,
      currentNodeId: null,
      currentEvent: null,
      shopItems: [],
      rewardCards: [],
      selectedHero: hero.id,
      runStats: { ...DEFAULT_RUN_STATS, heroId: hero.id },
    });
  },

  startBattle: (enemy: Enemy) => {
    const { deck, player, relics } = get();
    const battle = initBattle(deck);
    let p = { ...player, energy: player.maxEnergy, block: 0 };
    const energyRelic = relics.find(r => r.effect.type === 'start_combat_energy');
    if (energyRelic) p.energy += energyRelic.effect.value;
    const drawnBattle = drawCards(battle, 5);
    set({ phase: 'battle', enemy, battle: drawnBattle, player: p });
  },

  playCard: (cardIndex: number) => {
    const { player, enemy, battle, selectedHero, runStats } = get();
    if (!enemy || !battle.playerTurn) return;

    // Check if card is frozen (Chain Halt boss)
    if (battle.frozenCards.includes(cardIndex)) return;

    // JUP Mage passive: every 3rd card costs -1
    let costMod = 0;
    if (selectedHero === 'jup_mage' && (battle.cardsPlayedThisTurn + 1) % 3 === 0) {
      costMod = -1;
    }

    const card = battle.hand[cardIndex];
    if (!card) return;
    const adjustedCost = Math.max(0, card.cost + costMod);
    if (player.energy < adjustedCost) return;

    // BONK Berserker passive: 2x damage when HP < 30%
    let tempPlayer = { ...player, energy: player.energy - adjustedCost };
    let tempEnemy = { ...enemy };

    const isBonkRage = selectedHero === 'bonk_berserker' && player.hp < player.maxHp * 0.3;

    for (const fx of card.effects) {
      switch (fx.type) {
        case 'damage': {
          const baseDmg = fx.value + tempPlayer.strength;
          const totalDmg = isBonkRage ? baseDmg * 2 : baseDmg;
          const finalDmg = battle.bossDoubleDamage ? totalDmg * 2 : totalDmg;
          const afterBlock = Math.max(0, finalDmg - tempEnemy.block);
          tempEnemy.block = Math.max(0, tempEnemy.block - finalDmg);
          tempEnemy.hp = Math.max(0, tempEnemy.hp - afterBlock);
          break;
        }
        case 'block':
          tempPlayer.block += fx.value;
          break;
        case 'heal':
          tempPlayer.hp = Math.min(tempPlayer.maxHp, tempPlayer.hp + fx.value);
          break;
        case 'energy':
          tempPlayer.energy += fx.value;
          break;
        case 'strength':
          tempPlayer.strength += fx.value;
          break;
        case 'weak':
          tempEnemy.strength = Math.max(0, tempEnemy.strength - fx.value);
          break;
        case 'vulnerable':
          tempEnemy.block = Math.max(0, tempEnemy.block - fx.value * 2);
          break;
        case 'poison':
          tempEnemy.hp = Math.max(0, tempEnemy.hp - fx.value);
          break;
        case 'draw':
          break;
      }
    }

    let newBattle: BattleState = {
      ...battle,
      hand: battle.hand.filter((_, i) => i !== cardIndex),
      discardPile: [...battle.discardPile, card],
      cardsPlayedThisTurn: battle.cardsPlayedThisTurn + 1,
      frozenCards: battle.frozenCards
        .filter(i => i !== cardIndex)
        .map(i => i > cardIndex ? i - 1 : i),
    };

    // Handle draw effects
    const drawCount = card.effects.filter(fx => fx.type === 'draw').reduce((sum, fx) => sum + fx.value, 0);
    if (drawCount > 0) {
      newBattle = drawCards(newBattle, drawCount);
    }

    // Chain Halt: unfreeze 1 card if played 3+ cards this turn
    if (enemy.id === 'chain_halt' && newBattle.cardsPlayedThisTurn >= 3 && newBattle.frozenCards.length > 0) {
      newBattle = { ...newBattle, frozenCards: newBattle.frozenCards.slice(1) };
    }

    // Smart Contract Exploit: damage clone too
    let cloneHp = newBattle.bossCloneHp;
    let dblDmg = newBattle.bossDoubleDamage;
    if (enemy.id === 'smart_contract_exploit' && cloneHp > 0) {
      for (const fx of card.effects) {
        if (fx.type === 'damage') {
          const dmg = fx.value + tempPlayer.strength;
          cloneHp = Math.max(0, cloneHp - dmg);
        }
      }
      if (cloneHp <= 0) {
        dblDmg = true;
        cloneHp = 0;
      }
      newBattle = { ...newBattle, bossCloneHp: cloneHp, bossDoubleDamage: dblDmg };
    }

    const newStats = { ...runStats, cardsPlayed: runStats.cardsPlayed + 1 };

    if (tempEnemy.hp <= 0) {
      const goldReward = 15 + get().floor * 5 + (enemy.type === 'elite' ? 20 : 0) + (enemy.type === 'boss' ? 50 : 0);
      const cards = generateRewardCards(get().floor);
      set({
        player: { ...tempPlayer, gold: tempPlayer.gold + goldReward },
        enemy: tempEnemy,
        battle: newBattle,
        phase: 'reward',
        rewardCards: cards,
        runStats: {
          ...newStats,
          enemiesDefeated: newStats.enemiesDefeated + 1,
          goldEarned: newStats.goldEarned + goldReward,
        },
      });
      return;
    }

    set({ player: tempPlayer, enemy: tempEnemy, battle: newBattle, runStats: newStats });
  },

  endTurn: () => {
    const { player, enemy, battle, relics, selectedHero, runStats } = get();
    if (!enemy) return;

    const enemyResult = executeEnemyTurn(player, enemy, battle.turn);
    let p = enemyResult.player;

    // SOL Knight passive: +1 block at turn start
    if (selectedHero === 'sol_knight') {
      p = { ...p, block: p.block + 1 };
    }

    let e = { ...enemyResult.enemy, block: 0 };
    const dmgRelic = relics.find(r => r.effect.type === 'start_turn_damage');
    if (dmgRelic) e.hp = Math.max(0, e.hp - dmgRelic.effect.value);

    const strRelic = relics.find(r => r.effect.type === 'start_turn_strength');
    if (strRelic) p = { ...p, strength: p.strength + strRelic.effect.value };

    // Boss special turn effects
    let updatedBattle = { ...battle };
    if (enemy.type === 'boss') {
      const bossResult = applyBossTurnEffects(enemy.id, battle.turn, p, e, battle);
      p = bossResult.player;
      e = bossResult.enemy;
      updatedBattle = bossResult.battle;
    }

    // Check player death
    if (p.hp <= 0) {
      const reviveRelic = relics.find(r => r.effect.type === 'revive');
      if (reviveRelic) {
        p.hp = Math.floor(p.maxHp * reviveRelic.effect.value / 100);
        set({ relics: relics.filter(r => r.id !== reviveRelic.id) });
      } else {
        const areasCleared = get().area - 1;
        const repGain = calculateReputation(runStats, false, areasCleared, 0);
        const newMeta = { ...get().meta };
        newMeta.reputation += repGain;
        newMeta.totalRuns += 1;
        newMeta.bestFloor = Math.max(newMeta.bestFloor, get().floor);
        const { updated } = checkUnlocks(newMeta);
        saveMetaProgress(updated);
        set({
          player: p, enemy: e,
          battle: { ...updatedBattle, playerTurn: false },
          phase: 'death',
          meta: updated,
          runStats: { ...runStats, killedBy: enemy.name, floorsCleared: get().floor - 1 },
        });
        return;
      }
    }

    if (e.hp <= 0) {
      const goldReward = 15 + get().floor * 5;
      const cards = generateRewardCards(get().floor);
      set({
        player: { ...p, gold: p.gold + goldReward, energy: p.maxEnergy, block: 0 },
        enemy: e,
        phase: 'reward',
        rewardCards: cards,
        runStats: {
          ...runStats,
          enemiesDefeated: runStats.enemiesDefeated + 1,
          goldEarned: runStats.goldEarned + goldReward,
        },
      });
      return;
    }

    const retainRelic = relics.find(r => r.effect.type === 'retain_block');
    const newBlock = retainRelic ? p.block : 0;
    const newPlayer = { ...p, energy: p.maxEnergy, block: newBlock };

    const drawRelic = relics.find(r => r.effect.type === 'extra_draw');
    const drawCount = 5 + (drawRelic ? drawRelic.effect.value : 0);

    const discarded: BattleState = {
      ...updatedBattle,
      discardPile: [...updatedBattle.discardPile, ...updatedBattle.hand],
      hand: [],
      drawPile: [...updatedBattle.drawPile],
      turn: updatedBattle.turn + 1,
      playerTurn: true,
      cardsPlayedThisTurn: 0,
      bossDoubleDamage: false,
    };
    const drawn = drawCards(discarded, drawCount);

    set({ player: newPlayer, enemy: e, battle: drawn });
  },

  drawCards: (count: number) => {
    const { battle } = get();
    set({ battle: drawCards(battle, count) });
  },

  goToReward: () => {
    const { floor, area, map, currentNodeId, runStats } = get();
    const currentNode = currentNodeId ? getNodeById(map, currentNodeId) : null;
    const isBoss = currentNode?.type === 'boss';

    if (isBoss) {
      const nextArea = area + 1;
      if (nextArea > 3) {
        const repGain = calculateReputation(runStats, true, 3, 0);
        const newMeta = { ...get().meta };
        newMeta.reputation += repGain;
        newMeta.totalRuns += 1;
        newMeta.totalWins += 1;
        newMeta.bestFloor = Math.max(newMeta.bestFloor, floor);
        const { updated } = checkUnlocks(newMeta);
        saveMetaProgress(updated);
        set({
          phase: 'victory',
          meta: updated,
          runStats: { ...runStats, floorsCleared: floor },
        });
        return;
      }
      const newMap = generateMap(nextArea);
      set({ phase: 'map', area: nextArea, map: newMap, currentNodeId: null });
    } else {
      set({ phase: 'map' });
    }
  },

  goToMenu: () => {
    set({
      phase: 'menu',
      player: { ...DEFAULT_PLAYER },
      enemy: null,
      battle: { ...EMPTY_BATTLE },
      floor: 1,
      area: 1,
      deck: [],
      relics: [],
      map: [],
      currentNodeId: null,
      currentEvent: null,
      shopItems: [],
      rewardCards: [],
    });
  },

  goToMap: () => {
    set({ phase: 'map' });
  },

  goToProfile: () => {
    set({ phase: 'profile' });
  },

  selectMapNode: (nodeId: string) => {
    const { map, currentNodeId, floor, relics } = get();
    const reachable = getReachableNodes(map, currentNodeId);
    if (!reachable.includes(nodeId)) return;

    const node = getNodeById(map, nodeId);
    if (!node) return;

    const newMap = map.map(row =>
      row.map(n => n.id === nodeId ? { ...n, visited: true } : n)
    );
    set({ map: newMap, currentNodeId: nodeId, floor: floor + 1 });

    switch (node.type) {
      case 'battle': {
        const enemy = spawnEnemy(floor, 'normal');
        get().startBattle(enemy);
        break;
      }
      case 'elite': {
        const enemy = spawnEnemy(floor, 'elite');
        get().startBattle(enemy);
        break;
      }
      case 'boss': {
        const { area } = get();
        const enemy = spawnBoss(area);
        get().startBattle(enemy);
        break;
      }
      case 'event': {
        const event = getRandomEvent();
        set({ phase: 'event', currentEvent: event });
        break;
      }
      case 'shop': {
        const relicIds = relics.map(r => r.id);
        const items = generateShopItems(relicIds);
        set({ phase: 'shop', shopItems: items });
        break;
      }
      case 'rest': {
        set({ phase: 'rest' });
        break;
      }
    }
  },

  addCardToDeck: (card: Card) => {
    const { deck } = get();
    const newCard = { ...card, id: `${card.id}_${Math.random().toString(36).slice(2, 6)}` };
    set({ deck: [...deck, newCard] });
    get().goToReward();
  },

  skipReward: () => {
    get().goToReward();
  },

  applyEventEffect: (effects: EventEffect[]) => {
    const { player, deck, relics } = get();
    let p = { ...player };
    let d = [...deck];

    for (const fx of effects) {
      switch (fx.type) {
        case 'heal':
          p.hp = Math.min(p.maxHp, p.hp + fx.value);
          break;
        case 'damage':
          p.hp = Math.max(0, p.hp - fx.value);
          break;
        case 'gold':
          p.gold = Math.max(0, p.gold + fx.value);
          break;
        case 'max_hp':
          p.maxHp += fx.value;
          p.hp += fx.value;
          break;
        case 'random_card': {
          const pool = ALL_CARDS.filter(c => c.rarity !== 'legendary');
          const card = pool[Math.floor(Math.random() * pool.length)];
          d.push({ ...card, id: `${card.id}_evt_${Math.random().toString(36).slice(2, 6)}` });
          break;
        }
        case 'random_relic': {
          const relic = getRandomRelic(relics.map(r => r.id));
          set({ relics: [...get().relics, relic] });
          break;
        }
        case 'upgrade_card':
          for (let i = 0; i < d.length; i++) {
            if (!d[i].upgraded) {
              d[i] = { ...d[i], upgraded: true, name: d[i].name + '+',
                effects: d[i].effects.map(e => ({
                  ...e,
                  value: e.type === 'damage' ? e.value + 3 : e.type === 'block' ? e.value + 3 : e.type === 'heal' ? e.value + 2 : e.value,
                })),
              };
              break;
            }
          }
          break;
        case 'remove_card':
          if (d.length > 5) {
            d.splice(d.length - 1, 1);
          }
          break;
      }
    }

    if (p.hp <= 0) {
      const { runStats, area } = get();
      const repGain = calculateReputation(runStats, false, area - 1, 0);
      const newMeta = { ...get().meta };
      newMeta.reputation += repGain;
      newMeta.totalRuns += 1;
      newMeta.bestFloor = Math.max(newMeta.bestFloor, get().floor);
      const { updated } = checkUnlocks(newMeta);
      saveMetaProgress(updated);
      set({
        player: p, deck: d, phase: 'death',
        meta: updated,
        runStats: { ...runStats, killedBy: 'Event damage', floorsCleared: get().floor - 1 },
      });
    } else {
      set({ player: p, deck: d, phase: 'map' });
    }
  },

  buyShopItem: (index: number) => {
    const { shopItems, player, deck, relics } = get();
    const item = shopItems[index];
    if (!item || item.sold) return;

    const hasDiscount = relics.some(r => r.effect.type === 'shop_discount');
    const actualCost = hasDiscount ? Math.floor(item.cost * 0.8) : item.cost;
    if (player.gold < actualCost) return;

    const newItems = [...shopItems];
    newItems[index] = { ...item, sold: true };
    const p = { ...player, gold: player.gold - actualCost };

    if (item.type === 'card' && item.card) {
      set({ shopItems: newItems, player: p, deck: [...deck, item.card] });
    } else if (item.type === 'relic' && item.relic) {
      set({ shopItems: newItems, player: p, relics: [...relics, item.relic] });
    }
  },

  removeCard: (cardIndex: number, cost: number) => {
    const { player, deck } = get();
    if (player.gold < cost || cardIndex < 0 || cardIndex >= deck.length) return;
    const newDeck = deck.filter((_, i) => i !== cardIndex);
    set({ player: { ...player, gold: player.gold - cost }, deck: newDeck });
  },

  rest: (type: 'heal' | 'upgrade', cardIndex?: number) => {
    const { player, deck } = get();
    if (type === 'heal') {
      const healAmount = Math.floor(player.maxHp * 0.3);
      set({
        player: { ...player, hp: Math.min(player.maxHp, player.hp + healAmount) },
        phase: 'map',
      });
    } else if (type === 'upgrade' && cardIndex !== undefined && cardIndex >= 0 && cardIndex < deck.length) {
      const newDeck = [...deck];
      const card = newDeck[cardIndex];
      if (!card.upgraded) {
        newDeck[cardIndex] = {
          ...card,
          upgraded: true,
          name: card.name + '+',
          effects: card.effects.map(e => ({
            ...e,
            value: e.type === 'damage' ? e.value + 3 : e.type === 'block' ? e.value + 3 : e.type === 'heal' ? e.value + 2 : e.value,
          })),
        };
      }
      set({ deck: newDeck, phase: 'map' });
    }
  },

  addRelic: (relic: Relic) => {
    set({ relics: [...get().relics, relic] });
  },
}));
