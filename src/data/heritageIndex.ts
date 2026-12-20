import { FeedbackEntry, HeritageItem } from '../types/heritage';
import { HERITAGE_DANCES_AND_FESTIVALS } from './heritageArts';
import { HERITAGE_MORE_FESTIVALS } from './heritageFestivals';
import { HERITAGE_ADDITIONS } from './heritageMore';
import { HERITAGE_ADDITIONS_TWO } from './heritageMoreTwo';
import { HERITAGE_PAINTINGS } from './heritagePaintings';
import { HERITAGE_SITES_AND_MONUMENTS } from './heritageSites';

export const HERITAGE_ITEMS: HeritageItem[] = [
  ...HERITAGE_SITES_AND_MONUMENTS,
  ...HERITAGE_DANCES_AND_FESTIVALS,
  ...HERITAGE_ADDITIONS,
  ...HERITAGE_MORE_FESTIVALS,
  ...HERITAGE_ADDITIONS_TWO,
  ...HERITAGE_PAINTINGS,
];

export const INITIAL_FEEDBACK: FeedbackEntry[] = [
  {
    id: 'fb-hampi-1',
    authorName: 'Ananya Kulkarni',
    authorRole: 'Bengaluru',
    itemId: 'hampi',
    rating: 5,
    visitDate: '2026-11-12',
    comment: 'Arrived at the Vittala Temple right after sunrise before the crowds. The craftsmanship on the Stone Chariot wheels and the silence across the granite courtyard felt unforgettable.',
    photos: ['/src/assets/images/hampi_vittala_chariot_1797609380811.jpg'],
    createdAt: '2026-11-14T09:15:00.000Z',
  },
  {
    id: 'fb-yakshagana-2',
    authorName: 'Rohan Shetty',
    authorRole: 'Mangaluru',
    itemId: 'yakshagana',
    rating: 5,
    visitDate: '2026-10-28',
    comment: 'Watched an open-air temple performance near Udupi until 3 AM. Seeing the oil lamps catch the gold headdress while the chande drums thundered was pure magic.',
    photos: ['/src/assets/images/yakshagana_karnataka_dance_1797609384204.jpg'],
    createdAt: '2026-10-30T18:40:00.000Z',
  },
  {
    id: 'fb-badami-3',
    authorName: 'Meera Deshmukh',
    authorRole: 'Pune',
    itemId: 'badami-caves',
    rating: 5,
    visitDate: '2026-09-19',
    comment: 'Climbing the red sandstone caves above Agastya Lake in early morning mist was the highlight of our North Karnataka trip. Definitely pair it with Pattadakal and Aihole.',
    photos: ['/src/assets/images/badami_rock_caves_1797609381284.jpg'],
    createdAt: '2026-09-21T11:05:00.000Z',
  },
];
