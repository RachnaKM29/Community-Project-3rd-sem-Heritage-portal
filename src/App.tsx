import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, MapPin, Search, X } from 'lucide-react';
import {
  CategoryId,
  FeedbackEntry,
  HeritageItem,
  LanguageCode,
  UserSession,
} from './types/heritage';
import { LANGUAGES, UI_TEXT } from './data/languages';
import { HERITAGE_ITEMS, INITIAL_FEEDBACK } from './data/heritageIndex';
import { Header } from './components/Header';
import { LanguageBar } from './components/LanguageBar';
import { StorytellerCard } from './components/StorytellerCard';
import { HeritageMedia } from './components/ArchivalPlate';
import { KarnatakaAtlasMap } from './components/KarnatakaAtlasMap';
import { DetailModal } from './components/DetailModal';
import { AuthModal } from './components/AuthModal';
import { FeedbackSection } from './components/FeedbackSection';

const STORAGE_USER_KEY = 'artifactatlas_user';
const STORAGE_FEEDBACK_KEY = 'artifactatlas_feedback';
const STORAGE_LANG_KEY = 'artifactatlas_language';

function loadUser(): UserSession | null {
  try {
    const raw = localStorage.getItem(STORAGE_USER_KEY);
    return raw ? (JSON.parse(raw) as UserSession) : null;
  } catch {
    return null;
  }
}

function loadFeedback(): FeedbackEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_FEEDBACK_KEY);
    if (!raw) return INITIAL_FEEDBACK;
    const parsed = JSON.parse(raw) as FeedbackEntry[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_FEEDBACK;
  } catch {
    return INITIAL_FEEDBACK;
  }
}

