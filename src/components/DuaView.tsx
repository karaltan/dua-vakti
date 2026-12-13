import { useState } from 'react';
import {
  Bell,
  Bookmark,
  Check,
  Clock,
  Copy,
  RefreshCw,
  Share2,
} from 'lucide-react';
import {
  formatRelativeCountdown,
  formatTurkishDayLabel,
  formatTurkishTime,
} from '../services/scheduler';
import {
  QuranDua,
  ScheduleConfig,
  ScheduledNotificationSlot,
  SnoozedDua,
} from '../types';

const HERO_LIGHT_SRC = './src/assets/images/dua_morning_light_1797195641512.jpg';

interface DuaViewProps {
  dua: QuranDua;
  config: ScheduleConfig;
  isFavorite: boolean;
  isReadToday: boolean;
  todayReadCount: number;
  streakDays: number;
  justMarkedRead: boolean;
  nextSlot: ScheduledNotificationSlot | null;
  upcomingSlots: ScheduledNotificationSlot[];
  activeSnoozes: SnoozedDua[];
  onMarkRead: () => void;
  onOpenSnooze: () => void;
  onNextRandomDua: () => void;
  onToggleFavorite: () => void;
  onSendTestNotification: () => void;
  onNavigateSchedule: () => void;
  onCancelSnooze: (snoozeId: number) => void;
}

function getTurkishGreeting(): string {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'Hayırlı Sabahlar';
  if (hour >= 12 && hour < 18) return 'Hayırlı Günler';
  if (hour >= 18 && hour < 22) return 'Hayırlı Akşamlar';
  return 'Hayırlı Geceler';
}

