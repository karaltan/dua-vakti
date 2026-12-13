import { Capacitor } from '@capacitor/core';
import {
  LocalNotifications,
  LocalNotificationSchema,
} from '@capacitor/local-notifications';
import { getDuaById } from '../data/duas';
import {
  IncomingNotificationPayload,
  NotificationDiagnostics,
  PermissionStatusValue,
  QuranDua,
  ScheduledNotificationSlot,
} from '../types';

export const ANDROID_CHANNEL_ID = 'vakit_dua_channel';
export const ACTION_TYPE_ID = 'DUA_REMINDER_ACTIONS';
export const ACTION_MARK_READ = 'mark_read';
export const ACTION_SNOOZE = 'snooze_30';

export interface NotificationHandlers {
  onReceive: (payload: IncomingNotificationPayload) => void;
  onMarkRead: (duaId: string, notificationId: number) => void;
  onSnooze: (duaId: string, minutes: number, notificationId: number) => void;
  onOpenDua: (duaId: string, notificationId: number) => void;
}

class DuaNotificationService {
  private webTimers: Map<number, number> = new Map();
  private initialized = false;
  private handlers: NotificationHandlers | null = null;
  private listenerRemovers: Array<() => Promise<void>> = [];

  isNative(): boolean {
    return Capacitor.isNativePlatform();
  }

  getPlatform(): string {
    return Capacitor.getPlatform();
  }

  async initialize(handlers: NotificationHandlers): Promise<void> {
    this.handlers = handlers;

    if (!this.isNative()) {
      this.initialized = true;
      return;
    }

    if (this.initialized) {
      return;
    }
    this.initialized = true;

    try {
      // Create high-importance Android channel so notifications wake lockscreen & vibrate reliably
      await LocalNotifications.createChannel({
        id: ANDROID_CHANNEL_ID,
        name: 'Vakit Dua Hatırlatmaları',
        description: 'Kur’an-ı Kerim duaları için zamanlanmış günlük bildirimler',
        importance: 5, // High importance (heads-up + sound)
        visibility: 1, // Public lock screen visibility
        vibration: true,
        lights: true,
        lightColor: '#0F5C46',
      });

      // Register notification action buttons directly in the Android shade
      await LocalNotifications.registerActionTypes({
        types: [
          {
            id: ACTION_TYPE_ID,
            actions: [
              {
                id: ACTION_MARK_READ,
                title: 'Okudum',
                foreground: false,
              },
              {
                id: ACTION_SNOOZE,
                title: '30 dk Ertele',
                foreground: false,
              },
            ],
          },
        ],
      });

      const receivedHandle = await LocalNotifications.addListener(
        'localNotificationReceived',
        (notification: LocalNotificationSchema) => {
          const extra = (notification.extra ?? {}) as {
            duaId?: string;
            source?: 'random' | 'fixed' | 'snooze' | 'test';
          };
          if (extra.duaId && this.handlers) {
            this.handlers.onReceive({
              notificationId: notification.id,
              duaId: extra.duaId,
              title: notification.title,
              body: notification.body,
              source: extra.source ?? 'random',
              triggeredAt: new Date().toISOString(),
            });
          }
        }
      );

      const actionHandle = await LocalNotifications.addListener(
        'localNotificationActionPerformed',
        (event) => {
          const extra = (event.notification.extra ?? {}) as {
            duaId?: string;
            snoozeMinutes?: number;
          };
          const duaId = extra.duaId;
          const notificationId = event.notification.id;
          if (!duaId || !this.handlers) return;

          if (event.actionId === ACTION_MARK_READ) {
            this.handlers.onMarkRead(duaId, notificationId);
          } else if (event.actionId === ACTION_SNOOZE) {
            this.handlers.onSnooze(duaId, extra.snoozeMinutes ?? 30, notificationId);
          } else {
            // Default tap on the notification body
            this.handlers.onOpenDua(duaId, notificationId);
          }
        }
      );

      this.listenerRemovers.push(
        () => receivedHandle.remove(),
        () => actionHandle.remove()
      );
    } catch (error) {
      console.warn('Capacitor LocalNotifications init warning:', error);
    }
  }

  async cleanup(): Promise<void> {
    this.clearWebTimers();
    for (const remove of this.listenerRemovers) {
      try {
        await remove();
      } catch {
        // ignore
      }
    }
    this.listenerRemovers = [];
    this.initialized = false;
  }

