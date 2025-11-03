import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useEffect, useRef, useState } from 'react';
import { AppStackParamList } from './types';
import AppInitScreen from '../../screens/appInit';
import UnauthorizedScreen from '../../screens/unauthorized';
import AlertsStack from '../alerts';
import { AppStateStatus, Linking } from 'react-native';
import {
  parseAlertIdFromUrl,
  routeToAlertDeepLink,
} from '../../deeplinking/hadleDeepLink';
import { navigationRef } from '../../utils/navigationUtils';
import appStorage from '../../../lib/storage/appStorage';
import useAppState from '../../../hooks/useAppState';
import { isAuthenticated } from '../../../lib/session';
import profileStore from '../../../store/profileStore';
import { observer } from 'mobx-react-lite';

const AppStack = () => {
  const Stack = useRef(createNativeStackNavigator<AppStackParamList>()).current;
  const appState = useAppState();
  const appStateRef = useRef<AppStateStatus | null>(null);

  const [bootstrapped, setBootstrapped] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function startBootstrap() {
      await appStorage.init();
      const canEnter = await isAuthenticated();

      if (!canEnter) {
        navigationRef.navigate('Unauthorized');
        return;
      }
      if (!isMounted) return;

      setBootstrapped(true);
    }

    startBootstrap();

    const onUrl = ({ url }: { url: string }) => {
      if (bootstrapped) {
        const id = parseAlertIdFromUrl(url);
        if (id) routeToAlertDeepLink(id, false);
      }
    };

    const linkingSubscription = Linking.addEventListener('url', onUrl);

    (async () => {
      const initialUrl = await Linking.getInitialURL();

      if (initialUrl) {
        if (bootstrapped) {
          const id = parseAlertIdFromUrl(initialUrl);
          if (id) routeToAlertDeepLink(id, true);
        }
      }
    })();

    return () => {
      isMounted = false;
      linkingSubscription.remove();
    };
  }, [bootstrapped]);

  useEffect(() => {
    const prev = appStateRef.current;
    appStateRef.current = appState;
    if (
      (prev === 'background' || prev === 'inactive') &&
      appState === 'active'
    ) {
      (async () => {
        const url = await Linking.getInitialURL();
        const id = parseAlertIdFromUrl(url || '');
        if (id) routeToAlertDeepLink(id, false);
      })();
    }
  }, [appState]);

  return (
    <>
      <Stack.Navigator
        initialRouteName={'AppInit'}
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#fff' },
          animation: 'none',
        }}
      >
        <Stack.Screen name="Unauthorized" component={UnauthorizedScreen} />

        <Stack.Screen name="AlertsStack" component={AlertsStack} />
        <Stack.Screen name="AppInit" component={AppInitScreen} />
      </Stack.Navigator>
    </>
  );
};

export default observer(AppStack);
