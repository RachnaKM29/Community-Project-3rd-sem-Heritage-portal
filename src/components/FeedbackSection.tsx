import { ChangeEvent, FormEvent, useRef, useState } from 'react';
import { Camera, Star, X } from 'lucide-react';
import { FeedbackEntry, HeritageItem, LanguageCode, UserSession } from '../types/heritage';
import { UI_TEXT } from '../data/languages';

interface FeedbackSectionProps {
  items: HeritageItem[];
  language: LanguageCode;
  user: UserSession | null;
  entries: FeedbackEntry[];
  onAddEntry: (entry: FeedbackEntry) => void;
}

export function FeedbackSection({
  items,
  language,
  user,
  entries,
  onAddEntry,
}: FeedbackSectionProps) {
  const t = UI_TEXT[language];
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [authorName, setAuthorName] = useState(user?.name ?? '');
  const [itemId, setItemId] = useState(items[0]?.id ?? 'hampi');
  const [rating, setRating] = useState(5);
  const [visitDate, setVisitDate] = useState(new Date().toISOString().slice(0, 10));
  const [comment, setComment] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [submittedMsg, setSubmittedMsg] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState<string | null>(null);

  const effectiveName = authorName || user?.name || '';

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []).slice(0, 4);
    files.forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setPhotos((prev) => [...prev.slice(0, 3), reader.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    const newEntry: FeedbackEntry = {
      id: `fb-${Date.now()}`,
      authorName: effectiveName.trim() || 'Karnataka Visitor',
      authorRole: user ? user.email : 'Traveler',
      itemId,
      rating,
      visitDate,
      comment: comment.trim(),
      photos,
      createdAt: new Date().toISOString(),
    };

    onAddEntry(newEntry);
    setComment('');
    setPhotos([]);
    setRating(5);
    setSubmittedMsg(true);
    setTimeout(() => setSubmittedMsg(false), 4000);
  };

  const getItemTitle = (id: string) =>
    items.find((i) => i.id === id)?.title[language] ?? 'Karnataka';

  return (
    <section
      id="feedback"
      className="border-t border-[#E5E0D8] bg-[#FAF9F6] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl pb-8 border-b border-[#E5E0D8]">
          <p className="text-xs font-medium text-[#8B5E34] tracking-widest uppercase">
            {t.feedback}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] mt-2 text-balance">
            {t.feedbackHeading}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#57534E] leading-relaxed">
            {t.feedbackSubheading}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Submission Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-5 border border-[#DDD6C9] bg-white p-6 sm:p-7 space-y-5"
          >
            <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
              {t.shareExperience}
            </h3>

            <div>
              <label
                htmlFor="fb-name"
                className="block text-xs font-medium text-[#44403C] mb-1.5"
              >
                {t.yourName}
              </label>
              <input
                id="fb-name"
                type="text"
                value={effectiveName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="e.g. Siddharth Hegde"
                className="w-full border border-[#D6CEBE] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1917] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="fb-place"
                  className="block text-xs font-medium text-[#44403C] mb-1.5"
                >
                  {t.selectPlace}
                </label>
                <select
                  id="fb-place"
                  value={itemId}
                  onChange={(e) => setItemId(e.target.value)}
                  className="w-full border border-[#D6CEBE] bg-[#FAF9F6] px-3 py-2.5 text-sm text-[#1C1917] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] cursor-pointer"
                >
                  {items.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.title[language]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="fb-date"
                  className="block text-xs font-medium text-[#44403C] mb-1.5"
                >
                  {t.visitDateLabel}
                </label>
                <input
                  id="fb-date"
                  type="date"
                  value={visitDate}
                  onChange={(e) => setVisitDate(e.target.value)}
                  className="w-full border border-[#D6CEBE] bg-[#FAF9F6] px-3 py-2.5 text-sm text-[#1C1917] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] tabular-nums"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-[#44403C] mb-1.5">
                {t.ratingLabel}
              </span>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    aria-label={`${star} star rating`}
                    onClick={() => setRating(star)}
                    className="p-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] rounded-xs"
                  >
                    <Star
                      className={`h-5 w-5 ${
                        star <= rating
                          ? 'fill-[#8B5E34] text-[#8B5E34]'
                          : 'text-[#D6CEBE]'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="fb-comment"
                className="block text-xs font-medium text-[#44403C] mb-1.5"
              >
                {t.experienceLabel}
              </label>
              <textarea
                id="fb-comment"
                rows={4}
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Describe what stood out during your visit..."
                className="w-full border border-[#D6CEBE] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1C1917] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A5F] resize-none"
              />
            </div>

            {/* Real photo upload */}
            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handlePhotoUpload}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 border border-dashed border-[#B8AEA0] bg-[#FAF9F6] px-4 py-2.5 text-xs font-medium text-[#44403C] hover:border-[#1E3A5F] hover:text-[#1C1917] transition-colors rounded-sm cursor-pointer w-full justify-center"
              >
                <Camera className="h-4 w-4 text-[#8B5E34]" />
                <span>{t.addPhotos}</span>
              </button>

              {photos.length > 0 && (
                <div className="mt-3 grid grid-cols-4 gap-2">
                  {photos.map((src, idx) => (
                    <div key={idx} className="relative aspect-square overflow-hidden border border-[#E5E0D8]">
                      <img
                        src={src}
                        alt={`Upload preview ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                      <button
                        type="button"
                        aria-label="Remove photo"
                        onClick={() =>
                          setPhotos((prev) => prev.filter((_, i) => i !== idx))
                        }
                        className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center bg-[#1C1917]/75 text-white rounded-xs cursor-pointer"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-[#1E3A5F] py-2.5 text-sm font-medium text-white hover:bg-[#162C49] transition-colors rounded-sm cursor-pointer"
            >
              {t.submitFeedback}
            </button>

            {submittedMsg && (
              <p className="text-xs font-medium text-[#2D5A3D] pt-1">
                {t.feedbackSuccess}
              </p>
            )}
          </form>

          {/* Published Visitor Chronicles */}
          <div className="lg:col-span-7 divide-y divide-[#E5E0D8] border-t border-b border-[#E5E0D8]">
            {entries.map((entry) => (
              <article key={entry.id} className="py-7 first:pt-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h4 className="font-serif text-xl font-semibold text-[#1C1917]">
                      {getItemTitle(entry.itemId)}
                    </h4>
                    <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-[#78716C]">
                      <span className="font-medium text-[#44403C]">
                        {entry.authorName}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{entry.visitDate}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5" aria-label={`${entry.rating} out of 5 stars`}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-3.5 w-3.5 ${
                          star <= entry.rating
                            ? 'fill-[#8B5E34] text-[#8B5E34]'
                            : 'text-[#D6CEBE]'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#292524] max-w-prose">
                  {entry.comment}
                </p>

                {entry.photos.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-3">
                    {entry.photos.map((photo, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setLightboxPhoto(photo)}
                        className="group relative h-28 w-36 overflow-hidden border border-[#E5E0D8] bg-[#ECE8E0] cursor-pointer"
                      >
                        <img
                          src={photo}
                          alt={`${getItemTitle(entry.itemId)} visitor photo ${idx + 1}`}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/80 p-4"
        >
          <button
            type="button"
            aria-label={t.closeLabel}
            onClick={() => setLightboxPhoto(null)}
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center bg-white text-[#1C1917] rounded-sm cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={lightboxPhoto}
            alt="Visitor photograph enlarged"
            className="max-h-[85vh] max-w-[90vw] object-contain border border-white/20"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
