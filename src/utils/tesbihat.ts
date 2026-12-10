import {
  DEFAULT_TESBIHAT,
  DHIKR_IDS,
  DhikrId,
  MAX_TARGET,
  TESBIHAT_GROUP_IDS,
  TesbihatGroupId,
  TesbihatItem,
} from '../data/tesbihat';

export type TesbihatGroups = Record<TesbihatGroupId, TesbihatItem[]>;

/** Kullanıcının yazdığı zikir (formdan gelen) */
export interface CustomDhikrInput {
  reading: string;
  arabic?: string;
  meaning?: string;
  target: number;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const optionalText = (value: unknown) =>
  typeof value === 'string' && value.trim() ? value.trim() : undefined;

export const clampTarget = (value: number) =>
  Math.min(MAX_TARGET, Math.max(1, Math.round(value) || 1));

function parseItem(value: unknown): TesbihatItem | null {
  if (!isRecord(value) || typeof value.target !== 'number') {
    return null;
  }
  const target = clampTarget(value.target);
  if (value.kind === 'default') {
    return DHIKR_IDS.includes(value.id as DhikrId)
      ? { kind: 'default', id: value.id as DhikrId, target }
      : null;
  }
  const reading = optionalText(value.reading);
  if (value.kind !== 'custom' || typeof value.id !== 'string' || !reading) {
    return null;
  }
  return {
    kind: 'custom',
    id: value.id,
    reading,
    arabic: optionalText(value.arabic),
    meaning: optionalText(value.meaning),
    target,
  };
}

/** Saklanan veriyi doğrular; hiç kaydedilmemiş grup varsayılanıyla gelir */
export function parseTesbihatGroups(value: unknown): TesbihatGroups {
  const saved = isRecord(value) ? value : {};
  const groups = {} as TesbihatGroups;
  for (const id of TESBIHAT_GROUP_IDS) {
    const list = saved[id];
    if (!Array.isArray(list)) {
      groups[id] = DEFAULT_TESBIHAT[id];
      continue;
    }
    const seen = new Set<string>();
    groups[id] = list
      .map(parseItem)
      .filter((x): x is TesbihatItem => x !== null)
      .filter(x => !seen.has(x.id) && Boolean(seen.add(x.id)));
  }
  return groups;
}

let lastId = 0;
/** Yeni kullanıcı zikri için benzersiz anahtar */
export function newCustomId(now = Date.now()) {
  lastId = Math.max(lastId + 1, now);
  return `custom-${lastId.toString(36)}`;
}

export function addCustomDhikr(
  groups: TesbihatGroups,
  group: TesbihatGroupId,
  input: CustomDhikrInput,
  id = newCustomId(),
): TesbihatGroups {
  const reading = input.reading.trim();
  if (!reading) {
    return groups;
  }
  const added: TesbihatItem = {
    kind: 'custom',
    id,
    reading,
    arabic: optionalText(input.arabic),
    meaning: optionalText(input.meaning),
    target: clampTarget(input.target),
  };
  return { ...groups, [group]: [...groups[group], added] };
}

/** Uygulamanın zikirlerinde yalnızca hedef sayı değişir */
export function updateDhikr(
  groups: TesbihatGroups,
  group: TesbihatGroupId,
  itemId: string,
  input: CustomDhikrInput,
): TesbihatGroups {
  return {
    ...groups,
    [group]: groups[group].map(x => {
      if (x.id !== itemId) {
        return x;
      }
      const target = clampTarget(input.target);
      if (x.kind === 'default') {
        return { ...x, target };
      }
      return {
        ...x,
        reading: input.reading.trim() || x.reading,
        arabic: optionalText(input.arabic),
        meaning: optionalText(input.meaning),
        target,
      };
    }),
  };
}

export function removeDhikr(
  groups: TesbihatGroups,
  group: TesbihatGroupId,
  itemId: string,
): TesbihatGroups {
  return { ...groups, [group]: groups[group].filter(x => x.id !== itemId) };
}

/** Grubu uygulamanın varsayılanına döndürür; kullanıcının eklediği zikirler korunur */
export function resetGroup(
  groups: TesbihatGroups,
  group: TesbihatGroupId,
): TesbihatGroups {
  const custom = groups[group].filter(x => x.kind === 'custom');
  return { ...groups, [group]: [...DEFAULT_TESBIHAT[group], ...custom] };
}

/** Uygulamanın zikirleri değiştirilmiş mi ("varsayılana dön" gösterilsin mi) */
export function isModified(groups: TesbihatGroups, group: TesbihatGroupId) {
  const defaults = groups[group].filter(x => x.kind === 'default');
  return JSON.stringify(defaults) !== JSON.stringify(DEFAULT_TESBIHAT[group]);
}
