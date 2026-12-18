import { Globe } from 'lucide-react';
import { LanguageCode } from '../types/heritage';
import { LANGUAGES } from '../data/languages';

interface LanguageBarProps {
  language: LanguageCode;
  onChange: (lang: LanguageCode) => void;
}

export function LanguageBar({ language, onChange }: LanguageBarProps) {
  return (
    <div className="border-b border-[#E5E0D8] bg-[#F4F1EA]">
      <div className="mx-auto flex max-w-7xl items-center gap-3 overflow-x-auto no-scrollbar px-4 py-2.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-1.5 text-xs text-[#57534E] whitespace-nowrap shrink-0 pr-2 border-r border-[#DCD6CA]">
          <Globe className="h-3.5 w-3.5 text-[#8B5E34]" />
          <span className="font-medium">Language</span>
        </div>
        <div className="flex items-center gap-1" role="tablist" aria-label="Language toggle">
          {LANGUAGES.map((lang) => {
            const active = lang.code === language;
            return (
              <button
                key={lang.code}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChange(lang.code)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 rounded-sm cursor-pointer ${
                  active
                    ? 'bg-[#1E3A5F] text-white'
                    : 'text-[#44403C] hover:bg-[#E7E2D8] hover:text-[#1C1917]'
                }`}
              >
                {lang.nativeName}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
