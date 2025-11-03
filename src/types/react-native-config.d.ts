declare module 'react-native-config' {
  export interface NativeConfig {
    BASE_URL?: string;
    API_DOMAIN: string;
    FRONTEND_DOMAIN: string;
    DEFAULT_NOTIFICATION_CHANNEL_ID: string;
    DEFAULT_NOTIFICATION_CHANNEL_NAME: string;
    DEFAULT_NOTIFICATION_CHANNEL_DESC: string;
  }

  export const Config: NativeConfig;
  export default Config;
}
