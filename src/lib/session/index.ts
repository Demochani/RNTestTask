import { refreshToken } from '../../api/auth';
import { checkIsJwtExpires } from '../jwt';
import sessionStorage from '../storage/sessionStorage';

export async function restoreSession() {
  const sessionData = await sessionStorage.retrieve();
  if (!sessionData) {
    return null;
  }

  const { accessToken } = sessionData;
  const isTokenExpiresSoon = checkIsJwtExpires(accessToken, 120);

  if (isTokenExpiresSoon) {
    const freshSessionData = await refreshToken(sessionData);
    await sessionStorage.store(freshSessionData);
  }
  return true;
}

export async function clearSession(): Promise<void> {
  const sessionDataPresent = await sessionStorage.exists();
  if (sessionDataPresent) {
    await sessionStorage.remove();
  }
}

export async function isAuthenticated() {
  const sessionData = await sessionStorage.retrieve();
  if (!sessionData) {
    return false;
  }

  const { accessToken } = sessionData;
  const isTokenExpired = checkIsJwtExpires(accessToken);
  return !isTokenExpired;
}