  async getDiagnostics(): Promise<NotificationDiagnostics> {
    if (this.isNative()) {
      let permission: PermissionStatusValue = 'prompt';
      let exactAlarmStatus: NotificationDiagnostics['exactAlarmStatus'] =
        'not-applicable';
      let pendingNativeCount = 0;

      try {
        const perm = await LocalNotifications.checkPermissions();
        if (perm.display === 'granted') permission = 'granted';
        else if (perm.display === 'denied') permission = 'denied';
        else permission = 'prompt';
      } catch {
        permission = 'prompt';
      }

      try {
        if (typeof LocalNotifications.checkExactNotificationSetting === 'function') {
          const exact = await LocalNotifications.checkExactNotificationSetting();
          if (exact.exact_alarm === 'granted') exactAlarmStatus = 'granted';
          else if (exact.exact_alarm === 'denied') exactAlarmStatus = 'denied';
          else exactAlarmStatus = 'prompt';
        }
      } catch {
        exactAlarmStatus = 'not-applicable';
      }

      try {
        const pending = await LocalNotifications.getPending();
        pendingNativeCount = pending.notifications.length;
      } catch {
        pendingNativeCount = 0;
      }

      return {
        isNative: true,
        platform: this.getPlatform(),
        permission,
        exactAlarmStatus,
        pendingNativeCount,
      };
    }

    // Web environment
    let permission: PermissionStatusValue = 'unsupported';
    if (typeof window !== 'undefined' && 'Notification' in window) {
      if (Notification.permission === 'granted') permission = 'granted';
      else if (Notification.permission === 'denied') permission = 'denied';
      else permission = 'prompt';
    }

    return {
      isNative: false,
      platform: 'web',
      permission,
      exactAlarmStatus: 'not-applicable',
      pendingNativeCount: this.webTimers.size,
    };
  }

  async requestPermissions(): Promise<PermissionStatusValue> {
    if (this.isNative()) {
      try {
        const result = await LocalNotifications.requestPermissions();
        if (result.display === 'granted') return 'granted';
        if (result.display === 'denied') return 'denied';
        return 'prompt';
      } catch {
        return 'denied';
      }
    }

    if (typeof window !== 'undefined' && 'Notification' in window) {
      try {
        const result = await Notification.requestPermission();
        if (result === 'granted') return 'granted';
        if (result === 'denied') return 'denied';
        return 'prompt';
      } catch {
        return 'denied';
      }
    }

    return 'unsupported';
  }

  async openExactAlarmSettings(): Promise<void> {
    if (!this.isNative()) return;
    try {
      if (typeof LocalNotifications.changeExactNotificationSetting === 'function') {
        await LocalNotifications.changeExactNotificationSetting();
      }
    } catch (error) {
      console.warn('Exact alarm settings unavailable:', error);
    }
  }

  private buildNotificationContent(dua: QuranDua, source: 'random' | 'fixed' | 'snooze' | 'test') {
    const prefix =
      source === 'snooze'
        ? 'Ertelenen Dua Vakti'
        : source === 'test'
          ? 'Örnek Dua Bildirimi'
          : 'Dua Vakti';

    return {
      title: `${prefix} · ${dua.surah}, ${dua.ayah}`,
      body: dua.translation,
      largeBody: `${dua.transliteration}\n\n${dua.translation}`,
    };
  }

  /**
   * Synchronizes all scheduled recurring/random slots (IDs 1000..49999) with Capacitor or Web timers.
   * Snoozed notifications (IDs >= 50000) are preserved unless explicitly canceled.
   */
  async syncSchedule(
    slots: ScheduledNotificationSlot[],
    defaultSnoozeMinutes = 30
  ): Promise<void> {
    if (this.isNative()) {
      try {
        const pending = await LocalNotifications.getPending();
        const regularIds = pending.notifications
          .filter((n) => n.id < 50000)
          .map((n) => ({ id: n.id }));

        if (regularIds.length > 0) {
          await LocalNotifications.cancel({ notifications: regularIds });
        }

        const nowMs = Date.now();
        const futureSlots = slots.filter(
          (s) => new Date(s.scheduledAt).getTime() > nowMs + 10_000
        );

        if (futureSlots.length === 0) return;

        // Android schedules up to 50 pending alarms reliably; cap at 40 for 7-day window
        const notifications: LocalNotificationSchema[] = futureSlots
          .slice(0, 40)
          .map((slot) => {
            const dua = getDuaById(slot.duaId);
            const fallbackTitle = 'Dua Vakti · Vakit Dua';
            const fallbackBody = 'Kur’an-ı Kerim’den bugünün duasını okumak için dokunun.';
            const content = dua
              ? this.buildNotificationContent(dua, slot.source)
              : { title: fallbackTitle, body: fallbackBody, largeBody: fallbackBody };

            return {
              id: slot.id,
              title: content.title,
              body: content.body,
              largeBody: content.largeBody,
              summaryText: 'Vakit Dua',
              channelId: ANDROID_CHANNEL_ID,
              actionTypeId: ACTION_TYPE_ID,
              autoCancel: true,
              schedule: {
                at: new Date(slot.scheduledAt),
                allowWhileIdle: true, // Guaranteed delivery even in Android Doze mode
              },
              extra: {
                duaId: slot.duaId,
                source: slot.source,
                snoozeMinutes: defaultSnoozeMinutes,
              },
            };
          });

        await LocalNotifications.schedule({ notifications });
      } catch (error) {
        console.warn('Native schedule sync warning:', error);
      }
      return;
    }

    // Web preview timers for upcoming slots within next 24h
    this.clearWebRegularTimers();
    const nowMs = Date.now();
    for (const slot of slots) {
      const delayMs = new Date(slot.scheduledAt).getTime() - nowMs;
      if (delayMs > 0 && delayMs <= 24 * 60 * 60 * 1000) {
        const timerId = window.setTimeout(() => {
          this.webTimers.delete(slot.id);
          const dua = getDuaById(slot.duaId);
          if (dua) {
            this.deliverWebNotification(slot.id, dua, slot.source);
          }
        }, delayMs);
        this.webTimers.set(slot.id, timerId);
      }
    }
  }

