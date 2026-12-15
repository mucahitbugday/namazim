import { useEffect, useSyncExternalStore } from 'react';
import {
  getDownloadState,
  getPlayerState,
  refreshDownloadState,
  subscribeDownload,
  subscribePlayer,
} from '../services/guideAudio';

/** Rehberde hangi kaydın çaldığı / hazırlandığı */
export function useGuidePlayer() {
  return useSyncExternalStore(subscribePlayer, getPlayerState);
}

/** Seslerin telefona indirilme durumu */
export function useGuideDownload() {
  const state = useSyncExternalStore(subscribeDownload, getDownloadState);
  useEffect(() => {
    refreshDownloadState().catch(() => {});
  }, []);
  return state;
}
