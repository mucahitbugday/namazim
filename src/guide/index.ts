import { Language } from '../i18n';
import { EN_GUIDE } from './content/en';
import { TR_GUIDE } from './content/tr';
import { GuideContent } from './types';

export * from './types';
export * from './recitations';

const GUIDES: Record<Language, GuideContent> = { tr: TR_GUIDE, en: EN_GUIDE };

/** Seçili dildeki namaz rehberi içeriği */
export const getGuide = (language: Language): GuideContent => GUIDES[language];
export * from './postureShapes';
export * from './postureText';
export * from './prayers';
export * from './prayerText';
