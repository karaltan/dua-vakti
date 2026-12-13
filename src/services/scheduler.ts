import { QURAN_DUAS } from '../data/duas';
import { ScheduleConfig, ScheduledNotificationSlot } from '../types';

/**
 * Parses "HH:MM" into total minutes from midnight (0..1439).
 */
export function parseTimeToMinutes(timeStr: string): number {
  const [hRaw, mRaw] = timeStr.split(':');
  const h = Number(hRaw);
  const m = Number(mRaw);
  if (Number.isNaN(h) || Number.isNaN(m)) return 8 * 60;
  return Math.max(0, Math.min(23 * 60 + 59, h * 60 + m));
}

export function formatMinutesToTime(totalMinutes: number): string {
  const clamped = ((Math.round(totalMinutes) % 1440) + 1440) % 1440;
  const h = Math.floor(clamped / 60);
  const m = clamped % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

/**
 * Generates well-spaced random minute timestamps within [startMin, endMin].
 */
function pickRandomMinutesInWindow(
  startMin: number,
  endMin: number,
  count: number
): number[] {
  const safeStart = Math.min(startMin, endMin);
  const safeEnd = Math.max(startMin, endMin);
  const span = Math.max(1, safeEnd - safeStart);

  if (count <= 1 || span < 10) {
    return [safeStart + Math.floor(Math.random() * (span + 1))];
  }

  // Divide the window into equal segments with jitter so random times are spread naturally
  const segmentSize = span / count;
  const results: number[] = [];
  for (let i = 0; i < count; i++) {
    const segStart = safeStart + Math.floor(i * segmentSize);
    const segEnd = Math.min(
      safeEnd,
      safeStart + Math.floor((i + 1) * segmentSize) - (i < count - 1 ? 5 : 0)
    );
    const localSpan = Math.max(0, segEnd - segStart);
    const chosen = segStart + Math.floor(Math.random() * (localSpan + 1));
    results.push(chosen);
  }

  return results.sort((a, b) => a - b);
}

/**
 * Generates upcoming local notification slots for the next `daysAhead` days (default 7 days).
 * Each slot gets a unique positive 32-bit integer ID suitable for Android AlarmManager.
 */
export function generateUpcomingSchedule(
  config: ScheduleConfig,
  daysAhead = 7,
  now: Date = new Date()
): ScheduledNotificationSlot[] {
  if (!config.notificationsEnabled) {
    return [];
  }

  const slots: ScheduledNotificationSlot[] = [];
  const usedDuaIds: string[] = [];

  const pickNextDuaId = (): string => {
    const available = QURAN_DUAS.filter((d) => !usedDuaIds.includes(d.id));
    const pool = available.length > 0 ? available : QURAN_DUAS;
    if (available.length === 0) {
      usedDuaIds.length = 0;
    }
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    usedDuaIds.push(chosen.id);
    return chosen.id;
  };

  let idCounter = 1001;
  const startMin = parseTimeToMinutes(config.randomStart);
  const endMin = parseTimeToMinutes(config.randomEnd);

  for (let dayOffset = 0; dayOffset < daysAhead; dayOffset++) {
    const dayDate = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + dayOffset,
      0,
      0,
      0,
      0
    );

    if (config.randomEnabled && config.randomDailyCount > 0) {
      const randomMinutes = pickRandomMinutesInWindow(
        startMin,
        endMin,
        config.randomDailyCount
      );

      for (const mins of randomMinutes) {
        const target = new Date(dayDate.getTime());
        target.setHours(Math.floor(mins / 60), mins % 60, 0, 0);

        if (target.getTime() > now.getTime() + 30_000) {
          slots.push({
            id: idCounter++,
            duaId: pickNextDuaId(),
            scheduledAt: target.toISOString(),
            source: 'random',
            label: `Rastgele (${config.randomStart}–${config.randomEnd})`,
          });
        }
      }
    }

    if (config.fixedEnabled) {
      const enabledFixed = config.fixedTimes.filter((t) => t.enabled);
      for (const fixed of enabledFixed) {
        const mins = parseTimeToMinutes(fixed.time);
        const target = new Date(dayDate.getTime());
        target.setHours(Math.floor(mins / 60), mins % 60, 0, 0);

        if (target.getTime() > now.getTime() + 30_000) {
          slots.push({
            id: idCounter++,
            duaId: pickNextDuaId(),
            scheduledAt: target.toISOString(),
            source: 'fixed',
            label: fixed.label.trim() || `Sabit saat (${fixed.time})`,
          });
        }
      }
    }
  }

  return slots.sort(
    (a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime()
  );
}

export function formatTurkishTime(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleTimeString('tr-TR', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

export function formatTurkishDayLabel(isoString: string, now = new Date()): string {
  const date = new Date(isoString);
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfTarget = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  );
  const diffDays = Math.round(
    (startOfTarget.getTime() - startOfToday.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (diffDays === 0) return 'Bugün';
  if (diffDays === 1) return 'Yarın';
  return date.toLocaleDateString('tr-TR', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
  });
}

export function formatRelativeCountdown(isoString: string, now = new Date()): string {
  const diffMs = new Date(isoString).getTime() - now.getTime();
  if (diffMs <= 0) return 'Şimdi';
  const totalMins = Math.ceil(diffMs / 60_000);
  if (totalMins < 60) {
    return `${totalMins} dk sonra`;
  }
  const hours = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  if (hours < 24) {
    return mins > 0 ? `${hours} sa ${mins} dk sonra` : `${hours} saat sonra`;
  }
  const days = Math.floor(hours / 24);
  const remHours = hours % 24;
  return remHours > 0 ? `${days} gün ${remHours} sa sonra` : `${days} gün sonra`;
}
