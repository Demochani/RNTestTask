import { checkIsJwtExpires } from '../lib/jwt';
import { isConnected } from '../lib/network';
import appStorage from '../lib/storage/appStorage';
import sessionStorage from '../lib/storage/sessionStorage';
import { alertsStore } from '../store/alertsStore';

type BootstrapResult = {
  connected: boolean;
  authorized: boolean;
};

const canEnter = async () => {
  const { accessToken } = (await sessionStorage.retrieve()) || {};
  if (accessToken) {
    const isTokenValid = !checkIsJwtExpires(accessToken);
    return isTokenValid;
  }
  return false;
};

export async function bootstrap(): Promise<BootstrapResult> {
  const canEnterTheApp = await canEnter();
  const hasConnection = await isConnected();
  if (canEnterTheApp) {
    await appStorage.init();
    await alertsStore.loadCache();
    return { authorized: true, connected: hasConnection };
  } else {
    await sessionStorage.remove();
    return { authorized: false, connected: hasConnection };
  }
}
