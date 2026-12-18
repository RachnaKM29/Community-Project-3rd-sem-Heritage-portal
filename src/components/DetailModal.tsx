import { useEffect } from 'react';
import { ExternalLink, MapPin, X } from 'lucide-react';
import { HeritageItem, LanguageCode } from '../types/heritage';
import { LANGUAGES, UI_TEXT } from '../data/languages';
import { HeritageMedia } from './ArchivalPlate';
import { StorytellerCard } from './StorytellerCard';

interface DetailModalProps {
  item: HeritageItem;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onClose: () => void;
  onLocateOnMap: (item: HeritageItem) => void;
}

export function DetailModal({
  item,
  language,
  onLanguageChange,
  onClose,
  onLocateOnMap,
}: DetailModalProps) {
  const t = UI_TEXT[language];
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${item.title.en}, ${item.district}, Karnataka, India`,
  )}`;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title[language]}
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-[#1C1917]/55 backdrop-blur-xs p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative my-4 w-full max-w-6xl bg-[#FAF9F6] border border-[#D6CEBE] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar inside modal */}
        <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E0D8] bg-[#FAF9F6]/95 backdrop-blur-xs px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-2 text-xs text-[#57534E]">
            <span>{t.categories[item.category]}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{item.accessionNumber}</span>
            <span aria-hidden="true">·</span>
            <span>{item.district}</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Inline 9-language toggle inside detail view */}
            <select
              aria-label="Entry language"
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
              className="border border-[#D6CEBE] bg-white px-2.5 py-1.5 text-xs font-medium text-[#1C1917] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] cursor-pointer"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.nativeName} ({lang.englishName})
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={onClose}
              aria-label={t.closeLabel}
              className="inline-flex h-8 w-8 items-center justify-center border border-[#D6CEBE] bg-white text-[#44403C] hover:bg-[#F2EFE9] hover:text-[#1C1917] transition-colors rounded-sm cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Main monograph layout with top-right 5-line storyteller */}
        <div className="p-5 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 flex flex-col">
              <HeritageMedia
                item={item}
                alt={item.title[language]}
                aspectClass="aspect-[16/10]"
                className="border border-[#E5E0D8]"
              />
              <p className="mt-2 text-xs font-serif italic text-[#78716C]">
                {item.imageCaption}
              </p>

              <div className="mt-6">
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] text-balance leading-tight">
                  {item.title[language]}
                </h2>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-[#57534E]">
                  <MapPin className="h-4 w-4 text-[#8B5E34] shrink-0" />
                  <span>{item.location[language]}</span>
                </p>
              </div>
            </div>

            {/* Top-right 5-line Storyteller inside detail view */}
            <div className="lg:col-span-5">
              <StorytellerCard
                item={item}
                language={language}
                onLanguageChange={onLanguageChange}
                compact
              />
            </div>
          </div>

          {/* Language quick pills bar for long description & location */}
          <div className="mt-8 pt-6 border-t border-[#E5E0D8]">
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-3">
              {LANGUAGES.map((lang) => {
                const active = lang.code === language;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => onLanguageChange(lang.code)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1E3A5F] text-white'
                        : 'text-[#57534E] hover:bg-[#EAE5DC] hover:text-[#1C1917]'
                    }`}
                  >
                    {lang.nativeName}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7">
                <p className="text-base leading-[1.85] text-[#292524] max-w-prose">
                  {item.longDescription[language]}
                </p>

                <div className="mt-6 pt-5 border-t border-[#ECE7DE]">
                  <h3 className="text-xs font-medium uppercase tracking-wider text-[#8B5E34]">
                    {t.highlightsLabel}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
                    {item.highlights[language]}
                  </p>
                </div>
              </div>

              {/* Accession metadata list */}
              <div className="lg:col-span-5">
                <dl className="divide-y divide-[#E5E0D8] border-y border-[#E5E0D8] text-sm">
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-[#78716C]">{t.locationLabel}</dt>
                    <dd className="text-right font-medium text-[#1C1917]">
                      {item.location[language]}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-[#78716C]">{t.eraLabel}</dt>
                    <dd className="text-right font-medium text-[#1C1917]">
                      {item.era}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-[#78716C]">{t.regionLabel}</dt>
                    <dd className="text-right font-medium text-[#1C1917]">
                      {item.region}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-[#78716C]">{t.bestSeasonLabel}</dt>
                    <dd className="text-right font-medium text-[#1C1917]">
                      {item.bestSeason}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-[#78716C]">{t.coordinatesLabel}</dt>
                    <dd className="text-right font-medium text-[#1C1917] tabular-nums">
                      {item.coordinates.lat.toFixed(4)}° N, {item.coordinates.lng.toFixed(4)}° E
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onLocateOnMap(item)}
                    className="inline-flex items-center gap-2 bg-[#1E3A5F] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#162C49] transition-colors rounded-sm cursor-pointer"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{t.viewOnMap}</span>
                  </button>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#D6CEBE] bg-white px-4 py-2.5 text-xs font-medium text-[#1C1917] hover:bg-[#F2EFE9] transition-colors rounded-sm"
                  >
                    <span>{t.openInMaps}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
