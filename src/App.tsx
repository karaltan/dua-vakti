import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Bell,
  BookOpen,
  CalendarClock,
  History,
  Library,
  Moon,
  Sun,
} from 'lucide-react';
import { ArchiveView } from './components/ArchiveView';
import { DuaView } from './components/DuaView';
import { HistorySettingsView } from './components/HistorySettingsView';
import { NotificationBanner } from './components/NotificationBanner';
import { ScheduleView } from './components/ScheduleView';
import { SnoozeSheet } from './components/SnoozeSheet';
import { getDuaById, getRandomDua, QURAN_DUAS } from './data/duas';
import { notificationService } from './services/notifications';
import { generateUpcomingSchedule } from './services/scheduler';
import {
  loadCurrentDuaId,
  loadFavorites,
  loadReadHistory,
  loadScheduleConfig,
  loadScheduledSlots,
  loadSnoozedDuas,
  loadThemePreference,
  saveCurrentDuaId,
  saveFavorites,
  saveReadHistory,
  saveScheduleConfig,
  saveScheduledSlots,
  saveSnoozedDuas,
  saveThemePreference,
} from './services/storage';
import {
  AppTab,
  IncomingNotificationPayload,
  NotificationDiagnostics,
  QuranDua,
  ReadLogEntry,
  ScheduleConfig,
  ScheduledNotificationSlot,
  SnoozedDua,
} from './types';

