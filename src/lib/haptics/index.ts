import { Platform, Vibration } from 'react-native';

function vibrate(pattern: number | number[]) {
  try {
    Vibration.vibrate(pattern);
  } catch (e) {
    console.warn('Vibration failed:', e);
  }
}

export function hapticSuccess() {
  vibrate(Platform.OS === 'ios' ? 40 : 30);
}

export function hapticFailure() {
  vibrate([0, 60, 40, 60]);
}

export function hapticWarning() {
  vibrate(80);
}
