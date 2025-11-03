import * as Keychain from 'react-native-keychain';
import { SessionData } from '../../types/sessionData';

class SessionStorage {
  private storageKey = 'session_storage';
  private service = 'quantumeye';

  constructor() {}

  store(sessiodData: SessionData) {
    return Keychain.setGenericPassword(
      this.storageKey,
      JSON.stringify(sessiodData),
      { service: this.service },
    );
  }

  async exists() {
    const data = await Keychain.hasGenericPassword({ service: this.service });
    return Boolean(data);
  }

  async retrieve() {
    const creds = await Keychain.getGenericPassword({ service: this.service });
    if (!creds) {
      return null;
    }
    return JSON.parse(creds.password) as SessionData;
  }

  async remove() {
    await Keychain.resetGenericPassword({ service: this.service });
  }
}

export default new SessionStorage();
