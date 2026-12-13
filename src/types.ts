export type DuaTheme =
  | 'Huzur'
  | 'Bağışlanma'
  | 'Aile'
  | 'İlim'
  | 'Sabır'
  | 'Korunma'
  | 'Hidayet'
  | 'Şükür'
  | 'Şifa';

export interface QuranDua {
  id: string;
  surah: string;
  ayah: string;
  theme: DuaTheme;
  arabic: string;
  transliteration: string;
  translation: string;
  shortSummary: string;
}

export interface FixedTimeSlot {
  id: string;
  time: string; // HH:MM (24h)
  enabled: boolean;
  label: string;
}

export interface ScheduleConfig {
  notificationsEnabled: boolean;
  randomEnabled: boolean;
  randomStart: string; // default "08:00"
  randomEnd: string; // default "12:00"
  randomDailyCount: number; // 1 to 5
  fixedEnabled: boolean;
  fixedTimes: FixedTimeSlot[];
  defaultSnoozeMinutes: number; // default 30
  showArabic: boolean;
  showTransliteration: boolean;
  arabicFontSize: 'normal' | 'large';
}

export interface ScheduledNotificationSlot {
  id: number; // Positive 32-bit int for Android AlarmManager
  duaId: string;
  scheduledAt: string; // ISO string
  source: 'random' | 'fixed' | 'snooze';
  label: string;
}

export interface ReadLogEntry {
  id: string;
  duaId: string;
  readAt: string; // ISO string
  source: 'notification' | 'manual' | 'snooze';
}

export interface SnoozedDua {
  id: number; // Notification ID
  duaId: string;
  snoozedAt: string; // ISO string
  remindAt: string; // ISO string
  minutes: number;
}

export interface IncomingNotificationPayload {
  notificationId: number;
  duaId: string;
  title: string;
  body: string;
  source: 'random' | 'fixed' | 'snooze' | 'test';
  triggeredAt: string;
}

export type PermissionStatusValue = 'granted' | 'denied' | 'prompt' | 'unsupported';

export interface NotificationDiagnostics {
  isNative: boolean;
  platform: string;
  permission: PermissionStatusValue;
  exactAlarmStatus: 'granted' | 'denied' | 'prompt' | 'not-applicable';
  pendingNativeCount: number;
}

export type AppTab = 'dua' | 'schedule' | 'archive' | 'history';
