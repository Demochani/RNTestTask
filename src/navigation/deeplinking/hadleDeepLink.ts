import { alertsStore } from '../../store/alertsStore';
import { navigationRef } from '../utils/navigationUtils';

export function parseAlertIdFromUrl(url: string): string | null {
  try {
    const match = url.match(/\/alert\/([^/?#]+)/i);
    return match ? decodeURIComponent(match[1]) : null;
  } catch {
    return null;
  }
}

export async function routeToAlertDeepLink(id: string, coldStart: boolean) {
  const current = navigationRef.current?.getCurrentRoute?.();

  if (coldStart) {
    navigationRef.current?.navigate('AlertDetails', { id });
  } else {
    if (current?.name === 'Alerts') {
      alertsStore.highlightAlert(id);
    }
  }
}
