import { FormEvent, useState } from 'react';
import { Bell, Plus, RefreshCw, ShieldCheck, Trash2 } from 'lucide-react';
import { getDuaById } from '../data/duas';
import {
  formatRelativeCountdown,
  formatTurkishDayLabel,
  formatTurkishTime,
} from '../services/scheduler';
import {
  NotificationDiagnostics,
  ScheduleConfig,
  ScheduledNotificationSlot,
} from '../types';

interface ScheduleViewProps {
  config: ScheduleConfig;
  slots: ScheduledNotificationSlot[];
  diagnostics: NotificationDiagnostics;
  onUpdateConfig: (updater: (prev: ScheduleConfig) => ScheduleConfig) => void;
  onRegenerateRandom: () => void;
  onRequestPermission: () => void;
  onOpenExactAlarmSettings: () => void;
  onSendTestNow: () => void;
  onSendTestDelayed: () => void;
}

const RANDOM_PRESETS = [
  { label: '08:00 – 12:00', start: '08:00', end: '12:00' },
  { label: '08:00 – 20:00', start: '08:00', end: '20:00' },
  { label: '13:00 – 18:00', start: '13:00', end: '18:00' },
];

export function ScheduleView({
  config,
  slots,
  diagnostics,
  onUpdateConfig,
  onRegenerateRandom,
  onRequestPermission,
  onOpenExactAlarmSettings,
  onSendTestNow,
  onSendTestDelayed,
}: ScheduleViewProps) {
  const [newTime, setNewTime] = useState('14:30');
  const [newLabel, setNewLabel] = useState('');
  const [delayedMessage, setDelayedMessage] = useState(false);

  const handleAddFixedTime = (e: FormEvent) => {
    e.preventDefault();
    if (!newTime) return;

    onUpdateConfig((prev) => ({
      ...prev,
      fixedEnabled: true,
      fixedTimes: [
        ...prev.fixedTimes,
        {
          id: `fixed-${Date.now()}`,
          time: newTime,
          enabled: true,
          label: newLabel.trim() || 'Belirlediğim vakit',
        },
      ].sort((a, b) => a.time.localeCompare(b.time)),
    }));
    setNewLabel('');
  };

  const handleToggleFixedSlot = (id: string) => {
    onUpdateConfig((prev) => ({
      ...prev,
      fixedTimes: prev.fixedTimes.map((item) =>
        item.id === id ? { ...item, enabled: !item.enabled } : item
      ),
    }));
  };

  const handleRemoveFixedSlot = (id: string) => {
    onUpdateConfig((prev) => ({
      ...prev,
      fixedTimes: prev.fixedTimes.filter((item) => item.id !== id),
    }));
  };

  const handleDelayedTest = () => {
    onSendTestDelayed();
    setDelayedMessage(true);
    window.setTimeout(() => setDelayedMessage(false), 5500);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      {/* Left: Configuration Controls */}
      <div className="space-y-5 lg:col-span-7">
        {/* Notification Permission & Master Switch */}
        <section className="rounded-3xl border border-[#E4E7E3] bg-white p-5 sm:p-6 dark:border-[#22302B] dark:bg-[#141D1A]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl font-semibold text-[#16201B] dark:text-[#F1F5F2]">
                Bildirim Zamanlaması
              </h1>
              <p className="mt-1 text-sm text-[#526058] dark:text-[#97A8A0]">
                Rastgele saat aralığı veya kendi seçtiğiniz sabit saatlerde dua bildirimi alın.
              </p>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={config.notificationsEnabled}
              aria-label="Bildirimleri aç veya kapat"
              onClick={() =>
                onUpdateConfig((prev) => ({
                  ...prev,
                  notificationsEnabled: !prev.notificationsEnabled,
                }))
              }
              className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C46] ${
                config.notificationsEnabled
                  ? 'bg-[#0F5C46] dark:bg-[#289674]'
                  : 'bg-[#CFD6CE] dark:bg-[#2C3C36]'
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-xs transition-transform ${
                  config.notificationsEnabled ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* Permission Action Bar */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EEF1ED] pt-4 dark:border-[#1E2B26]">
            <div className="text-xs text-[#526058] dark:text-[#97A8A0]">
              <span className="font-semibold text-[#16201B] dark:text-[#F1F5F2]">
                Bildirim izni:
              </span>{' '}
              {diagnostics.permission === 'granted'
                ? 'Verildi'
                : diagnostics.permission === 'denied'
                  ? 'Engellendi (Telefon ayarlarından açın)'
                  : diagnostics.permission === 'unsupported'
                    ? 'Tarayıcı içi önizleme aktif'
                    : 'Henüz istenmedi'}
              {diagnostics.isNative && (
                <>
                  <span aria-hidden="true"> · </span>
                  <span>
                    Arka plan tam alarm:{' '}
                    {diagnostics.exactAlarmStatus === 'granted'
                      ? 'Aktif'
                      : 'İzin önerilir'}
                  </span>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {diagnostics.permission !== 'granted' &&
                diagnostics.permission !== 'unsupported' && (
                  <button
                    type="button"
                    onClick={onRequestPermission}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0F5C46] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#0B4A38] dark:bg-[#289674] dark:text-[#08120E]"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span className="whitespace-nowrap">İzin Ver</span>
                  </button>
                )}
              {diagnostics.isNative && diagnostics.exactAlarmStatus !== 'granted' && (
                <button
                  type="button"
                  onClick={onOpenExactAlarmSettings}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#DCE1DB] bg-[#F7F8F6] px-3.5 text-xs font-semibold text-[#16201B] dark:border-[#283832] dark:bg-[#1A2622] dark:text-[#F1F5F2]"
                >
                  <span className="whitespace-nowrap">Tam Alarm İzni</span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Random Time Window Card (Default 08:00 - 12:00) */}
        <section className="rounded-3xl border border-[#E4E7E3] bg-white p-5 sm:p-6 dark:border-[#22302B] dark:bg-[#141D1A]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-[#16201B] dark:text-[#F1F5F2]">
                Rastgele Saat Aralığı
              </h2>
              <p className="mt-0.5 text-xs text-[#526058] dark:text-[#97A8A0]">
                Belirlediğiniz zaman dilimi içinde her gün farklı dakikalarda dua gönderir.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={config.randomEnabled}
              aria-label="Rastgele saat aralığını aç veya kapat"
              onClick={() =>
                onUpdateConfig((prev) => ({
                  ...prev,
                  randomEnabled: !prev.randomEnabled,
                }))
              }
              className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
                config.randomEnabled
                  ? 'bg-[#0F5C46] dark:bg-[#289674]'
                  : 'bg-[#CFD6CE] dark:bg-[#2C3C36]'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition-transform ${
                  config.randomEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div
            className={`mt-5 space-y-5 ${
              config.randomEnabled ? '' : 'pointer-events-none opacity-45'
            }`}
          >
            {/* Quick Window Presets */}
            <div className="flex flex-wrap items-center gap-2">
              {RANDOM_PRESETS.map((preset) => {
                const active =
                  config.randomStart === preset.start &&
                  config.randomEnd === preset.end;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() =>
                      onUpdateConfig((prev) => ({
                        ...prev,
                        randomStart: preset.start,
                        randomEnd: preset.end,
                      }))
                    }
                    className={`min-h-[40px] rounded-xl px-3.5 text-xs font-semibold tabular-nums transition-colors ${
                      active
                        ? 'bg-[#0F5C46] text-white dark:bg-[#289674] dark:text-[#08120E]'
                        : 'bg-[#F2F4F1] text-[#36443D] hover:bg-[#E7ECE6] dark:bg-[#1B2723] dark:text-[#C5D3CC] dark:hover:bg-[#23332E]'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            {/* Start / End Time Inputs */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="random-start"
                  className="block text-xs font-medium text-[#526058] dark:text-[#97A8A0]"
                >
                  Başlangıç saati
                </label>
                <input
                  id="random-start"
                  type="time"
                  value={config.randomStart}
                  onChange={(e) =>
                    onUpdateConfig((prev) => ({
                      ...prev,
                      randomStart: e.target.value,
                    }))
                  }
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#DCE1DB] bg-[#F7F8F6] px-3.5 text-sm font-semibold tabular-nums text-[#16201B] focus:border-[#0F5C46] focus:outline-none dark:border-[#283832] dark:bg-[#0F1714] dark:text-[#F1F5F2] dark:focus:border-[#289674]"
                />
              </div>

              <div>
                <label
                  htmlFor="random-end"
                  className="block text-xs font-medium text-[#526058] dark:text-[#97A8A0]"
                >
                  Bitiş saati
                </label>
                <input
                  id="random-end"
                  type="time"
                  value={config.randomEnd}
                  onChange={(e) =>
                    onUpdateConfig((prev) => ({
                      ...prev,
                      randomEnd: e.target.value,
                    }))
                  }
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#DCE1DB] bg-[#F7F8F6] px-3.5 text-sm font-semibold tabular-nums text-[#16201B] focus:border-[#0F5C46] focus:outline-none dark:border-[#283832] dark:bg-[#0F1714] dark:text-[#F1F5F2] dark:focus:border-[#289674]"
                />
              </div>
            </div>

            {/* Daily Random Count */}
            <div>
              <p className="text-xs font-medium text-[#526058] dark:text-[#97A8A0]">
                Bu aralıkta günlük bildirim sayısı
              </p>
              <div className="mt-2 grid grid-cols-5 gap-2 rounded-2xl bg-[#F2F4F1] p-1 dark:bg-[#0F1714]">
                {[1, 2, 3, 4, 5].map((count) => {
                  const selected = config.randomDailyCount === count;
                  return (
                    <button
                      key={count}
                      type="button"
                      onClick={() =>
                        onUpdateConfig((prev) => ({
                          ...prev,
                          randomDailyCount: count,
                        }))
                      }
                      className={`min-h-[44px] rounded-xl text-sm font-semibold tabular-nums transition-colors ${
                        selected
                          ? 'bg-white text-[#0F5C46] shadow-xs dark:bg-[#1E2C27] dark:text-[#65CCA9]'
                          : 'text-[#526058] hover:text-[#16201B] dark:text-[#97A8A0] dark:hover:text-[#F1F5F2]'
                      }`}
                    >
                      {count}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Custom Fixed Times Card */}
        <section className="rounded-3xl border border-[#E4E7E3] bg-white p-5 sm:p-6 dark:border-[#22302B] dark:bg-[#141D1A]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-semibold text-[#16201B] dark:text-[#F1F5F2]">
                Belirlediğim Saatler
              </h2>
              <p className="mt-0.5 text-xs text-[#526058] dark:text-[#97A8A0]">
                Her gün tam istediğiniz saatlerde ek dua hatırlatması alın.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={config.fixedEnabled}
              aria-label="Sabit saatleri aç veya kapat"
              onClick={() =>
                onUpdateConfig((prev) => ({
                  ...prev,
                  fixedEnabled: !prev.fixedEnabled,
                }))
              }
              className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
                config.fixedEnabled
                  ? 'bg-[#0F5C46] dark:bg-[#289674]'
                  : 'bg-[#CFD6CE] dark:bg-[#2C3C36]'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition-transform ${
                  config.fixedEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <form
            onSubmit={handleAddFixedTime}
            className="mt-4 flex flex-col gap-2.5 sm:flex-row"
          >
            <input
              type="time"
              aria-label="Yeni sabit bildirim saati"
              value={newTime}
              onChange={(e) => setNewTime(e.target.value)}
              className="min-h-[46px] rounded-xl border border-[#DCE1DB] bg-[#F7F8F6] px-3.5 text-sm font-semibold tabular-nums text-[#16201B] focus:border-[#0F5C46] focus:outline-none dark:border-[#283832] dark:bg-[#0F1714] dark:text-[#F1F5F2] sm:w-32"
            />
            <input
              type="text"
              aria-label="Vakit açıklaması"
              placeholder="Etiket (örn. İşe başlarken)"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              className="min-h-[46px] flex-1 rounded-xl border border-[#DCE1DB] bg-[#F7F8F6] px-3.5 text-sm text-[#16201B] placeholder:text-[#8A968E] focus:border-[#0F5C46] focus:outline-none dark:border-[#283832] dark:bg-[#0F1714] dark:text-[#F1F5F2] dark:placeholder:text-[#667770]"
            />
            <button
              type="submit"
              className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl bg-[#0F5C46] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0B4A38] dark:bg-[#289674] dark:text-[#08120E]"
            >
              <Plus className="h-4 w-4" />
              <span className="whitespace-nowrap">Saat Ekle</span>
            </button>
          </form>

          {config.fixedTimes.length === 0 ? (
            <p className="mt-4 text-xs text-[#526058] dark:text-[#97A8A0]">
              Henüz özel bir saat eklenmedi.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-[#EEF1ED] dark:divide-[#1E2B26]">
              {config.fixedTimes.map((slot) => (
                <li
                  key={slot.id}
                  className="flex min-h-[56px] items-center justify-between gap-3 py-2"
                >
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={slot.enabled && config.fixedEnabled}
                      aria-label={`${slot.time} saatini aç veya kapat`}
                      onClick={() => handleToggleFixedSlot(slot.id)}
                      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                        slot.enabled && config.fixedEnabled
                          ? 'bg-[#0F5C46] dark:bg-[#289674]'
                          : 'bg-[#CFD6CE] dark:bg-[#2C3C36]'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          slot.enabled && config.fixedEnabled
                            ? 'translate-x-6'
                            : 'translate-x-1'
                        }`}
                      />
                    </button>
                    <div>
                      <p className="text-sm font-semibold tabular-nums text-[#16201B] dark:text-[#F1F5F2]">
                        {slot.time}
                      </p>
                      <p className="text-xs text-[#526058] dark:text-[#97A8A0]">
                        {slot.label}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemoveFixedSlot(slot.id)}
                    aria-label={`${slot.time} saatini sil`}
                    className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#526058] transition-colors hover:bg-red-50 hover:text-red-700 dark:text-[#97A8A0] dark:hover:bg-red-950/40 dark:hover:text-red-300"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Right: Upcoming Schedule & Live Test Controls */}
      <aside className="space-y-5 lg:col-span-5">
        <section className="rounded-3xl border border-[#E4E7E3] bg-white p-5 sm:p-6 dark:border-[#22302B] dark:bg-[#141D1A]">
          <h2 className="text-base font-semibold text-[#16201B] dark:text-[#F1F5F2]">
            Bildirim Testi
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[#526058] dark:text-[#97A8A0]">
            Telefon ekranını kilitleyip arka plan bildirimini denemek için 5 saniye gecikmeli testi kullanabilirsiniz.
          </p>

          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={onSendTestNow}
              className="flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F5C46] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#0B4A38] dark:bg-[#289674] dark:text-[#08120E]"
            >
              <Bell className="h-4 w-4" />
              <span className="whitespace-nowrap">Şimdi Gönder</span>
            </button>
            <button
              type="button"
              onClick={handleDelayedTest}
              className="flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#DCE1DB] bg-[#F7F8F6] px-4 text-xs font-semibold text-[#16201B] transition-colors hover:bg-[#EFF2EE] dark:border-[#283832] dark:bg-[#1B2723] dark:text-[#F1F5F2] dark:hover:bg-[#23332E]"
            >
              <span className="whitespace-nowrap">5 sn Sonra Gönder</span>
            </button>
          </div>

          {delayedMessage && (
            <p className="mt-3 text-xs font-medium text-[#0F5C46] dark:text-[#65CCA9]">
              5 saniye içinde örnek dua bildirimi gönderilecek.
            </p>
          )}
        </section>

        <section className="rounded-3xl border border-[#E4E7E3] bg-white p-5 sm:p-6 dark:border-[#22302B] dark:bg-[#141D1A]">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-[#16201B] dark:text-[#F1F5F2]">
                Yaklaşan 7 Günlük Plan
              </h2>
              <p className="mt-0.5 text-xs tabular-nums text-[#526058] dark:text-[#97A8A0]">
                {slots.length} zamanlanmış bildirim
              </p>
            </div>
            <button
              type="button"
              onClick={onRegenerateRandom}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 text-xs font-semibold text-[#0F5C46] transition-colors hover:bg-[#0F5C46]/10 dark:text-[#65CCA9] dark:hover:bg-[#289674]/15"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span className="whitespace-nowrap">Yenile</span>
            </button>
          </div>

          {slots.length === 0 ? (
            <p className="mt-4 text-sm text-[#526058] dark:text-[#97A8A0]">
              Etkin bildirim bulunmuyor. En az bir rastgele aralık veya sabit saat etkinleştirin.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-[#EEF1ED] dark:divide-[#1E2B26]">
              {slots.slice(0, 10).map((slot) => {
                const dua = getDuaById(slot.duaId);
                return (
                  <li
                    key={slot.id}
                    className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-0"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold tabular-nums text-[#16201B] dark:text-[#F1F5F2]">
                          {formatTurkishTime(slot.scheduledAt)}
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-xs text-[#9AA59E]"
                        >
                          ·
                        </span>
                        <span className="text-xs text-[#526058] dark:text-[#97A8A0]">
                          {formatTurkishDayLabel(slot.scheduledAt)}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-[#526058] dark:text-[#97A8A0]">
                        {dua ? `${dua.surah}, ${dua.ayah}` : 'Kur’an Duası'} ·{' '}
                        {slot.source === 'random' ? 'Rastgele' : slot.label}
                      </p>
                    </div>
                    <span className="shrink-0 text-xs tabular-nums text-[#6B7A72] dark:text-[#869990]">
                      {formatRelativeCountdown(slot.scheduledAt)}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </aside>
    </div>
  );
}
