import { Translations } from '../i18n/types';
import { ReligiousEvent } from './religiousDays';

/** "Ramazan Bayramı 2. gün" / "Mevlid Kandili" */
export function eventName(event: ReligiousEvent, t: Translations): string {
  const name = t.religious.names[event.id];
  return event.feastDay ? t.religious.feastDay(name, event.feastDay) : name;
}
