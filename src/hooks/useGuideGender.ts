import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useSyncExternalStore } from 'react';
import { Gender } from '../guide';

/**
 * Namaz rehberinde hareketlerin kadın mı erkek mi için gösterileceği.
 * Seçim telefonda saklanır (buluta yedeklenmez).
 */

const KEY = '@namazim/guideGender';

let gender: Gender = 'male';
let loaded = false;
const listeners = new Set<() => void>();

const notify = () => listeners.forEach(listener => listener());

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export function setGuideGender(next: Gender): void {
  gender = next;
  loaded = true;
  notify();
  AsyncStorage.setItem(KEY, next).catch(() => {});
}

export function useGuideGender(): [Gender, (next: Gender) => void] {
  const value = useSyncExternalStore(subscribe, () => gender);
  useEffect(() => {
    if (loaded) {
      return;
    }
    loaded = true;
    AsyncStorage.getItem(KEY)
      .then(saved => {
        if (saved === 'male' || saved === 'female') {
          gender = saved;
          notify();
        }
      })
      .catch(() => {});
  }, []);
  return [value, setGuideGender];
}
