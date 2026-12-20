import { useEffect, useRef, useState } from 'react';
import { ChevronDown, LogOut, User } from 'lucide-react';
import { CategoryId, LanguageCode, UserSession } from '../types/heritage';
import { UI_TEXT } from '../data/languages';

interface HeaderProps {
  language: LanguageCode;
  user: UserSession | null;
  totalCount: number;
  categoryCounts: Record<CategoryId, number>;
  onSelectCategory: (category: CategoryId | 'all') => void;
  onOpenAuth: () => void;
  onSignOut: () => void;
}

export function Header({
  language,
  user,
  totalCount,
  categoryCounts,
  onSelectCategory,
  onOpenAuth,
  onSignOut,
}: HeaderProps) {
  const t = UI_TEXT[language];
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) {
        setAccountOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleNavCategory = (cat: CategoryId | 'all') => {
    onSelectCategory(cat);
    setDropdownOpen(false);
    document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E0D8] bg-[#FAF9F6]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single wordmark text element */}
        <a
          href="#top"
          className="font-serif text-2xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F]"
        >
          ArtifactAtlas
        </a>

        {/* Zone 2: Concise single-line navigation links with Explore dropdown */}
        <nav className="flex items-center gap-5 sm:gap-7 text-sm font-medium text-[#57534E]">
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((o) => !o)}
              aria-expanded={dropdownOpen}
              className="flex items-center gap-1 py-1 hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] rounded-sm"
            >
              <span>{t.explore}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {dropdownOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-2 w-56 border border-[#E5E0D8] bg-white py-1.5 shadow-lg rounded-sm z-50"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleNavCategory('all')}
                  className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm text-[#1C1917] hover:bg-[#F2EFE9] transition-colors cursor-pointer"
                >
                  <span>{t.allEntries}</span>
                  <span className="text-xs text-[#78716C] tabular-nums">{totalCount}</span>
                </button>
                <div className="my-1 border-t border-[#F0ECE4]" />
                {(['heritage', 'monuments', 'dance', 'festivals', 'paintings'] as CategoryId[]).map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      role="menuitem"
                      onClick={() => handleNavCategory(cat)}
                      className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm text-[#44403C] hover:bg-[#F2EFE9] hover:text-[#1C1917] transition-colors cursor-pointer"
                    >
                      <span>{t.categories[cat]}</span>
                      <span className="text-xs text-[#78716C] tabular-nums">
                        {categoryCounts[cat]}
                      </span>
                    </button>
                  ),
                )}
              </div>
            )}
          </div>

          <a
            href="#atlas-map"
            className="hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4"
          >
            {t.atlas}
          </a>

          <a
            href="#feedback"
            className="hidden sm:inline-block hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4"
          >
            {t.feedback}
          </a>
        </nav>

        {/* Zone 3: Single primary action (Sign In or User Account) */}
        <div className="flex items-center shrink-0" ref={accountRef}>
          {user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setAccountOpen((o) => !o)}
                className="flex items-center gap-2 border border-[#D6CEBE] bg-white px-3.5 py-2 text-xs font-medium text-[#1C1917] hover:bg-[#F2EFE9] transition-colors whitespace-nowrap shrink-0 rounded-sm cursor-pointer"
              >
                <User className="h-3.5 w-3.5 text-[#1E3A5F]" />
                <span className="max-w-[110px] truncate">{user.name}</span>
              </button>
              {accountOpen && (
                <div className="absolute right-0 top-full mt-2 w-52 border border-[#E5E0D8] bg-white py-2 shadow-lg rounded-sm z-50">
                  <div className="px-4 pb-2 border-b border-[#F0ECE4]">
                    <p className="text-xs text-[#78716C]">{t.signedInAs}</p>
                    <p className="text-sm font-medium text-[#1C1917] truncate">{user.name}</p>
                    <p className="text-xs text-[#78716C] truncate">{user.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setAccountOpen(false);
                      onSignOut();
                    }}
                    className="flex w-full items-center gap-2 px-4 py-2 text-left text-xs font-medium text-[#8B3A2B] hover:bg-[#F2EFE9] transition-colors cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>{t.signOut}</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="bg-[#1E3A5F] px-4 py-2 text-xs font-medium text-white hover:bg-[#162C49] transition-colors whitespace-nowrap shrink-0 rounded-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] focus-visible:ring-offset-2"
            >
              {t.signIn}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