  /**
   * Schedules a one-time exact snooze notification `minutes` from now.
   */
  async scheduleSnooze(
    dua: QuranDua,
    minutes: number
  ): Promise<{ id: number; remindAt: string }> {
    const id = 50000 + (Math.floor(Math.random() * 45000) % 45000);
    const remindDate = new Date(Date.now() + minutes * 60_000);
    const content = this.buildNotificationContent(dua, 'snooze');

    if (this.isNative()) {
      try {
        await LocalNotifications.schedule({
          notifications: [
            {
              id,
              title: content.title,
              body: content.body,
              largeBody: content.largeBody,
              summaryText: 'Ertelenen Dua',
              channelId: ANDROID_CHANNEL_ID,
              actionTypeId: ACTION_TYPE_ID,
              autoCancel: true,
              schedule: {
                at: remindDate,
                allowWhileIdle: true,
              },
              extra: {
                duaId: dua.id,
                source: 'snooze',
                snoozeMinutes: minutes,
              },
            },
          ],
        });
      } catch (error) {
        console.warn('Native snooze schedule warning:', error);
      }
    } else {
      const timerId = window.setTimeout(() => {
        this.webTimers.delete(id);
        this.deliverWebNotification(id, dua, 'snooze');
      }, minutes * 60_000);
      this.webTimers.set(id, timerId);
    }

    return { id, remindAt: remindDate.toISOString() };
  }

  async cancelNotification(id: number): Promise<void> {
    if (this.isNative()) {
      try {
        await LocalNotifications.cancel({ notifications: [{ id }] });
      } catch {
        // ignore
      }
      return;
    }

    const timerId = this.webTimers.get(id);
    if (timerId !== undefined) {
      window.clearTimeout(timerId);
      this.webTimers.delete(id);
    }
  }

  /**
   * Sends a test notification immediately or after `delaySeconds` (useful for testing
   * Android background/lockscreen delivery or previewing the notification banner on web).
   */
  async sendTestNotification(
    dua: QuranDua,
    delaySeconds = 0,
    defaultSnoozeMinutes = 30
  ): Promise<void> {
    const id = 95000 + Math.floor(Math.random() * 4000);
    const content = this.buildNotificationContent(dua, 'test');

    if (this.isNative()) {
      const targetTime = new Date(Date.now() + Math.max(1, delaySeconds) * 1000);
      await LocalNotifications.schedule({
        notifications: [
          {
            id,
            title: content.title,
            body: content.body,
            largeBody: content.largeBody,
            summaryText: 'Test Bildirimi',
            channelId: ANDROID_CHANNEL_ID,
            actionTypeId: ACTION_TYPE_ID,
            autoCancel: true,
            schedule: {
              at: targetTime,
              allowWhileIdle: true,
            },
            extra: {
              duaId: dua.id,
              source: 'test',
              snoozeMinutes: defaultSnoozeMinutes,
            },
          },
        ],
      });
      return;
    }

    if (delaySeconds <= 0) {
      this.deliverWebNotification(id, dua, 'test');
      return;
    }

    const timerId = window.setTimeout(() => {
      this.webTimers.delete(id);
      this.deliverWebNotification(id, dua, 'test');
    }, delaySeconds * 1000);
    this.webTimers.set(id, timerId);
  }

  private deliverWebNotification(
    notificationId: number,
    dua: QuranDua,
    source: 'random' | 'fixed' | 'snooze' | 'test'
  ): void {
    const content = this.buildNotificationContent(dua, source);

    // Trigger real browser notification if permission is granted
    if (
      typeof window !== 'undefined' &&
      'Notification' in window &&
      Notification.permission === 'granted'
    ) {
      try {
        const n = new Notification(content.title, {
          body: content.body,
          tag: `vakit-dua-${notificationId}`,
        });
        n.onclick = () => {
          window.focus();
          this.handlers?.onOpenDua(dua.id, notificationId);
          n.close();
        };
      } catch {
        // Fallback smoothly to in-app notification banner
      }
    }

    // Always surface the interactive phone-style notification banner inside the app
    this.handlers?.onReceive({
      notificationId,
      duaId: dua.id,
      title: content.title,
      body: content.body,
      source,
      triggeredAt: new Date().toISOString(),
    });
  }

  private clearWebRegularTimers(): void {
    for (const [id, timerId] of this.webTimers.entries()) {
      if (id < 50000) {
        window.clearTimeout(timerId);
        this.webTimers.delete(id);
      }
    }
  }

  private clearWebTimers(): void {
    for (const timerId of this.webTimers.values()) {
      window.clearTimeout(timerId);
    }
    this.webTimers.clear();
  }
}

export const notificationService = new DuaNotificationService();
