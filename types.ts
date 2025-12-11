export enum BibleTranslation {
  NIV = 'NIV',
  GW = 'GW',
  NLT = 'NLT',
  KJV = 'KJV',
  NKJV = 'NKJV',
  AMP = 'AMP',
  AMPC = 'AMPC',
  MSG = 'MSG'
}

export interface ScriptureResponse {
  reference: string;
  translation: string;
  text: string;
  commentary?: string;
}

export interface NameMeaningResponse {
  name: string;
  meaning: string;
  scripturalReferences: string[];
}

export interface DailyChapterResponse {
  book: string;
  chapter: number;
  summary: string;
  keyVerses: string;
}

export interface Testimony {
  id: string;
  name: string;
  content: string;
  image: string | null; // Data URL or placeholder
  date: string;
}

export type LoadingState = 'idle' | 'loading' | 'success' | 'error';