import { useEffect } from 'react';
import { Alert } from 'react-native';
import { useSettings } from '../settings';
import { useBackup } from './BackupProvider';
import { formatBackupTime } from './formatBackupTime';

/**
 * Bu cihazda ilk kez giriş yapıldığında bulutta yedek varsa sorar:
 * yedek geri yüklensin mi, yoksa bu cihazdaki veriler mi kullanılsın?
 */
export function BackupRestorePrompt() {
  const { t, language } = useSettings();
  const { pendingRestore, resolvePendingRestore } = useBackup();

  useEffect(() => {
    if (!pendingRestore) {
      return;
    }
    Alert.alert(
      t.backup.foundTitle,
      t.backup.foundMessage(
        formatBackupTime(pendingRestore.updatedAt, language),
      ),
      [
        {
          text: t.backup.keepLocal,
          onPress: () => resolvePendingRestore('keepLocal'),
        },
        {
          text: t.backup.restoreAction,
          onPress: () => resolvePendingRestore('restore'),
        },
      ],
      { cancelable: false },
    );
  }, [pendingRestore, resolvePendingRestore, t, language]);

  return null;
}
