import { useMemo, useState } from 'react';
import { Bookmark, ChevronRight, Search } from 'lucide-react';
import { DUA_THEMES, QURAN_DUAS } from '../data/duas';
import { DuaTheme, QuranDua } from '../types';

interface ArchiveViewProps {
  favorites: string[];
  readDuaIdsToday: Set<string>;
  onSelectDua: (dua: QuranDua) => void;
  onToggleFavorite: (duaId: string) => void;
}

type FilterOption = 'Tümü' | 'Favoriler' | DuaTheme;

const PAGE_SIZE = 24;

export function ArchiveView({
  favorites,
  readDuaIdsToday,
  onSelectDua,
  onToggleFavorite,
}: ArchiveViewProps) {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterOption>('Tümü');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filterTabs: FilterOption[] = ['Tümü', 'Favoriler', ...DUA_THEMES];

  const filteredDuas = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr-TR');
    return QURAN_DUAS.filter((dua) => {
      if (activeFilter === 'Favoriler' && !favorites.includes(dua.id)) {
        return false;
      }
      if (
        activeFilter !== 'Tümü' &&
        activeFilter !== 'Favoriler' &&
        dua.theme !== activeFilter
      ) {
        return false;
      }
      if (!q) return true;
      return (
        dua.surah.toLocaleLowerCase('tr-TR').includes(q) ||
        dua.ayah.toLocaleLowerCase('tr-TR').includes(q) ||
        dua.translation.toLocaleLowerCase('tr-TR').includes(q) ||
        dua.transliteration.toLocaleLowerCase('tr-TR').includes(q) ||
        dua.theme.toLocaleLowerCase('tr-TR').includes(q) ||
        dua.shortSummary.toLocaleLowerCase('tr-TR').includes(q)
      );
    });
  }, [activeFilter, favorites, query]);

  const visibleDuas = filteredDuas.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredDuas.length - visibleDuas.length);

  return (
    <div className="space-y-5">
      {/* Header & Search */}
      <section className="rounded-3xl border border-[#E4E7E3] bg-white p-5 sm:p-6 dark:border-[#22302B] dark:bg-[#141D1A]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-2xl font-semibold text-[#16201B] dark:text-[#F1F5F2]">
              Kur’an Duaları Arşivi
            </h1>
            <p className="mt-1 text-sm text-[#526058] dark:text-[#97A8A0]">
              <span className="tabular-nums font-medium text-[#16201B] dark:text-[#F1F5F2]">
                {filteredDuas.length}
              </span>{' '}
              / <span className="tabular-nums">{QURAN_DUAS.length}</span> Kur’an duası · Okumak istediğiniz duaya dokunun.
            </p>
          </div>

          <div className="relative sm:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7A72] dark:text-[#869990]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              placeholder="Sure, ayet, dua veya konu ara..."
              aria-label="Dualarda ara"
              className="min-h-[44px] w-full rounded-xl border border-[#DCE1DB] bg-[#F7F8F6] pl-10 pr-3.5 text-sm text-[#16201B] placeholder:text-[#8A968E] focus:border-[#0F5C46] focus:outline-none dark:border-[#283832] dark:bg-[#0F1714] dark:text-[#F1F5F2] dark:placeholder:text-[#667770] dark:focus:border-[#289674]"
            />
          </div>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Dua temaları"
          className="mt-4 flex gap-1.5 overflow-x-auto pb-1"
        >
          {filterTabs.map((tab) => {
            const active = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveFilter(tab);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-xl px-3.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#0F5C46] text-white dark:bg-[#289674] dark:text-[#08120E]'
                    : 'bg-[#F2F4F1] text-[#36443D] hover:bg-[#E7ECE6] dark:bg-[#1B2723] dark:text-[#C5D3CC] dark:hover:bg-[#23332E]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </section>

      {/* Results Grid */}
      {filteredDuas.length === 0 ? (
        <div className="rounded-3xl border border-[#E4E7E3] bg-white p-8 text-center dark:border-[#22302B] dark:bg-[#141D1A]">
          <p className="text-sm font-medium text-[#16201B] dark:text-[#F1F5F2]">
            Aramanızla eşleşen dua bulunamadı.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveFilter('Tümü');
              setVisibleCount(PAGE_SIZE);
            }}
            className="mt-3 min-h-[44px] rounded-xl px-4 text-xs font-semibold text-[#0F5C46] hover:underline dark:text-[#65CCA9]"
          >
            Filtreleri temizle
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visibleDuas.map((dua) => {
              const isFav = favorites.includes(dua.id);
              const readToday = readDuaIdsToday.has(dua.id);

              return (
                <article
                  key={dua.id}
                  className="flex flex-col justify-between rounded-3xl border border-[#E4E7E3] bg-white p-5 transition-colors hover:border-[#C7D0C7] dark:border-[#22302B] dark:bg-[#141D1A] dark:hover:border-[#32453E]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#526058] dark:text-[#97A8A0]">
                        <span className="font-semibold text-[#0F5C46] dark:text-[#65CCA9]">
                          {dua.surah}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{dua.ayah}</span>
                        <span aria-hidden="true">·</span>
                        <span>{dua.theme}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleFavorite(dua.id)}
                        aria-label={
                          isFav
                            ? `${dua.surah} duasını favorilerden çıkar`
                            : `${dua.surah} duasını favorilere ekle`
                        }
                        aria-pressed={isFav}
                        className={`-mr-2 -mt-2 flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl transition-colors ${
                          isFav
                            ? 'text-[#9A742A] dark:text-[#D4AF63]'
                            : 'text-[#8A968E] hover:text-[#16201B] dark:hover:text-[#F1F5F2]'
                        }`}
                      >
                        <Bookmark
                          className="h-4 w-4"
                          fill={isFav ? 'currentColor' : 'none'}
                        />
                      </button>
                    </div>

                    <p
                      dir="rtl"
                      lang="ar"
                      className="font-arabic mt-2 line-clamp-2 text-right text-lg text-[#16201B] dark:text-[#F1F5F2]"
                    >
                      {dua.arabic}
                    </p>

                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#36443D] dark:text-[#C5D3CC]">
                      {dua.translation}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#EEF1ED] pt-3 dark:border-[#1E2B26]">
                    <span className="truncate pr-2 text-xs text-[#526058] dark:text-[#97A8A0]">
                      {readToday ? 'Bugün okundu' : dua.shortSummary.split('.')[0]}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectDua(dua)}
                      className="inline-flex min-h-[40px] shrink-0 items-center gap-1 rounded-xl px-2.5 text-xs font-semibold text-[#0F5C46] transition-colors hover:bg-[#0F5C46]/10 dark:text-[#65CCA9] dark:hover:bg-[#289674]/15"
                    >
                      <span className="whitespace-nowrap">Oku</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {remainingCount > 0 && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="min-h-[48px] rounded-2xl border border-[#DCE1DB] bg-white px-6 text-sm font-semibold text-[#16201B] transition-colors hover:bg-[#EFF2EE] dark:border-[#283832] dark:bg-[#141D1A] dark:text-[#F1F5F2] dark:hover:bg-[#1D2B26]"
              >
                Daha Fazla Göster (
                <span className="tabular-nums">{remainingCount}</span> dua kaldı)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
