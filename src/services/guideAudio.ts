import {
  DocumentDirectoryPath,
  downloadFile,
  exists,
  mkdir,
  moveFile,
  unlink,
} from '@dr.pogodin/react-native-fs';
import Sound from 'react-native-sound';
import { RECITATIONS, RecitationId } from '../guide/recitations';

/**
 * Namaz rehberinin sesleri: her dosya internetten yalnızca bir kez indirilir,
 * telefonda saklanır ve sonraki dinlemelerde telefondan çalınır.
 */

const AUDIO_DIR = `${DocumentDirectoryPath}/guide-audio`;

/** Adresten dosya adı: everyayah.com/data/Alafasy_128kbps/001001.mp3 → everyayah.com_data_..._001001.mp3 */
const fileNameOf = (url: string) =>
  url.replace(/^https?:\/\//, '').replace(/[^a-zA-Z0-9.]+/g, '_');

export const localPathOf = (url: string) => `${AUDIO_DIR}/${fileNameOf(url)}`;

/** Rehberdeki tüm ses dosyaları (tekrarsız) */
export const ALL_AUDIO_URLS: string[] = Array.from(
  new Set(Object.values(RECITATIONS).flatMap(r => r.audio)),
);

export const hasAudio = (id: RecitationId) => RECITATIONS[id].audio.length > 0;

let dirReady: Promise<void> | null = null;
const ensureDir = () => {
  dirReady ??= exists(AUDIO_DIR).then(found =>
    found ? undefined : mkdir(AUDIO_DIR),
  );
  return dirReady.catch(error => {
    dirReady = null;
    throw error;
  });
};

const inFlight = new Map<string, Promise<void>>();

/** Dosya telefonda yoksa indirir (yarım kalan indirme kalıcı dosya bırakmaz) */
function ensureFile(url: string): Promise<void> {
  const running = inFlight.get(url);
  if (running) {
    return running;
  }
  const task = (async () => {
    const target = localPathOf(url);
    if (await exists(target)) {
      return;
    }
    await ensureDir();
    const temp = `${target}.part`;
    try {
      const result = await downloadFile({ fromUrl: url, toFile: temp }).promise;
      if (result.statusCode < 200 || result.statusCode >= 300) {
        throw new Error(`HTTP ${result.statusCode}`);
      }
      await moveFile(temp, target);
    } catch (error) {
      await unlink(temp).catch(() => {});
      throw error;
    }
  })().finally(() => inFlight.delete(url));
  inFlight.set(url, task);
  return task;
}

const ensureRecitation = async (id: RecitationId) => {
  for (const url of RECITATIONS[id].audio) {
    await ensureFile(url);
  }
};

// ---------------------------------------------------------------------------
// Toplu indirme durumu
// ---------------------------------------------------------------------------

export interface DownloadState {
  status: 'unknown' | 'partial' | 'downloading' | 'done' | 'error';
  done: number;
  total: number;
}

let downloadState: DownloadState = {
  status: 'unknown',
  done: 0,
  total: ALL_AUDIO_URLS.length,
};
const downloadListeners = new Set<() => void>();
const setDownloadState = (next: DownloadState) => {
  downloadState = next;
  downloadListeners.forEach(listener => listener());
};

export const getDownloadState = () => downloadState;
export const subscribeDownload = (listener: () => void) => {
  downloadListeners.add(listener);
  return () => {
    downloadListeners.delete(listener);
  };
};

/** Telefonda kaç dosyanın hazır olduğunu sayar */
export async function refreshDownloadState(): Promise<void> {
  if (downloadState.status === 'downloading') {
    return;
  }
  const found = await Promise.all(
    ALL_AUDIO_URLS.map(url => exists(localPathOf(url)).catch(() => false)),
  );
  const done = found.filter(Boolean).length;
  setDownloadState({
    status: done === ALL_AUDIO_URLS.length ? 'done' : 'partial',
    done,
    total: ALL_AUDIO_URLS.length,
  });
}

/** Tüm sesleri bir kez indirir; daha önce inenler atlanır */
export async function downloadAllAudio(): Promise<void> {
  if (downloadState.status === 'downloading') {
    return;
  }
  const total = ALL_AUDIO_URLS.length;
  let done = 0;
  let failed = false;
  setDownloadState({ status: 'downloading', done, total });
  // Aynı anda birkaç dosya indirilir
  const queue = [...ALL_AUDIO_URLS];
  const worker = async () => {
    for (let url = queue.shift(); url; url = queue.shift()) {
      try {
        await ensureFile(url);
        done += 1;
      } catch {
        failed = true;
      }
      setDownloadState({ status: 'downloading', done, total });
    }
  };
  await Promise.all([worker(), worker(), worker(), worker()]);
  setDownloadState({ status: failed ? 'error' : 'done', done, total });
}

// ---------------------------------------------------------------------------
// Çalma
// ---------------------------------------------------------------------------

export interface PlayerState {
  /** Çalınan ya da hazırlanan kayıt */
  id: RecitationId | null;
  status: 'idle' | 'loading' | 'playing' | 'error';
}

let playerState: PlayerState = { id: null, status: 'idle' };
const playerListeners = new Set<() => void>();
const setPlayerState = (next: PlayerState) => {
  playerState = next;
  playerListeners.forEach(listener => listener());
};

export const getPlayerState = () => playerState;
export const subscribePlayer = (listener: () => void) => {
  playerListeners.add(listener);
  return () => {
    playerListeners.delete(listener);
  };
};

let soundCategorySet = false;
let current: Sound | null = null;
/** Her yeni çalma isteğinde artar; eski istekler kendini durdurur */
let playToken = 0;

const releaseCurrent = () => {
  if (current) {
    current.stop();
    current.release();
    current = null;
  }
};

const loadSound = (path: string) =>
  new Promise<Sound>((resolve, reject) => {
    const sound = new Sound(path, '', error =>
      error ? reject(error) : resolve(sound),
    );
  });

const playToEnd = (sound: Sound) =>
  new Promise<boolean>(resolve => sound.play(success => resolve(success)));

/** Kaydı (gerekirse önce indirip) baştan sona çalar; başka kayıt çalıyorsa durdurur */
export async function playRecitation(id: RecitationId): Promise<void> {
  const token = ++playToken;
  releaseCurrent();
  if (!hasAudio(id)) {
    setPlayerState({ id: null, status: 'idle' });
    return;
  }
  if (!soundCategorySet) {
    Sound.setCategory('Playback');
    soundCategorySet = true;
  }
  setPlayerState({ id, status: 'loading' });
  try {
    await ensureRecitation(id);
    if (token !== playToken) {
      return;
    }
    if (downloadState.status !== 'downloading') {
      refreshDownloadState().catch(() => {});
    }
    setPlayerState({ id, status: 'playing' });
    for (const url of RECITATIONS[id].audio) {
      const sound = await loadSound(localPathOf(url));
      if (token !== playToken) {
        sound.release();
        return;
      }
      current = sound;
      await playToEnd(sound);
      if (token !== playToken) {
        return;
      }
      releaseCurrent();
    }
    setPlayerState({ id: null, status: 'idle' });
  } catch {
    if (token === playToken) {
      releaseCurrent();
      setPlayerState({ id, status: 'error' });
    }
  }
}

export function stopPlayback(): void {
  playToken += 1;
  releaseCurrent();
  setPlayerState({ id: null, status: 'idle' });
}
