import { SafeAreaView } from 'react-native-safe-area-context';
import { AlertsStackNavigationProp } from '../../stacks/alerts/types';
import { AlertsList } from '../../../components/alertsList';
import { alertsStore } from '../../../store/alertsStore';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { observer } from 'mobx-react-lite';
import { StyleSheet, View } from 'react-native';
import { isConnected } from '../../../lib/network';
import { showMessage } from 'react-native-flash-message';
import profileStore from '../../../store/profileStore';
import { parseAlertIdFromUrl } from '../../deeplinking/hadleDeepLink';
import { reaction } from 'mobx';
import { SkeletonList } from '../../../components/skeletonList';

const AlertsScreen = () => {
  const navigation = useNavigation<AlertsStackNavigationProp>();
  const [highlightId, setHighlightId] = useState<string | null>(null);

  useEffect(() => {
    const init = async () => {
      const connected = await isConnected();
      if (connected) {
        await alertsStore.syncPending();
        alertsStore.startPolling();
      } else {
        showMessage({
          message: 'No connection',
          type: 'info',
        });
      }
    };

    init();
  }, []);

  useEffect(() => {
    const id = alertsStore.highlightedAlertId;
    if (id !== '') {
      setHighlightId(id);
      alertsStore.highlightAlert('');
    }
  }, [alertsStore.highlightedAlertId]);

  if (alertsStore.loading || alertsStore.alerts.length === 0) {
    return (
      <SafeAreaView
        style={styles.container}
        edges={['left', 'right', 'bottom']}
      >
        <SkeletonList
          count={6}
          contentContainerStyle={{ paddingHorizontal: 10 }}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <AlertsList
        alerts={alertsStore.alerts}
        onPressAlert={id => {
          navigation.navigate('AlertDetails', { id });
        }}
        refreshing={alertsStore.loading}
        onRefresh={() => alertsStore.fetchAlerts(true)}
        highlightId={highlightId}
        afterScroll={() => {
          setHighlightId(null);
        }}
      />
    </SafeAreaView>
  );
};

export default observer(AlertsScreen);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 16,
  },
});
