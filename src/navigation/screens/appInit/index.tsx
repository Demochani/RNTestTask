import { useCallback, useEffect } from 'react';
import Loader from '../../../components/loader';
import { isConnected } from '../../../lib/network';
import { restoreSession } from '../../../lib/session';
import { replace } from '../../utils/navigationUtils';
import sessionStorage from '../../../lib/storage/sessionStorage';
import { checkIsJwtExpires } from '../../../lib/jwt';
import { showMessage } from 'react-native-flash-message';

const AppInitScreen = () => {
  const runUnauthorizedUserFlow = useCallback(() => {
    replace('Unauthorized');
  }, []);

  const runAuthorizedUserFlow = useCallback(() => {
    replace('AlertsStack');
  }, []);

  const initFlow = async () => {
    const connectionEnabled = await isConnected();

    if (connectionEnabled) {
      try {
        const result = await restoreSession();
        if (!result) {
          return runUnauthorizedUserFlow();
        }

        return runAuthorizedUserFlow();
      } catch (error) {
        return runUnauthorizedUserFlow();
      }
    } else {
      showMessage({
        message: 'No connection',
        type: 'info',
      });
      const sessionData = await sessionStorage.retrieve();
      if (sessionData) {
        const canEnter = !checkIsJwtExpires(sessionData.accessToken);
        if (canEnter) {
          return runAuthorizedUserFlow();
        }
      }
      return runUnauthorizedUserFlow();
    }
  };

  useEffect(() => {
    initFlow();
  }, []);

  return <Loader fullScreen />;
};

export default AppInitScreen;
