import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useEffect, useRef } from 'react';
import AlertsScreen from '../../screens/alerts';
import { AlertsStackParamList } from './types';
import AppHeader, { styles } from '../../../components/appHeader';
import { Text, TouchableOpacity } from 'react-native';
import AlertDetailsScreen from '../../screens/alertDetails';
import { alertsStore } from '../../../store/alertsStore';
import { isConnected } from '../../../lib/network';
import useAppState from '../../../hooks/useAppState';
import { replace } from '../../utils/navigationUtils';
import { clearSession } from '../../../lib/session';
import profileStore from '../../../store/profileStore';
import { observer } from 'mobx-react-lite';
import {
  parseAlertIdFromUrl,
  routeToAlertDeepLink,
} from '../../deeplinking/hadleDeepLink';

const AlertsStack = () => {
  const Stack = useRef(
    createNativeStackNavigator<AlertsStackParamList>(),
  ).current;
  const appState = useAppState();

  useEffect(() => {
    const bootstrap = async () => {
      await alertsStore.loadCache();
      const hasNetworkConn = await isConnected();
      if (hasNetworkConn) {
        await alertsStore.syncPending();
        alertsStore.startPolling();
      }
    };

    bootstrap();
  }, []);

  useEffect(() => {
    if (!!alertsStore.pollingHandle && appState !== 'active') {
      alertsStore.stopPolling();
    }
  }, [appState]);

  const onLogout = async () => {
    await clearSession();
    replace('Unauthorized');
  };

  return (
    <Stack.Navigator
      initialRouteName={'Alerts'}
      screenOptions={{
        contentStyle: { backgroundColor: '#fff' },
      }}
    >
      <Stack.Screen
        name="Alerts"
        component={AlertsScreen}
        options={{
          header: () => (
            <AppHeader>
              <TouchableOpacity onPress={onLogout}>
                <Text style={styles.actionBtn}>Logout</Text>
              </TouchableOpacity>
            </AppHeader>
          ),
        }}
      />

      <Stack.Screen
        name="AlertDetails"
        component={AlertDetailsScreen}
        options={{
          title: 'Alert Details',
          headerBackButtonDisplayMode: 'minimal',
        }}
      />
    </Stack.Navigator>
  );
};

export default AlertsStack;
