import { useState } from 'react';
import { Clock, X } from 'lucide-react';
import { QuranDua } from '../types';

interface SnoozeSheetProps {
  open: boolean;
  dua: QuranDua;
  defaultMinutes: number;
  onConfirm: (minutes: number) => void;
  onClose: () => void;
}

const PRESET_OPTIONS = [
  { minutes: 15, label: '15 dakika' },
  { minutes: 30, label: '30 dakika' },
  { minutes: 60, label: '1 saat' },
  { minutes: 120, label: '2 saat' },
];

function formatFutureClock(minutesFromNow: number): string {
  const target = new Date(Date.now() + minutesFromNow * 60_000);
  return target.toLocaleTimeString('tr-TR', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

export function SnoozeSheet({
  open,
  dua,
  defaultMinutes,
  onConfirm,
  onClose,
}: SnoozeSheetProps) {
  const [selectedMinutes, setSelectedMinutes] = useState<number>(defaultMinutes);
  const [customInput, setCustomInput] = useState<string>('');

  if (!open) return null;

  const effectiveMinutes =
    customInput.trim() !== ''
      ? Math.max(1, Math.min(720, Number(customInput) || defaultMinutes))
      : selectedMinutes;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs lg:items-center lg:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="snooze-sheet-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-t-3xl border-t border-[#E4E7E3] bg-white px-5 pb-6 pt-3 shadow-2xl dark:border-[#22302B] dark:bg-[#141D1A] lg:rounded-3xl lg:border"
      >
        <div
          className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-[#D5DBD4] dark:bg-[#2E3F39] lg:hidden"
          aria-hidden="true"
        />

        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="snooze-sheet-title"
              className="font-display text-xl font-semibold text-[#16201B] dark:text-[#F1F5F2]"
            >
              Duayı Ertele
            </h2>
            <p className="mt-1 text-sm text-[#526058] dark:text-[#97A8A0]">
              {dua.surah}, {dua.ayah} · Seçtiğiniz sürede tekrar bildirim gelir.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#526058] transition-colors hover:bg-[#EFF2EE] dark:text-[#97A8A0] dark:hover:bg-[#1E2B26]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2.5">
          {PRESET_OPTIONS.map((opt) => {
            const isActive = customInput === '' && selectedMinutes === opt.minutes;
            return (
              <button
                key={opt.minutes}
                type="button"
                onClick={() => {
                  setCustomInput('');
                  setSelectedMinutes(opt.minutes);
                }}
                className={`flex min-h-[56px] flex-col items-start justify-center rounded-2xl border px-4 py-2.5 text-left transition-colors ${
                  isActive
                    ? 'border-[#0F5C46] bg-[#0F5C46]/8 text-[#0F5C46] dark:border-[#289674] dark:bg-[#289674]/15 dark:text-[#86E0C2]'
                    : 'border-[#E4E7E3] bg-[#F7F8F6] text-[#16201B] hover:border-[#C7D0C7] dark:border-[#22302B] dark:bg-[#1A2521] dark:text-[#F1F5F2] dark:hover:border-[#32453E]'
                }`}
              >
                <span className="text-sm font-semibold">{opt.label}</span>
                <span className="tabular-nums text-xs text-[#526058] dark:text-[#97A8A0]">
                  Saat {formatFutureClock(opt.minutes)}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4">
          <label
            htmlFor="custom-snooze-minutes"
            className="block text-xs font-medium text-[#526058] dark:text-[#97A8A0]"
          >
            Veya özel süre girin (dakika)
          </label>
          <div className="mt-1.5 flex items-center gap-3">
            <input
              id="custom-snooze-minutes"
              type="number"
              min={1}
              max={720}
              inputMode="numeric"
              placeholder="Örn. 45"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              className="min-h-[46px] w-full rounded-xl border border-[#DCE1DB] bg-[#F7F8F6] px-3.5 text-sm tabular-nums text-[#16201B] placeholder:text-[#8A968E] focus:border-[#0F5C46] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C46]/30 dark:border-[#283832] dark:bg-[#0F1714] dark:text-[#F1F5F2] dark:placeholder:text-[#667770] dark:focus:border-[#289674]"
            />
            <span className="shrink-0 whitespace-nowrap text-xs font-medium text-[#526058] dark:text-[#97A8A0]">
              dk sonra ({formatFutureClock(effectiveMinutes)})
            </span>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3 pb-safe">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[48px] flex-1 rounded-xl border border-[#DCE1DB] bg-white px-4 text-sm font-semibold text-[#16201B] transition-colors hover:bg-[#F7F8F6] dark:border-[#283832] dark:bg-transparent dark:text-[#F1F5F2] dark:hover:bg-[#1B2723]"
          >
            Vazgeç
          </button>
          <button
            type="button"
            onClick={() => onConfirm(effectiveMinutes)}
            className="flex min-h-[48px] flex-[1.6] items-center justify-center gap-2 rounded-xl bg-[#0F5C46] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0B4A38] active:scale-[0.98] dark:bg-[#289674] dark:text-[#08120E] dark:hover:bg-[#31AB85]"
          >
            <Clock className="h-4 w-4" />
            <span className="whitespace-nowrap">
              {formatFutureClock(effectiveMinutes)} İçin Ertele
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
