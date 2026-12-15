import React, {
  createContext,
  Fragment,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useAuth } from '../auth';
import { reloadDayLogs } from '../hooks/useDayLog';
import { storage } from '../services/storage';
import {
  BackupData,
  collectBackup,
  restoreBackup as writeBackupToDevice,
} from './backupData';
import {
  connectFirebase,
  disconnectFirebase,
  downloadBackup,
  isFirebaseConfigured,
  uploadBackup,
} from './cloudBackup';

/** Veri değiştikten sonra yedeklemeden önce beklenen süre (art arda değişiklikler tek yüklemede birleşir) */
export const BACKUP_DEBOUNCE_MS = 3000;

/**
 * guest: giriş yok (yedekleme kapalı); notConfigured: Firebase henüz
 * ayarlanmadı; awaitingChoice: bu cihazda ilk girişte bulutta yedek bulundu,
 * kullanıcının seçimi bekleniyor.
 */
export type BackupStatus =
  | 'guest'
  | 'notConfigured'
  | 'connecting'
  | 'awaitingChoice'
  | 'syncing'
  | 'idle'
  | 'error';

export type RestoreResult = 'restored' | 'noBackup' | 'failed';

interface BackupContextValue {
  status: BackupStatus;
  lastBackupAt: string | null;
  /** Bu cihazda ilk girişte bulunan bulut yedeği (kullanıcıya sorulacak) */
  pendingRestore: BackupData | null;
  backupNow: () => Promise<void>;
  restoreFromCloud: () => Promise<RestoreResult>;
  /** Bulunan yedek için kullanıcının seçimi */
  resolvePendingRestore: (choice: 'restore' | 'keepLocal') => Promise<void>;
}

const BackupContext = createContext<BackupContextValue | null>(null);

/**
 * Google ile giriş yapılmışsa cihazdaki verileri Firebase Firestore'a tek bir
 * JSON belgesi olarak yedekler. Misafir kullanıcıda hiçbir şey yapmaz.
 */
export function BackupProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [status, setStatus] = useState<BackupStatus>('guest');
  const [lastBackupAt, setLastBackupAt] = useState<string | null>(null);
  const [pendingRestore, setPendingRestore] = useState<BackupData | null>(
    null,
  );
  /** Yedek geri yüklenince artar; uygulama ağacı yeniden kurulup veriler cihazdan okunur */
  const [generation, setGeneration] = useState(0);

  /** Otomatik yedeklemenin açık olduğu Firebase kullanıcısı */
  const uidRef = useRef<string | null>(null);
  const emailRef = useRef<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const runningRef = useRef(false);
  const againRef = useRef(false);
  const hadUserRef = useRef(false);

  const runBackup = useCallback(async () => {
    const uid = uidRef.current;
    if (!uid) {
      return;
    }
    if (runningRef.current) {
      againRef.current = true;
      return;
    }
    runningRef.current = true;
    setStatus('syncing');
    try {
      const backup = await collectBackup(uid, emailRef.current);
      await uploadBackup(backup);
      await storage.saveBackupMeta({
        userId: uid,
        lastBackupAt: backup.updatedAt,
      });
      if (uidRef.current === uid) {
        setLastBackupAt(backup.updatedAt);
        setStatus('idle');
      }
    } catch {
      if (uidRef.current === uid) {
        setStatus('error');
      }
    } finally {
      runningRef.current = false;
    }
    if (againRef.current) {
      againRef.current = false;
      await runBackup();
    }
  }, []);

  /** Yedeği cihaza yazar ve uygulamayı yeni verilerle yeniden kurar */
  const applyBackup = useCallback(async (uid: string, backup: BackupData) => {
    await writeBackupToDevice(backup);
    await storage.saveBackupMeta({
      userId: uid,
      lastBackupAt: backup.updatedAt || null,
    });
    uidRef.current = uid;
    setLastBackupAt(backup.updatedAt || null);
    setStatus('idle');
    reloadDayLogs();
    setGeneration(g => g + 1);
  }, []);

  // Giriş durumuna göre bulut bağlantısı
  useEffect(() => {
    let active = true;
    uidRef.current = null;
    emailRef.current = user?.email ?? null;
    setPendingRestore(null);
    setLastBackupAt(null);

    if (!user) {
      setStatus('guest');
      if (hadUserRef.current) {
        disconnectFirebase().catch(() => {});
      }
      hadUserRef.current = false;
      return;
    }
    hadUserRef.current = true;
    if (!isFirebaseConfigured()) {
      setStatus('notConfigured');
      return;
    }

    setStatus('connecting');
    (async () => {
      try {
        const uid = await connectFirebase(user.email);
        if (!active) {
          return;
        }
        if (!uid) {
          setStatus('notConfigured');
          return;
        }
        const meta = await storage.loadBackupMeta();
        if (!active) {
          return;
        }
        if (meta?.userId === uid) {
          // Bu cihaz bu hesapla zaten eşleşmiş: yerel veriler güncel kabul edilir
          uidRef.current = uid;
          setLastBackupAt(meta.lastBackupAt);
          await runBackup();
          return;
        }
        const remote = await downloadBackup(uid);
        if (!active) {
          return;
        }
        if (remote) {
          // Yeni cihaz / başka hesap: buluttaki yedeğin üzerine yazmadan önce sor
          setPendingRestore({ ...remote, userId: uid });
          setStatus('awaitingChoice');
          return;
        }
        uidRef.current = uid;
        await runBackup();
      } catch {
        if (active) {
          setStatus('error');
        }
      }
    })();

    return () => {
      active = false;
    };
  }, [user, runBackup]);

  // Yedeğe giren veriler değişince gecikmeli yedekleme
  useEffect(() => {
    const unsubscribe = storage.onBackedUpDataChange(() => {
      if (!uidRef.current) {
        return;
      }
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => {
        timerRef.current = null;
        runBackup();
      }, BACKUP_DEBOUNCE_MS);
    });
    return () => {
      unsubscribe();
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [runBackup]);

  const resolvePendingRestore = useCallback(
    async (choice: 'restore' | 'keepLocal') => {
      const pending = pendingRestore;
      if (!pending) {
        return;
      }
      setPendingRestore(null);
      try {
        if (choice === 'restore') {
          await applyBackup(pending.userId, pending);
        } else {
          uidRef.current = pending.userId;
          await runBackup();
        }
      } catch {
        setStatus('error');
      }
    },
    [pendingRestore, applyBackup, runBackup],
  );

  const restoreFromCloud = useCallback(async (): Promise<RestoreResult> => {
    const uid = uidRef.current;
    if (!uid) {
      return 'failed';
    }
    try {
      const remote = await downloadBackup(uid);
      if (!remote) {
        return 'noBackup';
      }
      await applyBackup(uid, remote);
      return 'restored';
    } catch {
      return 'failed';
    }
  }, [applyBackup]);

  const value = useMemo<BackupContextValue>(
    () => ({
      status,
      lastBackupAt,
      pendingRestore,
      backupNow: runBackup,
      restoreFromCloud,
      resolvePendingRestore,
    }),
    [
      status,
      lastBackupAt,
      pendingRestore,
      runBackup,
      restoreFromCloud,
      resolvePendingRestore,
    ],
  );

  return (
    <BackupContext.Provider value={value}>
      <Fragment key={generation}>{children}</Fragment>
    </BackupContext.Provider>
  );
}

export function useBackup(): BackupContextValue {
  const context = useContext(BackupContext);
  if (!context) {
    throw new Error('useBackup must be used inside <BackupProvider>');
  }
  return context;
}
