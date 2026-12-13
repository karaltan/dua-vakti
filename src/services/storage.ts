import {
  ReadLogEntry,
  ScheduleConfig,
  ScheduledNotificationSlot,
  SnoozedDua,
} from '../types';

const KEYS = {
  CONFIG: 'vakit_dua_schedule_config_v1',
  SLOTS: 'vakit_dua_scheduled_slots_v1',
  HISTORY: 'vakit_dua_read_history_v1',
  FAVORITES: 'vakit_dua_favorites_v1',
  SNOOZED: 'vakit_dua_snoozed_v1',
  CURRENT_DUA: 'vakit_dua_current_dua_id_v1',
  THEME: 'vakit_dua_theme_v1',
};

export const DEFAULT_SCHEDULE_CONFIG: ScheduleConfig = {
  notificationsEnabled: true,
  randomEnabled: true,
  randomStart: '08:00',
  randomEnd: '12:00',
  randomDailyCount: 2,
  fixedEnabled: false,
  fixedTimes: [
    { id: 'fixed-morning', time: '09:30', enabled: true, label: 'Sabah duası' },
    { id: 'fixed-evening', time: '21:00', enabled: false, label: 'Akşam duası' },
  ],
  defaultSnoozeMinutes: 30,
  showArabic: true,
  showTransliteration: true,
  arabicFontSize: 'normal',
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadScheduleConfig(): ScheduleConfig {
  const saved = safeRead<Partial<ScheduleConfig>>(KEYS.CONFIG, {});
  return {
    ...DEFAULT_SCHEDULE_CONFIG,
    ...saved,
    fixedTimes: Array.isArray(saved.fixedTimes)
      ? saved.fixedTimes
      : DEFAULT_SCHEDULE_CONFIG.fixedTimes,
  };
}

export function saveScheduleConfig(config: ScheduleConfig): void {
  safeWrite(KEYS.CONFIG, config);
}

export function loadScheduledSlots(): ScheduledNotificationSlot[] {
  return safeRead<ScheduledNotificationSlot[]>(KEYS.SLOTS, []);
}

export function saveScheduledSlots(slots: ScheduledNotificationSlot[]): void {
  safeWrite(KEYS.SLOTS, slots);
}

export function loadReadHistory(): ReadLogEntry[] {
  return safeRead<ReadLogEntry[]>(KEYS.HISTORY, []);
}

export function saveReadHistory(entries: ReadLogEntry[]): void {
  safeWrite(KEYS.HISTORY, entries);
}

export function loadFavorites(): string[] {
  return safeRead<string[]>(KEYS.FAVORITES, ['bakara-201', 'taha-25-28']);
}

export function saveFavorites(ids: string[]): void {
  safeWrite(KEYS.FAVORITES, ids);
}

export function loadSnoozedDuas(): SnoozedDua[] {
  return safeRead<SnoozedDua[]>(KEYS.SNOOZED, []);
}

export function saveSnoozedDuas(items: SnoozedDua[]): void {
  safeWrite(KEYS.SNOOZED, items);
}

export function loadCurrentDuaId(): string | null {
  try {
    return localStorage.getItem(KEYS.CURRENT_DUA);
  } catch {
    return null;
  }
}

export function saveCurrentDuaId(duaId: string): void {
  try {
    localStorage.setItem(KEYS.CURRENT_DUA, duaId);
  } catch {
    // ignore
  }
}

export function loadThemePreference(): 'light' | 'dark' {
  try {
    const val = localStorage.getItem(KEYS.THEME);
    if (val === 'dark' || val === 'light') return val;
  } catch {
    // ignore
  }
  return 'light';
}

export function saveThemePreference(theme: 'light' | 'dark'): void {
  try {
    localStorage.setItem(KEYS.THEME, theme);
  } catch {
    // ignore
  }
}
