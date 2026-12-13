import { Clock, Download, Moon, Smartphone, Sun, Trash2 } from 'lucide-react';
import { getDuaById } from '../data/duas';
import {
  formatTurkishDayLabel,
  formatTurkishTime,
} from '../services/scheduler';
import {
  NotificationDiagnostics,
  QuranDua,
  ReadLogEntry,
  ScheduleConfig,
  SnoozedDua,
} from '../types';

const APP_EMBLEM_SRC = '/icon-192.png';

interface HistorySettingsViewProps {
  history: ReadLogEntry[];
  snoozed: SnoozedDua[];
  todayReadCount: number;
  streakDays: number;
  config: ScheduleConfig;
  theme: 'light' | 'dark';
  diagnostics: NotificationDiagnostics;
  onToggleTheme: () => void;
  onUpdateConfig: (updater: (prev: ScheduleConfig) => ScheduleConfig) => void;
  onSelectDua: (dua: QuranDua) => void;
  onCancelSnooze: (snoozeId: number) => void;
  onClearHistory: () => void;
}

export function HistorySettingsView({
  history,
  snoozed,
  todayReadCount,
  streakDays,
  config,
  theme,
  diagnostics,
  onToggleTheme,
  onUpdateConfig,
  onSelectDua,
  onCancelSnooze,
  onClearHistory,
}: HistorySettingsViewProps) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      {/* Left: Stats, Active Snoozes & Reading History */}
      <div className="space-y-5 lg:col-span-7">
        {/* Reading Summary */}
        <section className="rounded-3xl border border-[#E4E7E3] bg-white p-5 sm:p-6 dark:border-[#22302B] dark:bg-[#141D1A]">
          <h1 className="font-display text-2xl font-semibold text-[#16201B] dark:text-[#F1F5F2]">
            Geçmiş ve Ayarlar
          </h1>
          <div className="mt-5 grid grid-cols-3 divide-x divide-[#EEF1ED] dark:divide-[#1E2B26]">
            <div className="pr-3">
              <p className="text-xs text-[#526058] dark:text-[#97A8A0]">Bugün</p>
              <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-[#16201B] sm:text-3xl dark:text-[#F1F5F2]">
                {todayReadCount}
              </p>
            </div>
            <div className="px-3">
              <p className="text-xs text-[#526058] dark:text-[#97A8A0]">Seri</p>
              <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-[#16201B] sm:text-3xl dark:text-[#F1F5F2]">
                {streakDays}
                <span className="ml-1 text-xs font-normal text-[#526058] dark:text-[#97A8A0]">
                  gün
                </span>
              </p>
            </div>
            <div className="pl-3">
              <p className="text-xs text-[#526058] dark:text-[#97A8A0]">Toplam</p>
              <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-[#16201B] sm:text-3xl dark:text-[#F1F5F2]">
                {history.length}
              </p>
            </div>
          </div>
        </section>

        {/* Active Snoozed Duas */}
        {snoozed.length > 0 && (
          <section className="rounded-3xl border border-[#E4E7E3] bg-white p-5 sm:p-6 dark:border-[#22302B] dark:bg-[#141D1A]">
            <h2 className="text-base font-semibold text-[#16201B] dark:text-[#F1F5F2]">
              Ertelenen Dualar
            </h2>
            <ul className="mt-3 divide-y divide-[#EEF1ED] dark:divide-[#1E2B26]">
              {snoozed.map((item) => {
                const dua = getDuaById(item.duaId);
                if (!dua) return null;
                return (
                  <li
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-1 last:pb-0"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#16201B] dark:text-[#F1F5F2]">
                        {dua.surah}, {dua.ayah}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1.5 text-xs tabular-nums text-[#526058] dark:text-[#97A8A0]">
                        <Clock className="h-3.5 w-3.5" />
                        <span>
                          Saat {formatTurkishTime(item.remindAt)} için ertelendi
                        </span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectDua(dua)}
                        className="min-h-[40px] rounded-xl bg-[#0F5C46] px-3.5 text-xs font-semibold text-white dark:bg-[#289674] dark:text-[#08120E]"
                      >
                        Şimdi Oku
                      </button>
                      <button
                        type="button"
                        onClick={() => onCancelSnooze(item.id)}
                        aria-label="Ertelemeyi iptal et"
                        className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl text-[#526058] hover:bg-red-50 hover:text-red-700 dark:text-[#97A8A0] dark:hover:bg-red-950/40 dark:hover:text-red-300"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {/* Chronological Read History */}
        <section className="rounded-3xl border border-[#E4E7E3] bg-white p-5 sm:p-6 dark:border-[#22302B] dark:bg-[#141D1A]">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-[#16201B] dark:text-[#F1F5F2]">
              Okunan Dualar
            </h2>
            {history.length > 0 && (
              <button
                type="button"
                onClick={onClearHistory}
                className="min-h-[40px] text-xs font-medium text-[#526058] hover:text-red-700 dark:text-[#97A8A0] dark:hover:text-red-300"
              >
                Geçmişi temizle
              </button>
            )}
          </div>

          {history.length === 0 ? (
            <p className="mt-3 text-sm text-[#526058] dark:text-[#97A8A0]">
              Henüz okundu olarak işaretlenen dua yok. Ana ekrandaki “Okudum” düğmesine bastığınızda burada kaydedilir.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-[#EEF1ED] dark:divide-[#1E2B26]">
              {history.slice(0, 20).map((entry) => {
                const dua = getDuaById(entry.duaId);
                if (!dua) return null;
                return (
                  <li key={entry.id}>
                    <button
                      type="button"
                      onClick={() => onSelectDua(dua)}
                      className="flex min-h-[60px] w-full items-center justify-between gap-3 py-3 text-left transition-colors hover:opacity-80"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#16201B] dark:text-[#F1F5F2]">
                          {dua.surah}, {dua.ayah}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-[#526058] dark:text-[#97A8A0]">
                          {dua.translation}
                        </p>
                      </div>
                      <div className="shrink-0 text-right text-xs tabular-nums text-[#6B7A72] dark:text-[#869990]">
                        <p className="font-medium text-[#16201B] dark:text-[#F1F5F2]">
                          {formatTurkishTime(entry.readAt)}
                        </p>
                        <p>{formatTurkishDayLabel(entry.readAt)}</p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>

      {/* Right: Display Preferences & Android APK Guide */}
      <aside className="space-y-5 lg:col-span-5">
        {/* Reading & Theme Preferences */}
        <section className="rounded-3xl border border-[#E4E7E3] bg-white p-5 sm:p-6 dark:border-[#22302B] dark:bg-[#141D1A]">
          <h2 className="text-base font-semibold text-[#16201B] dark:text-[#F1F5F2]">
            Okuma ve Görünüm
          </h2>

          <div className="mt-4 divide-y divide-[#EEF1ED] dark:divide-[#1E2B26]">
            {/* Dark Mode Toggle */}
            <div className="flex min-h-[56px] items-center justify-between gap-3 py-2">
              <div>
                <p className="text-sm font-medium text-[#16201B] dark:text-[#F1F5F2]">
                  Gece Modu
                </p>
                <p className="text-xs text-[#526058] dark:text-[#97A8A0]">
                  Akşam okumaları için koyu tema
                </p>
              </div>
              <button
                type="button"
                onClick={onToggleTheme}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#DCE1DB] bg-[#F7F8F6] px-3.5 text-xs font-semibold text-[#16201B] dark:border-[#283832] dark:bg-[#1B2723] dark:text-[#F1F5F2]"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-4 w-4" />
                    <span>Gündüz</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4" />
                    <span>Gece</span>
                  </>
                )}
              </button>
            </div>

            {/* Arabic visibility */}
            <div className="flex min-h-[56px] items-center justify-between gap-3 py-2">
              <div>
                <p className="text-sm font-medium text-[#16201B] dark:text-[#F1F5F2]">
                  Arapça Ayet Metni
                </p>
                <p className="text-xs text-[#526058] dark:text-[#97A8A0]">
                  Dua kartında Arapça aslını göster
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={config.showArabic}
                onClick={() =>
                  onUpdateConfig((prev) => ({
                    ...prev,
                    showArabic: !prev.showArabic,
                  }))
                }
                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
                  config.showArabic
                    ? 'bg-[#0F5C46] dark:bg-[#289674]'
                    : 'bg-[#CFD6CE] dark:bg-[#2C3C36]'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                    config.showArabic ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Transliteration visibility */}
            <div className="flex min-h-[56px] items-center justify-between gap-3 py-2">
              <div>
                <p className="text-sm font-medium text-[#16201B] dark:text-[#F1F5F2]">
                  Türkçe Okunuş
                </p>
                <p className="text-xs text-[#526058] dark:text-[#97A8A0]">
                  Latin harfleriyle telaffuz rehberi
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={config.showTransliteration}
                onClick={() =>
                  onUpdateConfig((prev) => ({
                    ...prev,
                    showTransliteration: !prev.showTransliteration,
                  }))
                }
                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
                  config.showTransliteration
                    ? 'bg-[#0F5C46] dark:bg-[#289674]'
                    : 'bg-[#CFD6CE] dark:bg-[#2C3C36]'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                    config.showTransliteration ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Arabic Font Size */}
            <div className="flex min-h-[56px] items-center justify-between gap-3 py-2">
              <p className="text-sm font-medium text-[#16201B] dark:text-[#F1F5F2]">
                Arapça Yazı Boyutu
              </p>
              <div className="flex gap-1 rounded-xl bg-[#F2F4F1] p-1 dark:bg-[#0F1714]">
                {(['normal', 'large'] as const).map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() =>
                      onUpdateConfig((prev) => ({
                        ...prev,
                        arabicFontSize: size,
                      }))
                    }
                    className={`min-h-[36px] rounded-lg px-3 text-xs font-semibold transition-colors ${
                      config.arabicFontSize === size
                        ? 'bg-white text-[#0F5C46] shadow-xs dark:bg-[#1E2C27] dark:text-[#65CCA9]'
                        : 'text-[#526058] dark:text-[#97A8A0]'
                    }`}
                  >
                    {size === 'normal' ? 'Normal' : 'Büyük'}
                  </button>
                ))}
              </div>
            </div>

            {/* Default Snooze Duration */}
            <div className="flex min-h-[56px] items-center justify-between gap-3 py-2">
              <p className="text-sm font-medium text-[#16201B] dark:text-[#F1F5F2]">
                Varsayılan Erteleme
              </p>
              <div className="flex gap-1 rounded-xl bg-[#F2F4F1] p-1 dark:bg-[#0F1714]">
                {[15, 30, 60].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() =>
                      onUpdateConfig((prev) => ({
                        ...prev,
                        defaultSnoozeMinutes: mins,
                      }))
                    }
                    className={`min-h-[36px] rounded-lg px-2.5 text-xs font-semibold tabular-nums transition-colors ${
                      config.defaultSnoozeMinutes === mins
                        ? 'bg-white text-[#0F5C46] shadow-xs dark:bg-[#1E2C27] dark:text-[#65CCA9]'
                        : 'text-[#526058] dark:text-[#97A8A0]'
                    }`}
                  >
                    {mins} dk
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Android APK & Capacitor Local Notifications Summary */}
        <section className="rounded-3xl border border-[#E4E7E3] bg-white p-5 sm:p-6 dark:border-[#22302B] dark:bg-[#141D1A]">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 shrink-0 overflow-hidden rounded-2xl bg-[#0F5C46]">
              <img
                src={APP_EMBLEM_SRC}
                alt="Vakit Dua Android uygulama ikonu"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
            <div>
              <h2 className="text-base font-semibold text-[#16201B] dark:text-[#F1F5F2]">
                Android APK & Arka Plan Bildirimi
              </h2>
              <p className="text-xs text-[#526058] dark:text-[#97A8A0]">
                {diagnostics.isNative
                  ? 'Android uygulaması aktif · Yerel tam alarm devrede'
                  : 'Capacitor Android & GitHub Actions derlemeye hazır'}
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-[#F4F6F2] p-3.5 dark:bg-[#1A2622]">
            <div className="flex items-center gap-3">
              <img
                src="/icon-192.png"
                alt="Kare uygulama ikonu"
                className="h-12 w-12 rounded-2xl object-cover shadow-xs"
              />
              <img
                src="/icon-192.png"
                alt="Yuvarlak uygulama ikonu"
                className="h-12 w-12 rounded-full object-cover shadow-xs"
              />
            </div>
            <a
              href="/icon-512.png"
              download="vakit-dua-icon-512.png"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0F5C46] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#0B4A38] whitespace-nowrap dark:bg-[#289674] dark:text-[#08120E]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>İkonu İndir</span>
            </a>
          </div>

          <ol className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#526058] dark:text-[#97A8A0]">
            <li>
              <strong className="font-semibold text-[#16201B] dark:text-[#F1F5F2]">
                1. Arka Plan Güvencesi:
              </strong>{' '}
              Capacitor Local Notifications eklentisi, yüksek öncelikli kanal ve{' '}
              <span className="font-medium text-[#16201B] dark:text-[#F1F5F2]">
                allowWhileIdle
              </span>{' '}
              tam alarm izniyle telefon kilitliyken bile bildirim gönderir.
            </li>
            <li>
              <strong className="font-semibold text-[#16201B] dark:text-[#F1F5F2]">
                2. Bildirim Üzerinden İşlem:
              </strong>{' '}
              Android bildirim çubuğunda doğrudan “Okudum” ve “30 dk Ertele” düğmeleri bulunur.
            </li>
            <li>
              <strong className="font-semibold text-[#16201B] dark:text-[#F1F5F2]">
                3. Otomatik APK Derleme:
              </strong>{' '}
              Projeyi GitHub deponuza gönderdiğinizde Actions sekmesinden{' '}
              <span className="font-medium text-[#16201B] dark:text-[#F1F5F2]">
                VakitDua-debug.apk
              </span>{' '}
              dosyasını indirip telefonunuza kurabilirsiniz.
            </li>
          </ol>

          <div className="mt-4 flex items-center gap-2 border-t border-[#EEF1ED] pt-3 text-xs text-[#526058] dark:border-[#1E2B26] dark:text-[#97A8A0]">
            <Smartphone className="h-4 w-4 shrink-0 text-[#0F5C46] dark:text-[#65CCA9]" />
            <span>
              Ortam: {diagnostics.isNative ? 'Android (Capacitor)' : 'Web Önizleme'} · Planlı bildirim: <span className="tabular-nums">{diagnostics.pendingNativeCount}</span>
            </span>
          </div>
        </section>
      </aside>
    </div>
  );
}