function loadLanguage(): LanguageCode {
  try {
    const raw = localStorage.getItem(STORAGE_LANG_KEY) as LanguageCode | null;
    if (raw && LANGUAGES.some((l) => l.code === raw)) return raw;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>(loadLanguage);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [storyIndex, setStoryIndex] = useState(0);
  const [activeDetailItem, setActiveDetailItem] = useState<HeritageItem | null>(null);
  const [selectedMapItemId, setSelectedMapItemId] = useState<string | null>('hampi');
  const [user, setUser] = useState<UserSession | null>(loadUser);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [feedbackEntries, setFeedbackEntries] = useState<FeedbackEntry[]>(loadFeedback);
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  const t = UI_TEXT[language];

  useEffect(() => {
    const handler = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handler);
    return () => window.removeEventListener('gmp-quota-exceeded', handler);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LANG_KEY, language);
    } catch {
      // ignore storage errors
    }
  }, [language]);

  const handleAuthSuccess = (session: UserSession) => {
    setUser(session);
    setAuthModalOpen(false);
    try {
      localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(session));
    } catch {
      // ignore storage errors
    }
  };

  const handleSignOut = () => {
    setUser(null);
    try {
      localStorage.removeItem(STORAGE_USER_KEY);
    } catch {
      // ignore storage errors
    }
  };

  const handleAddFeedback = (entry: FeedbackEntry) => {
    setFeedbackEntries((prev) => {
      const updated = [entry, ...prev];
      try {
        localStorage.setItem(STORAGE_FEEDBACK_KEY, JSON.stringify(updated));
      } catch {
        // ignore quota limits for large photos
      }
      return updated;
    });
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HERITAGE_ITEMS.filter((item) => {
      const matchesCat =
        selectedCategory === 'all' || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.title[language].toLowerCase().includes(q) ||
        item.title.en.toLowerCase().includes(q) ||
        item.district.toLowerCase().includes(q) ||
        item.location[language].toLowerCase().includes(q) ||
        item.region.toLowerCase().includes(q) ||
        item.longDescription[language].toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery, language]);

  const categoryCounts = useMemo<Record<CategoryId, number>>(() => {
    const counts: Record<CategoryId, number> = {
      heritage: 0,
      monuments: 0,
      dance: 0,
      festivals: 0,
      paintings: 0,
    };
    for (const item of HERITAGE_ITEMS) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const featuredStoryItem = HERITAGE_ITEMS[storyIndex % HERITAGE_ITEMS.length];

  const handlePrevStory = () => {
    setStoryIndex((prev) => (prev - 1 + HERITAGE_ITEMS.length) % HERITAGE_ITEMS.length);
  };

  const handleNextStory = () => {
    setStoryIndex((prev) => (prev + 1) % HERITAGE_ITEMS.length);
  };

  const handleLocateOnMap = (item: HeritageItem) => {
    setActiveDetailItem(null);
    setSelectedMapItemId(item.id);
    setTimeout(() => {
      document.getElementById('atlas-map')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleOpenItem = (item: HeritageItem) => {
    const idx = HERITAGE_ITEMS.findIndex((i) => i.id === item.id);
    if (idx >= 0) setStoryIndex(idx);
    setActiveDetailItem(item);
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAF9F6] text-[#1C1917] flex flex-col">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm flex items-center justify-center gap-3">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
          <button
            type="button"
            aria-label="Dismiss notice"
            onClick={() => setQuotaExceeded(false)}
            className="text-amber-900 hover:text-amber-950 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <Header
        language={language}
        user={user}
        totalCount={HERITAGE_ITEMS.length}
        categoryCounts={categoryCounts}
        onSelectCategory={setSelectedCategory}
        onOpenAuth={() => setAuthModalOpen(true)}
        onSignOut={handleSignOut}
      />

      <LanguageBar language={language} onChange={setLanguage} />

      <main className="flex-1">
        {/* Editorial Hero with Prominent Top-Right 5-Line Storyteller */}
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Lead editorial visual + headline */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-medium text-[#8B5E34] tracking-widest uppercase">
                  {t.heroKicker}
                </p>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-[#1C1917] mt-3 text-balance">
                  {t.heroTitle}
                </h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#57534E]">
                  {t.heroSubtitle}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <a
                    href="#collection"
                    className="inline-flex items-center gap-2 bg-[#1E3A5F] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#162C49] transition-colors rounded-sm whitespace-nowrap"
                  >
                    <span>{t.exploreCollection}</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#atlas-map"
                    className="inline-flex items-center gap-2 border border-[#D6CEBE] bg-white px-5 py-2.5 text-sm font-medium text-[#1C1917] hover:bg-[#F2EFE9] transition-colors rounded-sm whitespace-nowrap"
                  >
                    <MapPin className="h-4 w-4 text-[#8B5E34]" />
                    <span>{t.viewOnMap}</span>
                  </a>
                </div>
              </div>

              <div
                onClick={() => handleOpenItem(featuredStoryItem)}
                className="group cursor-pointer border border-[#E5E0D8] bg-white"
              >
                <HeritageMedia
                  item={featuredStoryItem}
                  alt={featuredStoryItem.title[language]}
                  aspectClass="aspect-[16/9]"
                />
                <div className="flex items-center justify-between gap-4 px-4 py-2.5 text-xs text-[#57534E]">
                  <span className="font-serif italic truncate">
                    {featuredStoryItem.imageCaption}
                  </span>
                  <span className="text-[#1E3A5F] font-medium whitespace-nowrap shrink-0 group-hover:underline">
                    {t.fullMonograph}
                  </span>
                </div>
              </div>
            </div>

            {/* Top-Right Crisp 5-Line Storyteller */}
            <div className="lg:col-span-5">
              <StorytellerCard
                item={featuredStoryItem}
                language={language}
                onLanguageChange={setLanguage}
                onPrev={handlePrevStory}
                onNext={handleNextStory}
                onInspect={() => handleOpenItem(featuredStoryItem)}
              />
            </div>
          </div>

          {/* Quiet editorial summary ribbon below hero split */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-5 border-y border-[#E5E0D8] divide-y sm:divide-y-0 sm:divide-x divide-[#E5E0D8]">
            {(['heritage', 'monuments', 'dance', 'festivals', 'paintings'] as CategoryId[]).map(
              (cat) => {
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      document
                        .getElementById('collection')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="flex flex-col items-start px-5 py-4 text-left hover:bg-[#F3EFE8] transition-colors cursor-pointer"
                  >
                    <span className="font-serif text-2xl font-semibold text-[#1C1917] tabular-nums">
                      {String(categoryCounts[cat]).padStart(2, '0')}
                    </span>
                    <span className="text-xs text-[#57534E] mt-0.5">
                      {t.categories[cat]}
                    </span>
                  </button>
                );
              },
            )}
          </div>
        </section>

        {/* Curated Karnataka Catalog Grid */}
        <section
          id="collection"
          className="border-t border-[#E5E0D8] bg-white py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-8 border-b border-[#ECE7DE]">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#8B5E34] tracking-widest uppercase">
                  ArtifactAtlas Archive
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] mt-2 text-balance">
                  {t.catalogHeading}
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#57534E] leading-relaxed">
                  {t.catalogSubheading}
                </p>
              </div>

              <div className="relative w-full lg:w-72 shrink-0">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#78716C]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full border border-[#D6CEBE] bg-[#FAF9F6] pl-9 pr-3 py-2 text-sm text-[#1C1917] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F]"
                />
              </div>
            </div>

            {/* Category Segmented Filter Bar */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F2EFE9] rounded-sm">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className={`px-3.5 py-1.5 text-xs font-medium transition-colors rounded-sm whitespace-nowrap cursor-pointer ${
                    selectedCategory === 'all'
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
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3.5 py-1.5 text-xs font-medium transition-colors rounded-sm whitespace-nowrap cursor-pointer ${
                        selectedCategory === cat
                          ? 'bg-white text-[#1C1917] shadow-xs'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {t.categories[cat]}
                    </button>
                  ),
                )}
              </div>

              <p className="text-xs text-[#78716C] tabular-nums">
                {filteredItems.length} {t.entriesCountSuffix}
              </p>
            </div>

            {/* Catalog Cards */}
            {filteredItems.length === 0 ? (
              <div className="py-20 text-center border border-[#ECE7DE] mt-8 bg-[#FAF9F6]">
                <p className="text-sm text-[#57534E]">{t.noResults}</p>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
                {filteredItems.map((item) => (
                  <article
                    key={item.id}
                    onClick={() => handleOpenItem(item)}
                    className="group flex flex-col border border-[#E5E0D8] bg-[#FAF9F6] hover:border-[#C5BBA8] transition-colors cursor-pointer"
                  >
                    <HeritageMedia
                      item={item}
                      alt={item.title[language]}
                      aspectClass="aspect-[4/3]"
                    />

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center gap-2 text-xs text-[#78716C]">
                        <span>{t.categories[item.category]}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{item.district}</span>
                      </div>

                      <h3 className="font-serif text-2xl font-semibold text-[#1C1917] leading-snug mt-2 group-hover:text-[#1E3A5F] transition-colors">
                        {item.title[language]}
                      </h3>

                      <p className="mt-2 text-xs text-[#57534E] flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#8B5E34] shrink-0" />
                        <span className="truncate">{item.location[language]}</span>
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-[#44403C] line-clamp-3 flex-1">
                        {item.longDescription[language]}
                      </p>

                      <div className="mt-5 pt-3.5 border-t border-[#E5E0D8] flex items-center justify-between text-xs">
                        <span className="text-[#78716C] tabular-nums">
                          {item.era}
                        </span>
                        <span className="font-medium text-[#1E3A5F] group-hover:underline underline-offset-4 whitespace-nowrap">
                          {t.fullMonograph}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Interactive Google Maps Karnataka Atlas */}
        <KarnatakaAtlasMap
          items={HERITAGE_ITEMS}
          language={language}
          selectedItemId={selectedMapItemId}
          onSelectItemId={setSelectedMapItemId}
          onOpenDetail={handleOpenItem}
        />

        {/* Visitor Feedback & Photo Upload Wall */}
        <FeedbackSection
          items={HERITAGE_ITEMS}
          language={language}
          user={user}
          entries={feedbackEntries}
          onAddEntry={handleAddFeedback}
        />
      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-[#E5E0D8] bg-[#F2EFE9] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="font-serif text-xl font-semibold text-[#1C1917]">
              ArtifactAtlas
            </p>
            <p className="mt-1 text-xs text-[#57534E]">{t.footerTagline}</p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs text-[#57534E]">
            <a href="#collection" className="hover:text-[#1C1917] transition-colors">
              {t.explore}
            </a>
            <a href="#atlas-map" className="hover:text-[#1C1917] transition-colors">
              {t.atlas}
            </a>
            <a href="#feedback" className="hover:text-[#1C1917] transition-colors">
              {t.feedback}
            </a>
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="hover:text-[#1C1917] transition-colors cursor-pointer"
            >
              {user ? user.name : t.signIn}
            </button>
          </div>
        </div>
      </footer>

      {activeDetailItem && (
        <DetailModal
          item={activeDetailItem}
          language={language}
          onLanguageChange={setLanguage}
          onClose={() => setActiveDetailItem(null)}
          onLocateOnMap={handleLocateOnMap}
        />
      )}

      {authModalOpen && (
        <AuthModal
          language={language}
          onClose={() => setAuthModalOpen(false)}
          onSuccess={handleAuthSuccess}
        />
      )}
    </div>
  );
}
