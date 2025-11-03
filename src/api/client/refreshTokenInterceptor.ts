import { AxiosInstance, InternalAxiosRequestConfig } from 'axios';
import sessionStorage from '../../lib/storage/sessionStorage';
import { checkIsJwtExpires } from '../../lib/jwt';
import { SessionData } from '../../types/sessionData';
import { refreshToken } from '../auth';

export default class RefreshTokenInterceptor {
  private requestsQueue: Array<{
    resolve(token: string | undefined): void;
    reject(error: Error): void;
  }> = [];
  private isRefreshing = false;

  use(instance: AxiosInstance) {
    instance.interceptors.request.use(
      async config => {
        return await this.setupAuthHeaders(config);
      },
      error => {
        return Promise.reject(error);
      },
    );
  }

  private async setupAuthHeaders(
    config: InternalAxiosRequestConfig,
  ): Promise<InternalAxiosRequestConfig> {
    const url = config.url ?? '';
    if (url.includes('refreshToken') || config.headers.Authorization) {
      return config;
    }

    if (this.isRefreshing) {
      return new Promise((resolve: (token?: string) => void, reject) => {
        this.requestsQueue.push({ resolve, reject });
      }).then(this.authenticateRequest(config));
    }

    const sessionData = await sessionStorage.retrieve();

    if (!sessionData) {
      throw Error('No session data found');
    }

    const { accessToken } = sessionData;
    const isTokenExpiresSoon = this.chechIsTokenExpiresSoon(accessToken);

    if (isTokenExpiresSoon) {
      return this.refreshTokenConfigSetup(config, sessionData);
    }

    return this.authenticateRequest(config)(accessToken);
  }

  private async refreshTokenConfigSetup(
    config: InternalAxiosRequestConfig,
    sessionData: SessionData,
  ): Promise<InternalAxiosRequestConfig> {
    let accessToken: string | undefined;
    try {
      this.isRefreshing = true;
      const freshSessionData = await refreshToken(sessionData);
      await sessionStorage.store(freshSessionData);

      accessToken = freshSessionData.accessToken;
      this.resolveQueue(accessToken);
    } catch (error) {
      this.declineQueue(error as Error);
    } finally {
      this.isRefreshing = false;
    }

    return this.authenticateRequest(config)(accessToken);
  }

  private chechIsTokenExpiresSoon(accessToken: string): boolean {
    const twoMinutes_seconds = 2 * 60;
    return checkIsJwtExpires(accessToken, twoMinutes_seconds);
  }

  private declineQueue(error: Error): void {
    this.requestsQueue.forEach(request => {
      request.reject(error);
    });
    this.requestsQueue = [];
  }

  private resolveQueue(accessToken?: string): void {
    this.requestsQueue.forEach(request => {
      request.resolve(accessToken);
    });
    this.requestsQueue = [];
  }

  private authenticateRequest(config: InternalAxiosRequestConfig) {
    return (accessToken: string | undefined) => {
      if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
      }
      return config;
    };
  }
}
