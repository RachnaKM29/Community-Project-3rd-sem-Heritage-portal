export type LanguageCode =
  | 'en'
  | 'kn'
  | 'hi'
  | 'mr'
  | 'gu'
  | 'ml'
  | 'pa'
  | 'ta'
  | 'te';

export type CategoryId = 'heritage' | 'monuments' | 'dance' | 'festivals' | 'paintings';

export interface LanguageOption {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  speechLocale: string;
  mapLanguage: string;
}

export interface HeritageItem {
  id: string;
  accessionNumber: string;
  category: CategoryId;
  era: string;
  district: string;
  region: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  image?: string;
  imageCaption: string;
  plateVariant?:
    | 'pattadakal'
    | 'shravanabelagola'
    | 'aihole'
    | 'golgumbaz'
    | 'chitradurga'
    | 'dollukunitha'
    | 'kamsale'
    | 'veeragase'
    | 'kambala'
    | 'karaga';
  bestSeason: string;
  highlights: Record<LanguageCode, string>;
  title: Record<LanguageCode, string>;
  location: Record<LanguageCode, string>;
  longDescription: Record<LanguageCode, string>;
  storyteller: Record<LanguageCode, [string, string, string, string, string]>;
}

export interface FeedbackEntry {
  id: string;
  authorName: string;
  authorRole?: string;
  itemId: string;
  rating: number;
  visitDate: string;
  comment: string;
  photos: string[];
  createdAt: string;
}

export interface UserSession {
  name: string;
  email: string;
  signedInAt: string;
}
