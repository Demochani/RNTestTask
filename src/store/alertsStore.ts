import { makeAutoObservable, runInAction } from 'mobx';
import { getAlerts, confirm as apiConfirm, Alert } from '../api/alerts';
import appStorage from '../lib/storage/appStorage';
import { hapticSuccess, hapticWarning } from '../lib/haptics';
import { isConnected } from '../lib/network';

const CACHE_KEY = 'cached_alerts_v1';
const POLL_INTERVAL = 20000; // 20s

class AlertsStore {
  alerts: Array<Alert> = [];
  highlightedAlertId: string = '';
  lastSync: string | null = null;
  loading = false;
  pendingConfirmations: { id: string; match: boolean }[] = [];
  pollingHandle?: ReturnType<typeof setTimeout>;

  constructor() {
    makeAutoObservable(this, {
      lastSync: false,
    });
  }

  getById(id: string) {
    return this.alerts.find(a => a.id === id);
  }

  highlightAlert(id: string) {
    this.highlightedAlertId = id;
  }

  async loadCache() {
    if (this.alerts.length === 0) {
      const cached = await appStorage.getItem<Alert[]>(CACHE_KEY);
      if (cached) {
        this.alerts = cached;
        this.lastSync = cached.at(-1)?.timestamp || null;
      }
    }
  }

  startPolling() {
    if (this.pollingHandle) {
      clearInterval(this.pollingHandle);
    }

    this.fetchAlerts(true);
    this.pollingHandle = setInterval(() => {
      this.fetchAlerts();
    }, POLL_INTERVAL);
  }

  stopPolling() {
    if (this.pollingHandle) {
      clearInterval(this.pollingHandle);
      this.pollingHandle = undefined;
    }
  }

  async fetchAlerts(forceFull?: boolean) {
    this.loading = true;
    try {
      if (forceFull) {
        this.lastSync = null;
      }
      const {
        data: { alerts, lastSync },
      } = await getAlerts(this.lastSync);

      const oldLen = this.alerts.length;
      this.alerts = forceFull ? alerts : [...this.alerts, ...alerts];
      this.lastSync = lastSync;

      await appStorage.setItem(CACHE_KEY, this.alerts);

      const newLen = this.alerts.length;
      if (newLen > oldLen && !forceFull) {
        hapticSuccess();
      }
    } catch (error) {
      console.warn('fetch alerts failed', error);
    } finally {
      this.loading = false;
    }
  }

  async confirm(alertId: string, match: boolean = true) {
    const isConnectedState = await isConnected();
    if (isConnectedState) {
      runInAction(() => this.pendingConfirmations.push({ id: alertId, match }));
      await appStorage.setItem('pending_confirms', this.pendingConfirmations);
      return;
    }
    try {
      await apiConfirm(alertId, match);
      this.alerts = this.alerts.map(a =>
        a.id === alertId ? { ...a, confirmed: true } : a,
      );
      hapticSuccess();
    } catch (e) {
      // fall back to queueing
      runInAction(() => this.pendingConfirmations.push({ id: alertId, match }));
      hapticWarning();
    }
  }

  async syncPending() {
    let pending = await appStorage.getItem<{ id: string; match: boolean }[]>(
      'pending_confirms',
    );

    for (const { id, match } of [...(pending || [])]) {
      try {
        await apiConfirm(id, match);
        pending = pending.filter(x => x.id !== id);
      } catch (e) {
        // keep it in queue
      }
    }

    this.pendingConfirmations = pending;

    appStorage.setItem('pending_confirms', this.pendingConfirmations);
  }
}

export const alertsStore = new AlertsStore();
