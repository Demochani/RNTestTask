import { MMKV, createMMKV } from 'react-native-mmkv';
import * as Keychain from 'react-native-keychain';
import uuid from 'react-native-uuid';

class AppStorage {
  private readonly id: string = 'storage_v1';
  private readonly keychainService: string = 'quantumeye_mmkv_storage';
  private initProgress: Promise<void> | null = null;

  private storage: MMKV | null = null;

  isInitialized: boolean = false;

  constructor() {}

  async init() {
    if (this.storage) return;
    if (this.initProgress) return this.initProgress;

    this.initProgress = (async () => {
      const key = await this.getOrCreateEncryptionKey(this.keychainService);
      this.storage = createMMKV({
        id: this.id,
        encryptionKey: key,
      });

      this.initProgress = null;
    })();

    return this.initProgress;
  }

  async ensureInitialized() {
    if (!this.storage) {
      await this.init();
    }
  }

  async setItem<T>(key: string, value: T) {
    await this.setJson(key, JSON.stringify(value));
  }

  getItem<T>(key: string): Promise<T> {
    return this.getJson(key);
  }

  async clear(key: string) {
    await this.ensureInitialized();
    this.storage!.remove(key);
  }

  private async setJson(key: string, value: string) {
    await this.ensureInitialized();
    this.storage!.set(key, value);
  }

  private async getJson(key: string) {
    await this.ensureInitialized();
    const raw = this.storage!.getString(key);

    if (!raw) return null;

    return JSON.parse(raw);
  }

  private async getOrCreateEncryptionKey(
    service: string,
  ): Promise<string | never> {
    try {
      const credentials = await Keychain.getGenericPassword({ service });
      if (credentials && credentials.password) {
        return credentials.password;
      }
    } catch (error) {
      console.warn(`Keychain read error. Service [${service}]`, error);
    }

    const key = uuid.v4().replace(/-/g, '');
    try {
      await Keychain.setGenericPassword('mmkv', key, {
        service,
      });
    } catch (e) {
      throw new Error(
        `Failed to persist encryption key to Keychain. Service [${service}]`,
      );
    }

    return key;
  }
}

export default new AppStorage();
