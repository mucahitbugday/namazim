import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  GoogleSignin,
  isErrorWithCode,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import { GOOGLE_WEB_CLIENT_ID } from '../constants/app';

/** Google ile giriş yapmış kullanıcının profil bilgileri */
export interface AuthUser {
  id: string;
  name: string | null;
  email: string;
  photo: string | null;
}

/** Son giriş denemesinin sonucu (ayarlar ekranında mesaj göstermek için) */
export type SignInError = 'playServices' | 'failed' | null;

interface AuthContextValue {
  /** Giriş yapılmamışsa null: kullanıcı misafir olarak devam eder */
  user: AuthUser | null;
  isGuest: boolean;
  /** Açılışta önceki oturum kontrol edilirken false */
  ready: boolean;
  busy: boolean;
  error: SignInError;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const toAuthUser = ({ user }: { user: AuthUser }): AuthUser => ({
  id: user.id,
  name: user.name,
  email: user.email,
  photo: user.photo,
});

/**
 * Google ile giriş. Giriş zorunlu değildir: oturum yokken uygulama
 * misafir kullanıcı olarak eksiksiz çalışır, veriler cihazda kalır.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<SignInError>(null);

  useEffect(() => {
    let active = true;
    GoogleSignin.configure(
      GOOGLE_WEB_CLIENT_ID ? { webClientId: GOOGLE_WEB_CLIENT_ID } : {},
    );
    // Daha önce giriş yapılmışsa oturumu sessizce geri yükle
    GoogleSignin.signInSilently()
      .then(response => {
        if (active && response.type === 'success') {
          setUser(toAuthUser(response.data));
        }
      })
      .catch(() => {
        // Sessiz giriş başarısızsa misafir olarak devam edilir
      })
      .finally(() => {
        if (active) {
          setReady(true);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const signIn = useCallback(async () => {
    setBusy(true);
    setError(null);
    try {
      await GoogleSignin.hasPlayServices({
        showPlayServicesUpdateDialog: true,
      });
      const response = await GoogleSignin.signIn();
      if (response.type === 'success') {
        setUser(toAuthUser(response.data));
      }
    } catch (e) {
      if (isErrorWithCode(e)) {
        if (
          e.code === statusCodes.SIGN_IN_CANCELLED ||
          e.code === statusCodes.IN_PROGRESS
        ) {
          return;
        }
        if (e.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
          setError('playServices');
          return;
        }
      }
      setError('failed');
    } finally {
      setBusy(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    setBusy(true);
    setError(null);
    try {
      await GoogleSignin.signOut();
    } catch {
      // Yerel oturum yine de kapatılır
    } finally {
      setUser(null);
      setBusy(false);
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isGuest: user === null,
      ready,
      busy,
      error,
      signIn,
      signOut,
    }),
    [user, ready, busy, error, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside <AuthProvider>');
  }
  return context;
}
