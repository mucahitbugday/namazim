import { getApps } from '@react-native-firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithCredential,
  signOut,
} from '@react-native-firebase/auth';
import {
  doc,
  getDoc,
  getFirestore,
  setDoc,
} from '@react-native-firebase/firestore';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { BackupData, parseBackup } from './backupData';

/** Yedeklerin tutulduğu koleksiyon: her kullanıcı için tek belge */
export const BACKUP_COLLECTION = 'userBackups';

/**
 * Firebase projesi uygulamaya bağlanmış mı? (Android'de google-services.json
 * ve Google Services Gradle eklentisi eklenene kadar false döner.)
 */
export function isFirebaseConfigured(): boolean {
  try {
    return getApps().length > 0;
  } catch {
    return false;
  }
}

/**
 * Google ile giriş yapmış kullanıcıyı Firebase Authentication'a da bağlar ve
 * Firebase kullanıcı kimliğini (uid) döner. Google idToken alınamazsa (web
 * istemci kimliği tanımlı değilse) null döner.
 */
export async function connectFirebase(email: string): Promise<string | null> {
  const auth = getAuth();
  if (auth.currentUser && auth.currentUser.email === email) {
    return auth.currentUser.uid;
  }
  let idToken: string | null = null;
  try {
    ({ idToken } = await GoogleSignin.getTokens());
  } catch {
    return null;
  }
  if (!idToken) {
    return null;
  }
  const result = await signInWithCredential(
    auth,
    GoogleAuthProvider.credential(idToken),
  );
  return result.user.uid;
}

export async function disconnectFirebase(): Promise<void> {
  if (!isFirebaseConfigured()) {
    return;
  }
  const auth = getAuth();
  if (auth.currentUser) {
    await signOut(auth);
  }
}

const backupRef = (userId: string) =>
  doc(getFirestore(), BACKUP_COLLECTION, userId);

/** Yedeği tek belge olarak yazar (önceki yedeğin tamamen yerine geçer) */
export async function uploadBackup(backup: BackupData): Promise<void> {
  await setDoc(backupRef(backup.userId), backup);
}

/** Kullanıcının buluttaki yedeği; yoksa null */
export async function downloadBackup(
  userId: string,
): Promise<BackupData | null> {
  const snapshot = await getDoc(backupRef(userId));
  return snapshot.exists() ? parseBackup(snapshot.data()) : null;
}
