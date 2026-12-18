import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Loader2, Volume2, VolumeX } from 'lucide-react';
import { HeritageItem, LanguageCode } from '../types/heritage';
import { LANGUAGES, UI_TEXT } from '../data/languages';

interface StorytellerCardProps {
  item: HeritageItem;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onPrev?: () => void;
  onNext?: () => void;
  onInspect?: () => void;
  compact?: boolean;
}

// Module-level cache of synthesized audio URLs keyed by `${language}:${text}`
const clientAudioUrlCache = new Map<string, string>();

export function StorytellerCard({
  item,
  language,
  onLanguageChange,
  onPrev,
  onNext,
  onInspect,
  compact = false,
}: StorytellerCardProps) {
  const t = UI_TEXT[language];
  const lines = item.storyteller[language];
  const [speaking, setSpeaking] = useState(false);
  const [loadingAudio, setLoadingAudio] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const stopAllAudio = () => {
    abortRef.current?.abort();
    abortRef.current = null;

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    setLoadingAudio(false);
    setSpeaking(false);
  };

  useEffect(() => {
    setAudioError(null);
    return () => {
      stopAllAudio();
    };
  }, [item.id, language]);

  const tryBrowserFallback = (fullText: string): boolean => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return false;
    }
    const langMeta = LANGUAGES.find((l) => l.code === language);
    const targetLocale = langMeta?.speechLocale ?? 'en-IN';
    const targetPrefix = targetLocale.split('-')[0].toLowerCase();
    const voices = window.speechSynthesis.getVoices();
    const matchingVoice = voices.find(
      (v) =>
        v.lang.toLowerCase() === targetLocale.toLowerCase() ||
        v.lang.toLowerCase().startsWith(targetPrefix),
    );

    if (!matchingVoice && targetPrefix !== 'en') {
      return false;
    }

    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.lang = matchingVoice?.lang ?? targetLocale;
    if (matchingVoice) utterance.voice = matchingVoice;
    utterance.rate = 0.95;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
    return true;
  };

  const playBlobUrl = async (url: string) => {
    const audio = new Audio(url);
    audioRef.current = audio;
    audio.onended = () => {
      setSpeaking(false);
      audioRef.current = null;
    };
    audio.onerror = () => {
      setSpeaking(false);
      audioRef.current = null;
      setAudioError('Unable to play the audio clip in this browser.');
    };
    await audio.play();
    setSpeaking(true);
  };

  const handleToggleSpeech = async () => {
    if (speaking || loadingAudio) {
      stopAllAudio();
      return;
    }

    setAudioError(null);
    const fullText = lines.join(' ');
    const cacheKey = `${language}:${fullText}`;
    const cachedUrl = clientAudioUrlCache.get(cacheKey);

    if (cachedUrl) {
      try {
        await playBlobUrl(cachedUrl);
      } catch {
        setAudioError('Audio playback was blocked by the browser.');
      }
      return;
    }

    setLoadingAudio(true);
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: fullText, language }),
        signal: controller.signal,
      });

      const payload = (await response.json().catch(() => ({}))) as {
        audioBase64?: string;
        mimeType?: string;
        error?: string;
      };

      if (!response.ok || !payload.audioBase64) {
        throw new Error(payload.error || 'Voice service failed.');
      }

      const binary = atob(payload.audioBase64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i += 1) {
        bytes[i] = binary.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: payload.mimeType || 'audio/wav' });
      const blobUrl = URL.createObjectURL(blob);
      clientAudioUrlCache.set(cacheKey, blobUrl);

      setLoadingAudio(false);
      await playBlobUrl(blobUrl);
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return;
      }
      setLoadingAudio(false);
      const usedFallback = tryBrowserFallback(fullText);
      if (!usedFallback) {
        const message =
          err instanceof Error ? err.message : 'Voice playback is unavailable for this language right now.';
        setAudioError(message);
      }
    } finally {
      abortRef.current = null;
    }
  };

  return (
    <aside
      aria-label={t.storytellerHeading}
      className={`border border-[#DDD6C9] bg-white ${compact ? 'p-5' : 'p-6 sm:p-7'} flex flex-col justify-between h-full`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#ECE7DE]">
          <div>
            <p className="text-[11px] font-medium text-[#8B5E34] tracking-wider uppercase">
              {t.storytellerHeading}
            </p>
            <p className="text-xs text-[#78716C] mt-0.5">{t.storytellerSubtitle}</p>
          </div>

          <select
            aria-label="Storyteller language"
            value={language}
            onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
            className="border border-[#D6CEBE] bg-[#FAF9F6] px-2.5 py-1.5 text-xs font-medium text-[#1C1917] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] cursor-pointer"
          >
            {LANGUAGES.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.nativeName} ({lang.englishName})
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] leading-snug">
              {item.title[language]}
            </h3>
            <span className="text-[11px] text-[#78716C] tabular-nums shrink-0">
              {item.accessionNumber}
            </span>
          </div>
          <p className="text-xs text-[#57534E] mt-1">{item.location[language]}</p>
        </div>

        {/* Exact 5 crisp lines */}
        <ol className="mt-5 space-y-2.5">
          {lines.map((line, index) => (
            <li key={index} className="flex gap-3 text-sm leading-relaxed text-[#292524]">
              <span className="text-[11px] text-[#8B5E34] font-medium tabular-nums pt-1 shrink-0 w-4">
                0{index + 1}
              </span>
              <span>{line}</span>
            </li>
          ))}
        </ol>

        {audioError && (
          <p className="mt-4 text-xs text-[#8B3A2B] border border-[#E8CEC8] bg-[#FDF5F3] px-3 py-2 rounded-sm">
            {audioError}
          </p>
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-[#ECE7DE] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleToggleSpeech}
            className="inline-flex items-center gap-1.5 border border-[#D6CEBE] px-3 py-1.5 text-xs font-medium text-[#1C1917] hover:bg-[#F2EFE9] transition-colors rounded-sm cursor-pointer whitespace-nowrap"
          >
            {loadingAudio ? (
              <Loader2 className="h-3.5 w-3.5 text-[#1E3A5F] animate-spin" />
            ) : speaking ? (
              <VolumeX className="h-3.5 w-3.5 text-[#8B3A2B]" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-[#1E3A5F]" />
            )}
            <span>{loadingAudio ? 'Loading…' : speaking ? t.stopReading : t.readAloud}</span>
          </button>

          {onInspect && (
            <button
              type="button"
              onClick={onInspect}
              className="text-xs font-medium text-[#1E3A5F] hover:underline underline-offset-4 px-1 py-1.5 cursor-pointer whitespace-nowrap"
            >
              {t.fullMonograph}
            </button>
          )}
        </div>

        {(onPrev || onNext) && (
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onPrev}
              aria-label={t.prevStory}
              className="inline-flex h-8 w-8 items-center justify-center border border-[#D6CEBE] text-[#44403C] hover:bg-[#F2EFE9] hover:text-[#1C1917] transition-colors rounded-sm cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label={t.nextStory}
              className="inline-flex h-8 w-8 items-center justify-center border border-[#D6CEBE] text-[#44403C] hover:bg-[#F2EFE9] hover:text-[#1C1917] transition-colors rounded-sm cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
