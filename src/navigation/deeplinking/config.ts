import { Linking } from 'react-native';

export const linking = {
  prefixes: ['quantumeye://'],
  config: {
    screens: {
      AppInit: 'init',
      Unauthorized: 'unauthorized',
      AlertsStack: {
        initialRouteName: 'AlertsList',
        screens: {
          AlertsList: 'alerts',
          AlertDetails: 'alert/:id',
        },
      },
    },
  },
  async getInitialURL() {
    const initialURL = await Linking.getInitialURL();

    if (initialURL) {
      // return await handleDeepLink(initialURL, navigationRef, true);
    }
  },

  subscribe(listener: (url: string) => void) {
    const onReceiveURL = ({ url }: { url: string }) => {
      listener(url);
    };

    const subscription = Linking.addEventListener('url', onReceiveURL);

    return () => {
      subscription.remove();
    };
  },
};