function computeTodayStats(history: ReadLogEntry[]) {
  const now = new Date();
  const todayKey = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;

  const readDuaIdsToday = new Set<string>();
  const uniqueDays = new Set<string>();

  for (const entry of history) {
    const d = new Date(entry.readAt);
    const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    uniqueDays.add(key);
    if (key === todayKey) {
      readDuaIdsToday.add(entry.duaId);
    }
  }

  let streakDays = 0;
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  while (true) {
    const key = `${cursor.getFullYear()}-${cursor.getMonth()}-${cursor.getDate()}`;
    if (uniqueDays.has(key)) {
      streakDays += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else if (streakDays === 0) {
      // Allow yesterday's streak to continue if user hasn't read yet today
      cursor.setDate(cursor.getDate() - 1);
      const yKey = `${cursor.getFullYear()}-${cursor.getMonth()}-${cursor.getDate()}`;
      if (uniqueDays.has(yKey)) {
        streakDays += 1;
        cursor.setDate(cursor.getDate() - 1);
      } else {
        break;
      }
    } else {
      break;
    }
  }

  return {
    todayReadCount: history.filter((e) => {
      const d = new Date(e.readAt);
      return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}` === todayKey;
    }).length,
    readDuaIdsToday,
    streakDays,
  };
}

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('dua');
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    loadThemePreference()
  );

  const [config, setConfig] = useState<ScheduleConfig>(() =>
    loadScheduleConfig()
  );
  const [slots, setSlots] = useState<ScheduledNotificationSlot[]>(() => {
    const saved = loadScheduledSlots();
    const nowMs = Date.now();
    const validFuture = saved.filter(
      (s) => new Date(s.scheduledAt).getTime() > nowMs + 30_000
    );
    if (validFuture.length > 0) return validFuture;
    return generateUpcomingSchedule(loadScheduleConfig(), 7);
  });

  const [history, setHistory] = useState<ReadLogEntry[]>(() =>
    loadReadHistory()
  );
  const [favorites, setFavorites] = useState<string[]>(() => loadFavorites());
  const [snoozed, setSnoozed] = useState<SnoozedDua[]>(() =>
    loadSnoozedDuas().filter(
      (item) => new Date(item.remindAt).getTime() > Date.now()
    )
  );

  const [currentDua, setCurrentDua] = useState<QuranDua>(() => {
    const savedId = loadCurrentDuaId();
    return (savedId && getDuaById(savedId)) || QURAN_DUAS[0];
  });

  const [justMarkedRead, setJustMarkedRead] = useState(false);
  const [snoozeSheetOpen, setSnoozeSheetOpen] = useState(false);
  const [incomingNotification, setIncomingNotification] =
    useState<IncomingNotificationPayload | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [diagnostics, setDiagnostics] = useState<NotificationDiagnostics>({
    isNative: notificationService.isNative(),
    platform: notificationService.getPlatform(),
    permission: 'prompt',
    exactAlarmStatus: 'not-applicable',
    pendingNativeCount: 0,
  });

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  // Apply light/dark theme to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveThemePreference(theme);
  }, [theme]);

  // Persist current dua
  useEffect(() => {
    saveCurrentDuaId(currentDua.id);
  }, [currentDua]);

  // Persist history, favorites, snoozed
  useEffect(() => {
    saveReadHistory(history);
  }, [history]);

  useEffect(() => {
    saveFavorites(favorites);
  }, [favorites]);

  useEffect(() => {
    saveSnoozedDuas(snoozed);
  }, [snoozed]);

  const refreshDiagnostics = useCallback(async () => {
    const diag = await notificationService.getDiagnostics();
    setDiagnostics(diag);
  }, []);

  const markDuaAsRead = useCallback(
    async (
      duaId: string,
      source: 'notification' | 'manual' | 'snooze' = 'manual',
      notificationId?: number
    ) => {
      const entry: ReadLogEntry = {
        id: `read-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        duaId,
        readAt: new Date().toISOString(),
        source,
      };
      setHistory((prev) => [entry, ...prev].slice(0, 200));

      // Cancel any active snooze for this dua
      setSnoozed((prev) => {
        const toCancel = prev.filter((item) => item.duaId === duaId);
        for (const item of toCancel) {
          void notificationService.cancelNotification(item.id);
        }
        return prev.filter((item) => item.duaId !== duaId);
      });

      if (notificationId !== undefined) {
        void notificationService.cancelNotification(notificationId);
      }

      setIncomingNotification((curr) =>
        curr && curr.duaId === duaId ? null : curr
      );

      if (duaId === currentDua.id) {
        setJustMarkedRead(true);
        window.setTimeout(() => setJustMarkedRead(false), 2600);
      }

      showToast('Allah kabul etsin · Dua okundu olarak kaydedildi.');
    },
    [currentDua.id, showToast]
  );

  const snoozeDua = useCallback(
    async (duaId: string, minutes: number, dismissNotificationId?: number) => {
      const dua = getDuaById(duaId);
      if (!dua) return;

      const scheduled = await notificationService.scheduleSnooze(dua, minutes);
      const newItem: SnoozedDua = {
        id: scheduled.id,
        duaId: dua.id,
        snoozedAt: new Date().toISOString(),
        remindAt: scheduled.remindAt,
        minutes,
      };

      setSnoozed((prev) => [newItem, ...prev]);

      if (dismissNotificationId !== undefined) {
        void notificationService.cancelNotification(dismissNotificationId);
      }

      setIncomingNotification(null);
      setSnoozeSheetOpen(false);
      await refreshDiagnostics();

      const timeStr = new Date(scheduled.remindAt).toLocaleTimeString('tr-TR', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });
      showToast(`Dua saat ${timeStr} için ertelendi.`);
    },
    [refreshDiagnostics, showToast]
  );

  // Initialize Capacitor / Web notification listeners once
  useEffect(() => {
    void notificationService
      .initialize({
        onReceive: (payload) => {
          setIncomingNotification(payload);
          const dua = getDuaById(payload.duaId);
          if (dua) {
            setCurrentDua(dua);
          }
        },
        onMarkRead: (duaId, notificationId) => {
          void markDuaAsRead(duaId, 'notification', notificationId);
        },
        onSnooze: (duaId, minutes, notificationId) => {
          void snoozeDua(duaId, minutes, notificationId);
        },
        onOpenDua: (duaId) => {
          const dua = getDuaById(duaId);
          if (dua) {
            setCurrentDua(dua);
          }
          setIncomingNotification(null);
          setActiveTab('dua');
        },
      })
      .then(() => refreshDiagnostics());

    return () => {
      void notificationService.cleanup();
    };
  }, [markDuaAsRead, refreshDiagnostics, snoozeDua]);

  // Sync schedule whenever slots or config change
  useEffect(() => {
    saveScheduleConfig(config);
    saveScheduledSlots(slots);
    void notificationService
      .syncSchedule(slots, config.defaultSnoozeMinutes)
      .then(() => refreshDiagnostics());
  }, [config, slots, refreshDiagnostics]);

  // Clean up expired snoozes every 30s
  useEffect(() => {
    const interval = window.setInterval(() => {
      const nowMs = Date.now();
      setSnoozed((prev) =>
        prev.filter((item) => new Date(item.remindAt).getTime() > nowMs)
      );
      setSlots((prev) =>
        prev.filter((slot) => new Date(slot.scheduledAt).getTime() > nowMs)
      );
    }, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  const handleUpdateConfig = useCallback(
    (updater: (prev: ScheduleConfig) => ScheduleConfig) => {
      setConfig((prev) => {
        const next = updater(prev);
        const scheduleChanged =
          prev.notificationsEnabled !== next.notificationsEnabled ||
          prev.randomEnabled !== next.randomEnabled ||
          prev.randomStart !== next.randomStart ||
          prev.randomEnd !== next.randomEnd ||
          prev.randomDailyCount !== next.randomDailyCount ||
          prev.fixedEnabled !== next.fixedEnabled ||
          JSON.stringify(prev.fixedTimes) !== JSON.stringify(next.fixedTimes);

        if (scheduleChanged) {
          setSlots(generateUpcomingSchedule(next, 7));
        }
        return next;
      });
    },
    []
  );

  const handleRegenerateRandom = useCallback(() => {
    const regenerated = generateUpcomingSchedule(config, 7);
    setSlots(regenerated);
    showToast('Rastgele dua saatleri yenilendi ve bildirimler güncellendi.');
  }, [config, showToast]);

  const handleRequestPermission = useCallback(async () => {
    const status = await notificationService.requestPermissions();
    await refreshDiagnostics();
    if (status === 'granted') {
      showToast('Bildirim izni verildi.');
    } else if (status === 'denied') {
      showToast('Bildirim izni kapalı. Cihaz ayarlarından açabilirsiniz.');
    }
  }, [refreshDiagnostics, showToast]);

  const handleOpenExactAlarmSettings = useCallback(async () => {
    await notificationService.openExactAlarmSettings();
    await refreshDiagnostics();
  }, [refreshDiagnostics]);

  const handleSendTestNotification = useCallback(
    async (delaySeconds = 0) => {
      const sampleDua = getRandomDua([currentDua.id]);
      if (diagnostics.permission === 'prompt') {
        await notificationService.requestPermissions();
        await refreshDiagnostics();
      }
      await notificationService.sendTestNotification(
        sampleDua,
        delaySeconds,
        config.defaultSnoozeMinutes
      );
      if (delaySeconds > 0) {
        showToast(`${delaySeconds} saniye sonra test bildirimi gönderilecek.`);
      }
    },
    [
      config.defaultSnoozeMinutes,
      currentDua.id,
      diagnostics.permission,
      refreshDiagnostics,
      showToast,
    ]
  );

  const handleNextRandomDua = useCallback(() => {
    const next = getRandomDua([currentDua.id]);
    setCurrentDua(next);
    setJustMarkedRead(false);
  }, [currentDua.id]);

  const handleToggleFavorite = useCallback((duaId: string) => {
    setFavorites((prev) =>
      prev.includes(duaId)
        ? prev.filter((id) => id !== duaId)
        : [duaId, ...prev]
    );
  }, []);

  const handleCancelSnooze = useCallback(
    async (snoozeId: number) => {
      await notificationService.cancelNotification(snoozeId);
      setSnoozed((prev) => prev.filter((item) => item.id !== snoozeId));
      await refreshDiagnostics();
      showToast('Erteleme iptal edildi.');
    },
    [refreshDiagnostics, showToast]
  );

  const { todayReadCount, readDuaIdsToday, streakDays } = useMemo(
    () => computeTodayStats(history),
    [history]
  );

  const upcomingSlots = useMemo(() => {
    const nowMs = Date.now();
    return slots.filter((s) => new Date(s.scheduledAt).getTime() > nowMs);
  }, [slots]);

  const navItems: Array<{ id: AppTab; label: string; icon: typeof BookOpen }> = [
    { id: 'dua', label: 'Dua', icon: BookOpen },
    { id: 'schedule', label: 'Zamanlama', icon: CalendarClock },
    { id: 'archive', label: 'Arşiv', icon: Library },
    { id: 'history', label: 'Geçmiş', icon: History },
  ];

  return (
    <div className="min-h-screen bg-[#F7F8F6] text-[#16201B] transition-colors dark:bg-[#0D1311] dark:text-[#F1F5F2]">
      {/* Incoming Interactive Notification Banner */}
      <NotificationBanner
        notification={incomingNotification}
        defaultSnoozeMinutes={config.defaultSnoozeMinutes}
        onMarkRead={(duaId, notifId) =>
          void markDuaAsRead(duaId, 'notification', notifId)
        }
        onSnooze={(duaId, mins, notifId) => void snoozeDua(duaId, mins, notifId)}
        onOpen={(duaId) => {
          const dua = getDuaById(duaId);
          if (dua) setCurrentDua(dua);
          setIncomingNotification(null);
          setActiveTab('dua');
        }}
        onDismiss={() => setIncomingNotification(null)}
      />

      {/* Desktop Top Bar (Strict 3-Zone Contract) */}
      <header className="sticky top-0 z-30 border-b border-[#E4E7E3] bg-[#F7F8F6]/90 backdrop-blur-md pt-safe dark:border-[#1E2B26] dark:bg-[#0D1311]/90">
        {/* Desktop Header */}
        <div className="mx-auto hidden h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:flex">
          <button
            type="button"
            onClick={() => setActiveTab('dua')}
            className="flex items-center gap-2.5 font-display text-xl font-semibold tracking-tight text-[#16201B] whitespace-nowrap shrink-0 dark:text-[#F1F5F2]"
          >
            <img
              src="./icon-192.png"
              alt="Vakit Dua ikonu"
              className="h-8 w-8 rounded-lg object-cover shadow-xs"
            />
            <span>Vakit Dua</span>
          </button>

          <nav
            aria-label="Ana gezinme"
            className="flex items-center gap-7 text-sm font-medium"
          >
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`whitespace-nowrap shrink-0 py-1 transition-colors ${
                    active
                      ? 'font-semibold text-[#0F5C46] underline decoration-2 underline-offset-8 dark:text-[#65CCA9]'
                      : 'text-[#526058] hover:text-[#16201B] dark:text-[#97A8A0] dark:hover:text-[#F1F5F2]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => void handleSendTestNotification(0)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#0F5C46] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0B4A38] whitespace-nowrap shrink-0 dark:bg-[#289674] dark:text-[#08120E] dark:hover:bg-[#31AB85]"
            >
              <Bell className="h-3.5 w-3.5" />
              <span>Bildirim Dene</span>
            </button>
          </div>
        </div>

        {/* Mobile Compact Top App Bar (52px) */}
        <div className="flex h-[52px] items-center justify-between px-4 lg:hidden">
          <button
            type="button"
            onClick={() => setActiveTab('dua')}
            className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight text-[#16201B] whitespace-nowrap dark:text-[#F1F5F2]"
          >
            <img
              src="./icon-192.png"
              alt="Vakit Dua ikonu"
              className="h-7 w-7 rounded-lg object-cover shadow-xs"
            />
            <span>Vakit Dua</span>
          </button>

          <button
            type="button"
            onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
            aria-label={theme === 'dark' ? 'Gündüz moduna geç' : 'Gece moduna geç'}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#526058] transition-colors hover:bg-[#EFF2EE] dark:text-[#97A8A0] dark:hover:bg-[#1B2723]"
          >
            {theme === 'dark' ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </button>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto max-w-6xl px-4 pb-24 pt-5 sm:px-6 lg:pb-12 lg:pt-8">
        {activeTab === 'dua' && (
          <DuaView
            dua={currentDua}
            config={config}
            isFavorite={favorites.includes(currentDua.id)}
            isReadToday={readDuaIdsToday.has(currentDua.id)}
            todayReadCount={todayReadCount}
            streakDays={streakDays}
            justMarkedRead={justMarkedRead}
            nextSlot={upcomingSlots[0] ?? null}
            upcomingSlots={upcomingSlots}
            activeSnoozes={snoozed}
            onMarkRead={() => void markDuaAsRead(currentDua.id, 'manual')}
            onOpenSnooze={() => setSnoozeSheetOpen(true)}
            onNextRandomDua={handleNextRandomDua}
            onToggleFavorite={() => handleToggleFavorite(currentDua.id)}
            onSendTestNotification={() => void handleSendTestNotification(0)}
            onNavigateSchedule={() => setActiveTab('schedule')}
            onCancelSnooze={(id) => void handleCancelSnooze(id)}
          />
        )}

        {activeTab === 'schedule' && (
          <ScheduleView
            config={config}
            slots={upcomingSlots}
            diagnostics={diagnostics}
            onUpdateConfig={handleUpdateConfig}
            onRegenerateRandom={handleRegenerateRandom}
            onRequestPermission={() => void handleRequestPermission()}
            onOpenExactAlarmSettings={() => void handleOpenExactAlarmSettings()}
            onSendTestNow={() => void handleSendTestNotification(0)}
            onSendTestDelayed={() => void handleSendTestNotification(5)}
          />
        )}

        {activeTab === 'archive' && (
          <ArchiveView
            favorites={favorites}
            readDuaIdsToday={readDuaIdsToday}
            onSelectDua={(dua) => {
              setCurrentDua(dua);
              setJustMarkedRead(false);
              setActiveTab('dua');
            }}
            onToggleFavorite={handleToggleFavorite}
          />
        )}

        {activeTab === 'history' && (
          <HistorySettingsView
            history={history}
            snoozed={snoozed}
            todayReadCount={todayReadCount}
            streakDays={streakDays}
            config={config}
            theme={theme}
            diagnostics={diagnostics}
            onToggleTheme={() =>
              setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
            }
            onUpdateConfig={handleUpdateConfig}
            onSelectDua={(dua) => {
              setCurrentDua(dua);
              setJustMarkedRead(false);
              setActiveTab('dua');
            }}
            onCancelSnooze={(id) => void handleCancelSnooze(id)}
            onClearHistory={() => {
              setHistory([]);
              showToast('Okuma geçmişi temizlendi.');
            }}
          />
        )}
      </main>

      {/* Mobile Fixed Bottom Navigation Bar (64px) */}
      <nav
        aria-label="Mobil alt gezinme"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#E4E7E3] bg-white/95 backdrop-blur-md pb-safe dark:border-[#1E2B26] dark:bg-[#111916]/95 lg:hidden"
      >
        <div className="mx-auto grid h-16 max-w-lg grid-cols-4 items-center px-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl transition-colors ${
                  active
                    ? 'text-[#0F5C46] dark:text-[#65CCA9]'
                    : 'text-[#627068] hover:text-[#16201B] dark:text-[#889991] dark:hover:text-[#F1F5F2]'
                }`}
              >
                <Icon className="h-[22px] w-[22px]" strokeWidth={active ? 2.2 : 1.75} />
                <span className="text-[11px] font-medium tracking-tight">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Snooze Bottom Sheet */}
      <SnoozeSheet
        open={snoozeSheetOpen}
        dua={currentDua}
        defaultMinutes={config.defaultSnoozeMinutes}
        onConfirm={(minutes) => void snoozeDua(currentDua.id, minutes)}
        onClose={() => setSnoozeSheetOpen(false)}
      />

      {/* Quiet Confirmation Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed bottom-20 left-4 right-4 z-50 mx-auto max-w-md lg:bottom-6"
        >
          <div className="rounded-2xl bg-[#16201B] px-4 py-3 text-center text-xs font-medium text-white shadow-lg dark:bg-[#F1F5F2] dark:text-[#0D1311]">
            {toastMessage}
          </div>
        </div>
      )}
    </div>
  );
}
