import { DHIKRS, TesbihatItem } from '../../data/tesbihat';
import { Translations } from '../../i18n';

/** Bir zikrin ekranda gösterilen metinleri */
export function dhikrText(item: TesbihatItem, t: Translations) {
  if (item.kind === 'custom') {
    return {
      reading: item.reading,
      arabic: item.arabic,
      meaning: item.meaning,
    };
  }
  const dhikr = DHIKRS[item.id];
  return {
    reading: dhikr.reading,
    arabic: dhikr.arabic,
    meaning: t.tesbihat.meanings[item.id],
  };
}

/** Çiplerde gösterilen kısa ad: ilk iki kelime */
export function shortName(reading: string) {
  const words = reading.replace(/[.,]/g, '').split(/\s+/);
  return words.length > 2 ? `${words.slice(0, 2).join(' ')}…` : words.join(' ');
}
