import { useEffect, useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
} from '@vis.gl/react-google-maps';
import { ExternalLink, Loader2 } from 'lucide-react';
import { CategoryId, HeritageItem, LanguageCode } from '../types/heritage';
import { LANGUAGES, UI_TEXT } from '../data/languages';

const BUILD_TIME_MAPS_KEY =
  (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() || '';

const CATEGORY_PIN_COLORS: Record<CategoryId, { bg: string; border: string; glyph: string }> = {
  heritage: { bg: '#8B5E34', border: '#5D3D20', glyph: '#FAF9F6' },
  monuments: { bg: '#1E3A5F', border: '#11223A', glyph: '#FAF9F6' },
  dance: { bg: '#8B3A2B', border: '#5E2419', glyph: '#FAF9F6' },
  festivals: { bg: '#2D5A3D', border: '#1A3824', glyph: '#FAF9F6' },
  paintings: { bg: '#6B4E71', border: '#47304C', glyph: '#FAF9F6' },
};

const KARNATAKA_CENTER = { lat: 14.52, lng: 75.72 };

function MapViewportController({ selectedItem }: { selectedItem: HeritageItem | null }) {
  const map = useMap();

  useEffect(() => {
    if (!map || !selectedItem) return;
    map.panTo(selectedItem.coordinates);
    map.setZoom(10);
  }, [map, selectedItem?.id]);

  return null;
}

function HeritageMapMarker({
  item,
  language,
  isSelected,
  onSelect,
  onOpenDetail,
}: {
  item: HeritageItem;
  language: LanguageCode;
  isSelected: boolean;
  onSelect: () => void;
  onOpenDetail: () => void;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const colors = CATEGORY_PIN_COLORS[item.category];
  const t = UI_TEXT[language];
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${item.title.en}, ${item.district}, Karnataka, India`,
  )}`;

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={item.coordinates}
        title={item.title[language]}
        onClick={onSelect}
        zIndex={isSelected ? 50 : 10}
      >
        <Pin
          background={colors.bg}
          borderColor={colors.border}
          glyphColor={colors.glyph}
          scale={isSelected ? 1.25 : 0.95}
        />
      </AdvancedMarker>

      {isSelected && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={270}
          onCloseClick={onSelect}
        >
          <div className="p-1 text-[#1C1917] font-sans">
            <p className="text-[11px] font-medium text-[#78716C] uppercase tracking-wider">
              {t.categories[item.category]}
            </p>
            <h4 className="font-serif text-lg font-semibold leading-tight mt-0.5 text-[#1C1917]">
              {item.title[language]}
            </h4>
            <p className="text-xs text-[#57534E] mt-1">{item.location[language]}</p>
            <p className="text-xs text-[#292524] mt-2 leading-relaxed line-clamp-2">
              {item.storyteller[language][0]}
            </p>
            <div className="mt-3 pt-2 border-t border-[#E5E0D8] flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={onOpenDetail}
                className="text-xs font-semibold text-[#1E3A5F] hover:underline cursor-pointer"
              >
                {t.selectToInspect}
              </button>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] text-[#57534E] hover:text-[#1C1917]"
              >
                <span>Maps</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

interface KarnatakaAtlasMapProps {
  items: HeritageItem[];
  language: LanguageCode;
  selectedItemId: string | null;
  onSelectItemId: (id: string | null) => void;
  onOpenDetail: (item: HeritageItem) => void;
}

export function KarnatakaAtlasMap({
  items,
  language,
  selectedItemId,
  onSelectItemId,
  onOpenDetail,
}: KarnatakaAtlasMapProps) {
  const t = UI_TEXT[language];
  const [mapFilter, setMapFilter] = useState<CategoryId | 'all'>('all');
  const [apiKey, setApiKey] = useState<string>(BUILD_TIME_MAPS_KEY);
  const [checkingKey, setCheckingKey] = useState<boolean>(!BUILD_TIME_MAPS_KEY);
  const [useEmbedFallback, setUseEmbedFallback] = useState<boolean>(false);

  const langMeta = LANGUAGES.find((l) => l.code === language);

  useEffect(() => {
    const onQuotaOrAuthError = () => setUseEmbedFallback(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaOrAuthError);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaOrAuthError);
  }, []);

  // Fetch runtime Google Maps key from the server when not baked in at build time
  useEffect(() => {
    if (BUILD_TIME_MAPS_KEY) return;
    let cancelled = false;

    fetch('/api/config')
      .then((res) => (res.ok ? res.json() : { mapsApiKey: '' }))
      .then((data: { mapsApiKey?: string }) => {
        if (cancelled) return;
        const runtimeKey = (data.mapsApiKey || '').trim();
        setApiKey(runtimeKey);
        if (!runtimeKey) {
          setUseEmbedFallback(true);
        }
      })
      .catch(() => {
        if (cancelled) return;
        setUseEmbedFallback(true);
      })
      .finally(() => {
        if (!cancelled) setCheckingKey(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const visibleItems =
    mapFilter === 'all' ? items : items.filter((i) => i.category === mapFilter);
  const selectedItem =
    visibleItems.find((i) => i.id === selectedItemId) ?? visibleItems[0] ?? null;

  const activeCategoryColor = (cat: CategoryId) => CATEGORY_PIN_COLORS[cat].bg;

  const embedQuery = selectedItem
    ? `${selectedItem.title.en}, ${selectedItem.district}, Karnataka, India`
    : 'Karnataka, India';
  const embedZoom = selectedItemId ? 10 : 7;
  const embedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    embedQuery,
  )}&z=${embedZoom}&hl=${encodeURIComponent(langMeta?.mapLanguage ?? 'en')}&output=embed`;

  return (
    <section
      id="atlas-map"
      className="border-t border-[#E5E0D8] bg-[#F5F2EC] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-8 border-b border-[#DFD9CE]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#8B5E34] tracking-widest uppercase">
              Karnataka · 11.5°N – 18.5°N
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] mt-2 text-balance">
              {t.mapHeading}
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] mt-2 leading-relaxed">
              {t.mapSubheading}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#E9E4DA] rounded-sm self-start">
            <button
              type="button"
              onClick={() => setMapFilter('all')}
              className={`px-3 py-1.5 text-xs font-medium transition-colors rounded-sm whitespace-nowrap cursor-pointer ${
                mapFilter === 'all'
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {t.allEntries}
            </button>
            {(['heritage', 'monuments', 'dance', 'festivals', 'paintings'] as CategoryId[]).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setMapFilter(cat)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors rounded-sm whitespace-nowrap cursor-pointer ${
                    mapFilter === cat
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {t.categories[cat]}
                </button>
              ),
            )}
          </div>
        </div>

        {/* Synchronized Map + Directory */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 border border-[#DCD6CA] bg-white">
          {/* Interactive Google Map */}
          <div className="lg:col-span-8 h-[420px] sm:h-[520px] relative bg-[#ECE8E0]">
            {checkingKey ? (
              <div className="flex h-full w-full items-center justify-center gap-2 text-sm text-[#57534E]">
                <Loader2 className="h-4 w-4 animate-spin text-[#1E3A5F]" />
                <span>Loading Karnataka map…</span>
              </div>
            ) : apiKey && !useEmbedFallback ? (
              <APIProvider
                apiKey={apiKey}
                libraries={['marker']}
                language={langMeta?.mapLanguage ?? 'en'}
                region="IN"
                onError={() => setUseEmbedFallback(true)}
              >
                <div style={{ width: '100%', height: '100%' }}>
                  <GoogleMap
                    mapId="DEMO_MAP_ID"
                    defaultCenter={KARNATAKA_CENTER}
                    defaultZoom={7}
                    gestureHandling="cooperative"
                    mapTypeControl={false}
                    streetViewControl={false}
                    fullscreenControl={true}
                    internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                    style={{ width: '100%', height: '100%' }}
                  >
                    <MapViewportController selectedItem={selectedItem} />
                    {visibleItems.map((item) => (
                      <HeritageMapMarker
                        key={item.id}
                        item={item}
                        language={language}
                        isSelected={selectedItem?.id === item.id}
                        onSelect={() =>
                          onSelectItemId(selectedItemId === item.id ? null : item.id)
                        }
                        onOpenDetail={() => onOpenDetail(item)}
                      />
                    ))}
                  </GoogleMap>
                </div>
              </APIProvider>
            ) : (
              <iframe
                key={`${selectedItem?.id ?? 'karnataka'}-${language}`}
                title={selectedItem ? selectedItem.title[language] : 'Karnataka Interactive Map'}
                src={embedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="w-full h-full border-0"
                style={{ width: '100%', height: '100%' }}
              />
            )}
          </div>

          {/* Synchronized Karnataka Directory */}
          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#DCD6CA] flex flex-col max-h-[520px]">
            <div className="px-5 py-3.5 border-b border-[#ECE7DE] flex items-center justify-between">
              <span className="text-xs font-medium text-[#57534E] uppercase tracking-wider">
                {t.mapDirectoryLabel}
              </span>
              <span className="text-xs text-[#78716C] tabular-nums">
                {visibleItems.length} {t.entriesCountSuffix}
              </span>
            </div>

            <div className="overflow-y-auto divide-y divide-[#F0ECE4] flex-1">
              {visibleItems.map((item) => {
                const active = selectedItem?.id === item.id;
                const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${item.title.en}, ${item.district}, Karnataka, India`,
                )}`;
                return (
                  <div
                    key={item.id}
                    className={`px-5 py-3.5 transition-colors cursor-pointer ${
                      active ? 'bg-[#F4F1EA]' : 'hover:bg-[#FAF9F6]'
                    }`}
                    onClick={() => onSelectItemId(item.id)}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-[11px] text-[#78716C]">
                          <span
                            className="inline-block h-2 w-2 shrink-0 rounded-xs"
                            style={{ backgroundColor: activeCategoryColor(item.category) }}
                            aria-hidden="true"
                          />
                          <span className="truncate">
                            {t.categories[item.category]} · {item.district}
                          </span>
                        </div>
                        <p className="font-serif text-lg font-medium text-[#1C1917] leading-snug mt-0.5 truncate">
                          {item.title[language]}
                        </p>
                      </div>
                      <span className="text-[10px] text-[#78716C] tabular-nums shrink-0 pt-1">
                        {item.coordinates.lat.toFixed(2)}°N
                      </span>
                    </div>

                    {active && (
                      <div className="mt-2 flex items-center gap-4 text-xs">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenDetail(item);
                          }}
                          className="font-medium text-[#1E3A5F] hover:underline underline-offset-4 cursor-pointer"
                        >
                          {t.fullMonograph}
                        </button>
                        <a
                          href={mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-[#57534E] hover:text-[#1C1917]"
                        >
                          <span>{t.openInMaps}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Quiet legend */}
            <div className="px-5 py-3 border-t border-[#ECE7DE] bg-[#FAF9F6] flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[#57534E]">
              {(['heritage', 'monuments', 'dance', 'festivals', 'paintings'] as CategoryId[]).map(
                (cat) => (
                  <span key={cat} className="inline-flex items-center gap-1.5">
                    <span
                      className="inline-block h-2 w-2 rounded-xs"
                      style={{ backgroundColor: CATEGORY_PIN_COLORS[cat].bg }}
                      aria-hidden="true"
                    />
                    {t.categories[cat]}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
