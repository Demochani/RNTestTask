import { SessionData } from '../types/sessionData';
import { publicApi } from './client';

export async function login(email: string) {
  return publicApi.post<SessionData>('/auth/login', { email });
}

// export async function logout() {
//   return publicApi.post<SessionData>('/auth/login', { email });
// }

export async function refreshToken(sessionData: SessionData) {
  const response = await publicApi.post('/auth/refreshToken', sessionData);
  const freshSessionData = {
    accessToken: response.data.accessToken,
    refreshToken: response.data.refreshToken,
  };

  return freshSessionData;
}
