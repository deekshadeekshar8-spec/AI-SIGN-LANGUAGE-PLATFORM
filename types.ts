
export interface SignCard {
  letter: string;
  description: string;
  videoUrl?: string;
  imageUrl: string;
}

export interface NavItem {
  label: string;
  path: string;
}

export enum RecognitionStatus {
  IDLE = 'IDLE',
  PROCESSING = 'PROCESSING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export type LanguageCode = 
  | 'en' | 'hi' | 'bn' | 'te' | 'mr' | 'ta' | 'ur' | 'gu' | 'kn' | 'or' 
  | 'pa' | 'ml' | 'as' | 'mai' | 'sat' | 'ks' | 'ne' | 'sd' | 'doi' 
  | 'kok' | 'mni' | 'brx' | 'sa' | 'raj' | 'bho' | 'har';

export interface Language {
  code: LanguageCode;
  name: string;
  nativeName: string;
}
