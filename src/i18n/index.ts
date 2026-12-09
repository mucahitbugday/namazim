import { en } from './translations/en';
import { tr } from './translations/tr';
import { Language, Translations } from './types';

export const TRANSLATIONS: Record<Language, Translations> = { tr, en };

export * from './types';
export * from './deviceLanguage';
