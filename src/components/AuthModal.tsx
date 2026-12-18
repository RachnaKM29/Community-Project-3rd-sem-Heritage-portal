import { FormEvent, useState } from 'react';
import { X } from 'lucide-react';
import { LanguageCode, UserSession } from '../types/heritage';
import { UI_TEXT } from '../data/languages';

interface AuthModalProps {
  language: LanguageCode;
  onClose: () => void;
  onSuccess: (session: UserSession) => void;
}

export function AuthModal({ language, onClose, onSuccess }: AuthModalProps) {
  const t = UI_TEXT[language];
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim() || 'visitor@artifactatlas.in';
    const derivedName =
      name.trim() ||
      (trimmedEmail.includes('@') ? trimmedEmail.split('@')[0] : trimmedEmail) ||
      'Karnataka Traveler';

    onSuccess({
      name: derivedName,
      email: trimmedEmail,
      signedInAt: new Date().toISOString(),
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={mode === 'login' ? t.loginTab : t.signupTab}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/50 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#FAF9F6] border border-[#D6CEBE] p-7 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-serif text-2xl font-semibold text-[#1C1917]">
              ArtifactAtlas
            </p>
            <p className="mt-1 text-xs text-[#57534E]">{t.authNote}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeLabel}
            className="inline-flex h-8 w-8 items-center justify-center border border-[#D6CEBE] bg-white text-[#57534E] hover:text-[#1C1917] rounded-sm cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Mode toggle */}
        <div className="mt-6 grid grid-cols-2 gap-1 bg-[#EAE5DC] p-1 rounded-sm">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
              mode === 'login'
                ? 'bg-white text-[#1C1917] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            {t.loginTab}
          </button>
          <button
            type="button"
            onClick={() => setMode('signup')}
            className={`py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
              mode === 'signup'
                ? 'bg-white text-[#1C1917] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            {t.signupTab}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {mode === 'signup' && (
            <div>
              <label
                htmlFor="auth-name"
                className="block text-xs font-medium text-[#44403C] mb-1.5"
              >
                {t.displayNameLabel}
              </label>
              <input
                id="auth-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Kavya Rao"
                className="w-full border border-[#D6CEBE] bg-white px-3.5 py-2.5 text-sm text-[#1C1917] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F]"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="auth-email"
              className="block text-xs font-medium text-[#44403C] mb-1.5"
            >
              {t.emailOrUsername}
            </label>
            <input
              id="auth-email"
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter any email or username"
              className="w-full border border-[#D6CEBE] bg-white px-3.5 py-2.5 text-sm text-[#1C1917] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F]"
            />
          </div>

          <div>
            <label
              htmlFor="auth-password"
              className="block text-xs font-medium text-[#44403C] mb-1.5"
            >
              {t.passwordLabel}
            </label>
            <input
              id="auth-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter any value"
              className="w-full border border-[#D6CEBE] bg-white px-3.5 py-2.5 text-sm text-[#1C1917] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F]"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#1E3A5F] py-2.5 text-sm font-medium text-white hover:bg-[#162C49] transition-colors rounded-sm cursor-pointer"
          >
            {t.continueBtn}
          </button>
        </form>
      </div>
    </div>
  );
}
