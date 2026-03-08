import { Vibration, Platform } from 'react-native';

export const Haptics = {
  // Light tap - card play, button press
  light: () => {
    if (Platform.OS === 'android') {
      Vibration.vibrate(15);
    }
  },

  // Medium impact - damage dealt, enemy hit
  medium: () => {
    if (Platform.OS === 'android') {
      Vibration.vibrate(30);
    }
  },

  // Heavy impact - boss entrance, death
  heavy: () => {
    if (Platform.OS === 'android') {
      Vibration.vibrate(80);
    }
  },

  // Double tap - critical hit, boss special
  doubleTap: () => {
    if (Platform.OS === 'android') {
      Vibration.vibrate([0, 40, 60, 40]);
    }
  },

  // Long vibration - victory, defeat
  long: () => {
    if (Platform.OS === 'android') {
      Vibration.vibrate(200);
    }
  },
};
