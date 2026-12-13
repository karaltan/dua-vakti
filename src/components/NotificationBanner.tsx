import { Check, Clock, X } from 'lucide-react';
import { IncomingNotificationPayload } from '../types';

const APP_EMBLEM_SRC = '/src/assets/images/app_icon_emblem_1797195641031.jpg';

interface NotificationBannerProps {
  notification: IncomingNotificationPayload | null;
  defaultSnoozeMinutes: number;
  onMarkRead: (duaId: string, notificationId: number) => void;
  onSnooze: (duaId: string, minutes: number, notificationId: number) => void;
  onOpen: (duaId: string, notificationId: number) => void;
  onDismiss: () => void;
}

export function NotificationBanner({
  notification,
  defaultSnoozeMinutes,
  onMarkRead,
  onSnooze,
  onOpen,
  onDismiss,
}: NotificationBannerProps) {
  if (!notification) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-3 left-3 right-3 z-50 mx-auto max-w-md transition-all duration-200"
    >
      <div className="rounded-2xl border border-[#DCE1DB] bg-white/95 p-4 shadow-xl shadow-black/10 backdrop-blur-md dark:border-[#24342E] dark:bg-[#141D1A]/95 dark:shadow-black/40">
        <div className="flex items-start gap-3">
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl bg-[#0F5C46]">
            <img
              src={APP_EMBLEM_SRC}
              alt="Vakit Dua"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>

          <button
            type="button"
            onClick={() => onOpen(notification.duaId, notification.notificationId)}
            className="min-w-0 flex-1 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C46]"
          >
            <div className="flex items-center gap-1.5 text-xs text-[#526058] dark:text-[#97A8A0]">
              <span className="font-semibold text-[#16201B] dark:text-[#F1F5F2]">
                Vakit Dua
              </span>
              <span aria-hidden="true">·</span>
              <span>Şimdi</span>
            </div>
            <p className="mt-0.5 truncate text-sm font-semibold text-[#16201B] dark:text-[#F1F5F2]">
              {notification.title}
            </p>
            <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[#526058] dark:text-[#97A8A0]">
              {notification.body}
            </p>
          </button>

          <button
            type="button"
            onClick={onDismiss}
            aria-label="Bildirimi kapat"
            className="-mr-1 -mt-1 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#526058] transition-colors hover:bg-[#EFF2EE] hover:text-[#16201B] dark:text-[#97A8A0] dark:hover:bg-[#1D2B26] dark:hover:text-[#F1F5F2]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-3 flex items-center gap-2 border-t border-[#E4E7E3] pt-3 dark:border-[#22302B]">
          <button
            type="button"
            onClick={() => onMarkRead(notification.duaId, notification.notificationId)}
            className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0F5C46] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0B4A38] active:scale-[0.98] dark:bg-[#289674] dark:text-[#08120E] dark:hover:bg-[#31AB85]"
          >
            <Check className="h-3.5 w-3.5" />
            <span className="whitespace-nowrap">Okudum</span>
          </button>

          <button
            type="button"
            onClick={() =>
              onSnooze(
                notification.duaId,
                defaultSnoozeMinutes,
                notification.notificationId
              )
            }
            className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#DCE1DB] bg-[#F7F8F6] px-3 py-2 text-xs font-semibold text-[#16201B] transition-colors hover:bg-[#EFF2EE] active:scale-[0.98] dark:border-[#283832] dark:bg-[#1A2622] dark:text-[#F1F5F2] dark:hover:bg-[#22322D]"
          >
            <Clock className="h-3.5 w-3.5" />
            <span className="whitespace-nowrap">{defaultSnoozeMinutes} dk Ertele</span>
          </button>

          <button
            type="button"
            onClick={() => onOpen(notification.duaId, notification.notificationId)}
            className="flex min-h-[44px] items-center justify-center rounded-xl px-3 py-2 text-xs font-semibold text-[#0F5C46] transition-colors hover:bg-[#0F5C46]/10 dark:text-[#65CCA9] dark:hover:bg-[#289674]/15"
          >
            <span className="whitespace-nowrap">Aç</span>
          </button>
        </div>
      </div>
    </div>
  );
}