function getFormattedTodayTurkish(): string {
  return new Date().toLocaleDateString('tr-TR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}

export function DuaView({
  dua,
  config,
  isFavorite,
  isReadToday,
  todayReadCount,
  streakDays,
  justMarkedRead,
  nextSlot,
  upcomingSlots,
  activeSnoozes,
  onMarkRead,
  onOpenSnooze,
  onNextRandomDua,
  onToggleFavorite,
  onSendTestNotification,
  onNavigateSchedule,
  onCancelSnooze,
}: DuaViewProps) {
  const [copied, setCopied] = useState(false);

  const activeSnoozeForCurrent = activeSnoozes.find((s) => s.duaId === dua.id);

  const handleCopyOrShare = async () => {
    const text = `${dua.surah}, ${dua.ayah}\n\n${dua.arabic}\n\nOkunuşu: ${dua.transliteration}\n\nMeali: "${dua.translation}"\n\n— Vakit Dua`;

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${dua.surah}, ${dua.ayah}`,
          text,
        });
        return;
      } catch {
        // User cancelled or share unsupported, fall through to clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      {/* Main Focal Column */}
      <div className="space-y-5 lg:col-span-8">
        {/* Serene Morning Architectural Banner */}
        <section className="relative overflow-hidden rounded-3xl bg-[#162922]">
          <img
            src={HERO_LIGHT_SRC}
            alt="Taş pencereden süzülen sabah ışığı"
            referrerPolicy="no-referrer"
            className="h-36 w-full object-cover object-center sm:h-44"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0D1A15]/90 via-[#0D1A15]/45 to-[#0D1A15]/20"
            aria-hidden="true"
          />
          <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6">
            <p className="text-xs font-medium text-[#D6E3DC]">
              {getFormattedTodayTurkish()}
            </p>
            <div className="mt-1 flex flex-wrap items-end justify-between gap-3">
              <h1 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl [text-wrap:balance]">
                {getTurkishGreeting()}
              </h1>
              {nextSlot ? (
                <button
                  type="button"
                  onClick={onNavigateSchedule}
                  className="text-left text-xs text-[#E4EDE8] underline-offset-4 hover:underline"
                >
                  Sonraki bildirim{' '}
                  <span className="font-semibold tabular-nums text-white">
                    {formatTurkishTime(nextSlot.scheduledAt)}
                  </span>{' '}
                  · {formatRelativeCountdown(nextSlot.scheduledAt)}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onNavigateSchedule}
                  className="text-xs font-medium text-[#D6E3DC] underline underline-offset-4 hover:text-white"
                >
                  Bildirim saatlerini ayarla
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Primary Quranic Dua Card */}
        <article className="rounded-3xl border border-[#E4E7E3] bg-white p-5 sm:p-8 dark:border-[#22302B] dark:bg-[#141D1A]">
          {/* Quiet unboxed metadata header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EEF1ED] pb-4 dark:border-[#1E2B26]">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#526058] dark:text-[#97A8A0]">
              <span className="font-semibold text-[#0F5C46] dark:text-[#65CCA9]">
                {dua.surah}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{dua.ayah}</span>
              <span aria-hidden="true">·</span>
              <span>{dua.theme}</span>
              {isReadToday && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#0F5C46] dark:text-[#65CCA9]">
                    Bugün okundu
                  </span>
                </>
              )}
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={onToggleFavorite}
                aria-label={isFavorite ? 'Favorilerden çıkar' : 'Favorilere ekle'}
                aria-pressed={isFavorite}
                className={`flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl transition-colors ${
                  isFavorite
                    ? 'text-[#9A742A] hover:bg-[#9A742A]/10 dark:text-[#D4AF63]'
                    : 'text-[#526058] hover:bg-[#EFF2EE] dark:text-[#97A8A0] dark:hover:bg-[#1D2B26]'
                }`}
              >
                <Bookmark
                  className="h-4 w-4"
                  fill={isFavorite ? 'currentColor' : 'none'}
                />
              </button>
              <button
                type="button"
                onClick={handleCopyOrShare}
                aria-label="Duayı paylaş veya kopyala"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#526058] transition-colors hover:bg-[#EFF2EE] dark:text-[#97A8A0] dark:hover:bg-[#1D2B26]"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-[#0F5C46] dark:text-[#65CCA9]" />
                ) : typeof navigator !== 'undefined' && 'share' in navigator ? (
                  <Share2 className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* Arabic Quranic Verse */}
          {config.showArabic && (
            <div className="mt-6">
              <p
                dir="rtl"
                lang="ar"
                className={`font-arabic text-right text-[#16201B] dark:text-[#F1F5F2] ${
                  config.arabicFontSize === 'large'
                    ? 'text-3xl sm:text-4xl'
                    : 'text-2xl sm:text-[1.85rem]'
                }`}
              >
                {dua.arabic}
              </p>
            </div>
          )}

          {/* Turkish Pronunciation / Transliteration */}
          {config.showTransliteration && (
            <div className="mt-6 border-t border-[#F0F2EE] pt-5 dark:border-[#1E2B26]">
              <p className="text-xs font-medium text-[#6B7A72] dark:text-[#869990]">
                Okunuşu
              </p>
              <p className="mt-1.5 text-[15px] leading-relaxed italic text-[#36443D] dark:text-[#C5D3CC]">
                {dua.transliteration}
              </p>
            </div>
          )}

          {/* Turkish Translation */}
          <div className="mt-5 border-t border-[#F0F2EE] pt-5 dark:border-[#1E2B26]">
            <p className="text-xs font-medium text-[#6B7A72] dark:text-[#869990]">
              Meali
            </p>
            <p className="mt-2 font-display text-lg leading-relaxed text-[#16201B] sm:text-[1.3rem] dark:text-[#F1F5F2]">
              “{dua.translation}”
            </p>
          </div>

          {/* Active Snooze Notice for this Dua */}
          {activeSnoozeForCurrent && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#F4F6F2] px-4 py-3 text-xs text-[#36443D] dark:bg-[#1A2622] dark:text-[#C5D3CC]">
              <span>
                Bu dua saat{' '}
                <strong className="tabular-nums font-semibold text-[#16201B] dark:text-white">
                  {formatTurkishTime(activeSnoozeForCurrent.remindAt)}
                </strong>{' '}
                için ertelendi.
              </span>
              <button
                type="button"
                onClick={() => onCancelSnooze(activeSnoozeForCurrent.id)}
                className="font-semibold text-[#0F5C46] underline-offset-4 hover:underline dark:text-[#65CCA9]"
              >
                Ertelemeyi iptal et
              </button>
            </div>
          )}

          {/* Primary Thumb-Friendly Action Row */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onMarkRead}
              className="flex min-h-[52px] flex-[1.4] items-center justify-center gap-2 rounded-2xl bg-[#0F5C46] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#0B4A38] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C46] focus-visible:ring-offset-2 dark:bg-[#289674] dark:text-[#08120E] dark:hover:bg-[#31AB85]"
            >
              <Check className="h-4 w-4" />
              <span className="whitespace-nowrap">
                {justMarkedRead ? 'Okundu Olarak Kaydedildi' : 'Okudum'}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenSnooze}
              className="flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-2xl border border-[#D8DED7] bg-[#F7F8F6] px-5 py-3 text-sm font-semibold text-[#16201B] transition-all duration-150 hover:bg-[#EFF2EE] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C46] dark:border-[#283832] dark:bg-[#1B2723] dark:text-[#F1F5F2] dark:hover:bg-[#23332E]"
            >
              <Clock className="h-4 w-4" />
              <span className="whitespace-nowrap">Ertele</span>
            </button>
          </div>

          {/* Secondary Utility Row */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={onNextRandomDua}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-2 text-sm font-medium text-[#526058] transition-colors hover:text-[#16201B] dark:text-[#97A8A0] dark:hover:text-[#F1F5F2]"
            >
              <RefreshCw className="h-4 w-4" />
              <span className="whitespace-nowrap">Başka rastgele dua getir</span>
            </button>

            {copied && (
              <span className="text-xs font-medium text-[#0F5C46] dark:text-[#65CCA9]">
                Dua metni kopyalandı
              </span>
            )}
          </div>
        </article>
      </div>

      {/* Companion Column (stacks neatly on mobile, full right rail on desktop) */}
      <aside className="space-y-5 lg:col-span-4">
        {/* Daily Summary Strip */}
        <section className="rounded-3xl border border-[#E4E7E3] bg-white p-5 dark:border-[#22302B] dark:bg-[#141D1A]">
          <h2 className="text-sm font-semibold text-[#16201B] dark:text-[#F1F5F2]">
            Günlük Takip
          </h2>
          <div className="mt-4 grid grid-cols-2 divide-x divide-[#EEF1ED] dark:divide-[#1E2B26]">
            <div className="pr-4">
              <p className="text-xs text-[#526058] dark:text-[#97A8A0]">
                Bugün okunan
              </p>
              <p className="mt-1 font-display text-3xl font-semibold tabular-nums text-[#16201B] dark:text-[#F1F5F2]">
                {todayReadCount}
              </p>
            </div>
            <div className="pl-4">
              <p className="text-xs text-[#526058] dark:text-[#97A8A0]">
                Düzenli seri
              </p>
              <p className="mt-1 font-display text-3xl font-semibold tabular-nums text-[#16201B] dark:text-[#F1F5F2]">
                {streakDays} <span className="text-sm font-normal text-[#526058] dark:text-[#97A8A0]">gün</span>
              </p>
            </div>
          </div>

          <div className="mt-4 border-t border-[#EEF1ED] pt-4 text-xs text-[#526058] dark:border-[#1E2B26] dark:text-[#97A8A0]">
            {config.notificationsEnabled ? (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-medium text-[#16201B] dark:text-[#F1F5F2]">
                  Plan:
                </span>
                {config.randomEnabled && (
                  <span className="tabular-nums">
                    {config.randomStart}–{config.randomEnd} ({config.randomDailyCount} rastgele)
                  </span>
                )}
                {config.randomEnabled && config.fixedEnabled && (
                  <span aria-hidden="true">·</span>
                )}
                {config.fixedEnabled && (
                  <span className="tabular-nums">
                    {config.fixedTimes.filter((t) => t.enabled).length} sabit saat
                  </span>
                )}
              </div>
            ) : (
              <span>Bildirimler şu an duraklatıldı.</span>
            )}
          </div>
        </section>

        {/* Upcoming Notifications Preview */}
        <section className="rounded-3xl border border-[#E4E7E3] bg-white p-5 dark:border-[#22302B] dark:bg-[#141D1A]">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-[#16201B] dark:text-[#F1F5F2]">
              Yaklaşan Bildirimler
            </h2>
            <button
              type="button"
              onClick={onNavigateSchedule}
              className="min-h-[36px] text-xs font-semibold text-[#0F5C46] hover:underline dark:text-[#65CCA9]"
            >
              Düzenle
            </button>
          </div>

          {upcomingSlots.length === 0 ? (
            <p className="mt-3 text-sm text-[#526058] dark:text-[#97A8A0]">
              Planlanmış bildirim yok. Zamanlama sekmesinden rastgele aralık veya sabit saat seçebilirsiniz.
            </p>
          ) : (
            <ul className="mt-3 divide-y divide-[#EEF1ED] dark:divide-[#1E2B26]">
              {upcomingSlots.slice(0, 4).map((slot) => (
                <li
                  key={slot.id}
                  className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-0"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold tabular-nums text-[#16201B] dark:text-[#F1F5F2]">
                      {formatTurkishTime(slot.scheduledAt)}
                    </p>
                    <p className="truncate text-xs text-[#526058] dark:text-[#97A8A0]">
                      {formatTurkishDayLabel(slot.scheduledAt)} · {slot.label}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs tabular-nums text-[#526058] dark:text-[#97A8A0]">
                    {formatRelativeCountdown(slot.scheduledAt)}
                  </span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-4 border-t border-[#EEF1ED] pt-4 dark:border-[#1E2B26]">
            <button
              type="button"
              onClick={onSendTestNotification}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#DCE1DB] bg-[#F7F8F6] px-4 text-xs font-semibold text-[#16201B] transition-colors hover:bg-[#EFF2EE] dark:border-[#283832] dark:bg-[#1B2723] dark:text-[#F1F5F2] dark:hover:bg-[#23332E]"
            >
              <Bell className="h-3.5 w-3.5" />
              <span className="whitespace-nowrap">Örnek Telefon Bildirimi Gönder</span>
            </button>
          </div>
        </section>
      </aside>
    </div>
  );
}
