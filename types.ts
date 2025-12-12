export type ViewState = 'library' | 'reader' | 'editor';

export enum Theme {
  LIGHT = 'light',
  DARK = 'dark',
  PAPER = 'paper'
}

export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  content: string;
  createdAt: number;
  readTimeMinutes: number;
}

export interface ReaderSettings {
  theme: Theme;
  fontSize: number;
  fontFamily: 'serif' | 'sans';
}