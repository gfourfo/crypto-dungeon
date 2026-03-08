import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { useGameStore } from './src/store/gameStore';
import { MenuScreen } from './src/screens/MenuScreen';
import { MapScreen } from './src/screens/MapScreen';
import { BattleScreen } from './src/screens/BattleScreen';
import { RewardScreen } from './src/screens/RewardScreen';
import { EventScreen } from './src/screens/EventScreen';
import { ShopScreen } from './src/screens/ShopScreen';
import { RestScreen } from './src/screens/RestScreen';
import { DeathScreen } from './src/screens/DeathScreen';
import { VictoryScreen } from './src/screens/VictoryScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';

export default function App() {
  const phase = useGameStore(s => s.phase);

  return (
    <>
      <StatusBar style="light" />
      {phase === 'menu' && <MenuScreen />}
      {phase === 'map' && <MapScreen />}
      {phase === 'battle' && <BattleScreen />}
      {phase === 'reward' && <RewardScreen />}
      {phase === 'event' && <EventScreen />}
      {phase === 'shop' && <ShopScreen />}
      {phase === 'rest' && <RestScreen />}
      {phase === 'death' && <DeathScreen />}
      {phase === 'victory' && <VictoryScreen />}
      {phase === 'profile' && <ProfileScreen />}
    </>
  );
}
