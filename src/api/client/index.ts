import axios, { AxiosInstance } from 'axios';
import Config from 'react-native-config';
import RefreshTokenInterceptor from './refreshTokenInterceptor';
import { getUserAgentSync } from 'react-native-device-info';

if (!Config.API_DOMAIN) {
  throw new Error('API_DOMAIN variable is required');
}

type CreateApiInstanceOptions = {
  publicEndpoint?: boolean;
};

export function createApiInstance(
  options: CreateApiInstanceOptions = {},
): AxiosInstance {
  const userAgent = getUserAgentSync();
  const instance = axios.create({
    baseURL: `${Config.API_DOMAIN}/api/v1`,
    headers: {
      'Content-Type': 'application/json',
      'User-Agent': userAgent,
    },
  });

  if (!options.publicEndpoint) {
    const refreshTokenInterceptor = new RefreshTokenInterceptor();
    refreshTokenInterceptor.use(instance);
  }

  return instance;
}

export const publicApi = createApiInstance({ publicEndpoint: true });
export const privateApi = createApiInstance({ publicEndpoint: false });
