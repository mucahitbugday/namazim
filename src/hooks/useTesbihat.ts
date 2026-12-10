import { useCallback, useEffect, useState } from 'react';
import { TesbihatGroupId } from '../data/tesbihat';
import { storage } from '../services/storage';
import {
  addCustomDhikr,
  CustomDhikrInput,
  removeDhikr,
  resetGroup,
  TesbihatGroups,
  updateDhikr,
} from '../utils/tesbihat';

/** Zikir grupları; her değişiklik cihaza kaydedilir */
export function useTesbihat() {
  // null: cihazdan henüz okunmadı
  const [groups, setGroups] = useState<TesbihatGroups | null>(null);

  useEffect(() => {
    let active = true;
    storage.loadTesbihat().then(saved => active && setGroups(saved));
    return () => {
      active = false;
    };
  }, []);

  const change = useCallback(
    (fn: (current: TesbihatGroups) => TesbihatGroups) =>
      setGroups(current => {
        if (!current) {
          return current;
        }
        const next = fn(current);
        storage.saveTesbihat(next);
        return next;
      }),
    [],
  );

  return {
    groups,
    add: (group: TesbihatGroupId, input: CustomDhikrInput) =>
      change(g => addCustomDhikr(g, group, input)),
    update: (group: TesbihatGroupId, id: string, input: CustomDhikrInput) =>
      change(g => updateDhikr(g, group, id, input)),
    remove: (group: TesbihatGroupId, id: string) =>
      change(g => removeDhikr(g, group, id)),
    reset: (group: TesbihatGroupId) => change(g => resetGroup(g, group)),
  };
}
