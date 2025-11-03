import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute } from '@react-navigation/native';
import { AlertsStackRouteProp } from '../../stacks/alerts/types';
import { StyleSheet, Text } from 'react-native';
import { alertsStore } from '../../../store/alertsStore';
import ConcealmentDetails from '../../../components/alertDetails/concealmentDetails';
import { IConcealmentAlert } from '../../../models/concealmentAlert';
import FaceDetectionDetails from '../../../components/alertDetails/faceDetectionDetails';
import { showMessage } from 'react-native-flash-message';

const AlertDetailsScreen = () => {
  const { id } = useRoute<AlertsStackRouteProp>().params || {};
  const alert = alertsStore.getById(id || '');

  if (!alert) {
    return <NotFound />;
  }

  const isConcealment = !('individual' in alert);

  return (
    <SafeAreaView style={style.flex}>
      {isConcealment ? (
        <ConcealmentDetails alert={alert as IConcealmentAlert} />
      ) : (
        <FaceDetectionDetails
          alert={alert}
          onConfirm={async () => {
            try {
              await alertsStore.confirm(alert.id);
            } catch (error) {
              showMessage({ message: 'Confirmation failed', type: 'warning' });
            }
          }}
          onDismiss={async () => {
            try {
              await alertsStore.confirm(alert.id, false);
            } catch (error) {
              showMessage({ message: 'Confirmation failed', type: 'warning' });
            }
          }}
        />
      )}
    </SafeAreaView>
  );
};

export default AlertDetailsScreen;

const NotFound = () => {
  return (
    <SafeAreaView style={[style.flex, style.notFound]}>
      <Text style={style.notFoundMessage}>Alert not found.</Text>
    </SafeAreaView>
  );
};

const style = StyleSheet.create({
  flex: {
    flex: 1,
  },
  notFound: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  notFoundMessage: {
    fontSize: 24,
    color: '#e36912',
    fontWeight: 700,
  },
});
