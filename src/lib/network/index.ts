import NetInfo from '@react-native-community/netinfo';
import { EventEmitter } from 'events';

const emitter = new EventEmitter();

NetInfo.addEventListener(state => {
  emitter.emit('connectionChange', state.isConnected);
});

export function onConnectionChange(cb: (isConnected: boolean | null) => void) {
  emitter.addListener('connectionChange', cb);
  return () => emitter.removeListener('connectionChange', cb);
}

export async function isConnected(): Promise<boolean> {
  const state = await NetInfo.fetch();
  return !!state.isConnected;
}
