import React from 'react';
import { Alert, Text } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApps } from '@react-native-firebase/app';
import { signInWithCredential } from '@react-native-firebase/auth';
import { getDoc, setDoc } from '@react-native-firebase/firestore';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { AuthProvider } from '../src/auth';
import {
  BACKUP_DEBOUNCE_MS,
  BackupProvider,
  BackupRestorePrompt,
  collectBackup,
  parseBackup,
  useBackup,
} from '../src/backup';
import { storage } from '../src/services/storage';
import { SettingsProvider, useSettings } from '../src/settings';

jest.setTimeout(20000);

jest.mock('@react-native-google-signin/google-signin', () => ({
  GoogleSignin: {
    configure: jest.fn(),
    hasPlayServices: jest.fn().mockResolvedValue(true),
    signIn: jest.fn(),
    signInSilently: jest.fn(),
    signOut: jest.fn().mockResolvedValue(null),
    getTokens: jest.fn(),
  },
  statusCodes: {},
  isErrorWithCode: () => false,
}));

const googleUser = {
  user: {
    id: 'g1',
    name: 'Ahmet',
    email: 'ahmet@example.com',
    photo: null,
    familyName: null,
    givenName: null,
  },
  scopes: [],
  idToken: 'token',
  serverAuthCode: null,
};

const flush = () => ReactTestRenderer.act(async () => {});

/** Sağlayıcıların durumunu ekrana yazan küçük test bileşeni */
function Probe() {
  const { status } = useBackup();
  const { settings } = useSettings();
  return <Text>{`${status}|${settings.language}`}</Text>;
}

const renderApp = async () => {
  let tree!: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(async () => {
    tree = ReactTestRenderer.create(
      <AuthProvider>
        <BackupProvider>
          <SettingsProvider>
            <Probe />
            <BackupRestorePrompt />
          </SettingsProvider>
        </BackupProvider>
      </AuthProvider>,
    );
  });
  await flush();
  mounted.push(tree);
  return tree;
};

/** Her testten sonra kapatılır; yoksa sonraki testlerdeki değişikliklere tepki verirler */
const mounted: ReactTestRenderer.ReactTestRenderer[] = [];
afterEach(async () => {
  await ReactTestRenderer.act(async () => {
    mounted.splice(0).forEach(tree => tree.unmount());
  });
});

const probeText = (tree: ReactTestRenderer.ReactTestRenderer) =>
  tree.root.findByType(Text).props.children as string;

beforeEach(async () => {
  await AsyncStorage.clear();
  jest.clearAllMocks();
  // Firebase ayarlanmış ve Google oturumu açık
  jest.mocked(getApps).mockReturnValue([{} as never]);
  jest
    .mocked(GoogleSignin.signInSilently)
    .mockResolvedValue({ type: 'success', data: googleUser });
  jest
    .mocked(GoogleSignin.getTokens)
    .mockResolvedValue({ idToken: 'token', accessToken: 'access' });
  jest
    .mocked(signInWithCredential)
    .mockResolvedValue({ user: { uid: 'u1' } } as never);
  jest.mocked(getDoc).mockResolvedValue({
    exists: () => false,
    data: () => undefined,
  } as never);
});

test('backup is a single JSON document with English keys', async () => {
  await storage.saveDayLog('prayers', { '2026-12-15': ['fajr', 'dhuhr'] });
  const backup = await collectBackup('u1', 'ahmet@example.com');
  expect(Object.keys(backup).sort()).toEqual(
    [
      'appVersion',
      'email',
      'fastingTracker',
      'missedPrayers',
      'places',
      'prayerTracker',
      'schemaVersion',
      'settings',
      'tesbihat',
      'updatedAt',
      'userId',
    ].sort(),
  );
  expect(backup.userId).toBe('u1');
  expect(backup.missedPrayers).toEqual([]);
  expect(backup.prayerTracker).toEqual({ '2026-12-15': ['fajr', 'dhuhr'] });
  // JSON'a çevrilip geri okunduğunda aynı kalır
  expect(parseBackup(JSON.parse(JSON.stringify(backup)))).toEqual(backup);
  expect(parseBackup({ foo: 1 })).toBeNull();
});

test('signed-in user without a cloud backup uploads one document, then backs up changes', async () => {
  const tree = await renderApp();
  expect(probeText(tree)).toBe('idle|system');
  expect(setDoc).toHaveBeenCalledTimes(1);
  const [ref, data] = jest.mocked(setDoc).mock.calls[0];
  expect(ref).toEqual({ path: 'userBackups/u1' });
  expect(data).toMatchObject({ userId: 'u1', missedPrayers: [] });
  expect(await storage.loadBackupMeta()).toMatchObject({ userId: 'u1' });

  // Yedeğe giren veri değişince gecikmeli olarak yeniden yedeklenir
  await storage.saveDayLog('fasting', { '2026-12-15': ['fast'] });
  await ReactTestRenderer.act(
    () => new Promise(resolve => setTimeout(resolve, BACKUP_DEBOUNCE_MS + 300)),
  );
  await flush();
  expect(setDoc).toHaveBeenCalledTimes(2);
  expect(jest.mocked(setDoc).mock.calls[1][1]).toMatchObject({
    fastingTracker: { '2026-12-15': ['fast'] },
  });
});

test('guest users are never backed up', async () => {
  jest
    .mocked(GoogleSignin.signInSilently)
    .mockResolvedValue({ type: 'noSavedCredentialFound', data: null });
  const tree = await renderApp();
  expect(probeText(tree)).toBe('guest|system');
  await storage.saveDayLog('fasting', { '2026-12-15': ['fast'] });
  await flush();
  expect(signInWithCredential).not.toHaveBeenCalled();
  expect(setDoc).not.toHaveBeenCalled();
});

test('without Firebase setup, backup stays off', async () => {
  jest.mocked(getApps).mockReturnValue([]);
  const tree = await renderApp();
  expect(probeText(tree)).toBe('notConfigured|system');
  expect(setDoc).not.toHaveBeenCalled();
});

test('on a new device an existing cloud backup is offered and can be restored', async () => {
  const cloud = await collectBackup('u1', 'ahmet@example.com');
  cloud.settings.language = 'en';
  cloud.prayerTracker = { '2026-12-01': ['isha'] };
  jest.mocked(getDoc).mockResolvedValue({
    exists: () => true,
    data: () => JSON.parse(JSON.stringify(cloud)),
  } as never);
  const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});

  const tree = await renderApp();
  expect(probeText(tree)).toBe('awaitingChoice|system');
  // Kullanıcı seçim yapmadan buluttaki yedeğin üzerine yazılmaz
  expect(setDoc).not.toHaveBeenCalled();
  expect(alert).toHaveBeenCalledWith(
    'Bulut yedeği bulundu',
    expect.any(String),
    expect.any(Array),
    { cancelable: false },
  );

  const buttons = alert.mock.calls[0][2]!;
  await ReactTestRenderer.act(async () => {
    await buttons.find(b => b.text === 'Geri yükle')!.onPress!();
  });
  await flush();

  expect(probeText(tree)).toBe('idle|en');
  expect(await storage.loadDayLog('prayers', ['isha'])).toEqual({
    '2026-12-01': ['isha'],
  });
  expect(await storage.loadBackupMeta()).toMatchObject({ userId: 'u1' });
  alert.mockRestore();
});

test('choosing to keep this device’s data overwrites the cloud backup', async () => {
  const cloud = await collectBackup('u1', 'ahmet@example.com');
  jest.mocked(getDoc).mockResolvedValue({
    exists: () => true,
    data: () => JSON.parse(JSON.stringify(cloud)),
  } as never);
  const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => {});

  const tree = await renderApp();
  const buttons = alert.mock.calls[0][2]!;
  await ReactTestRenderer.act(async () => {
    await buttons.find(b => b.text === 'Bu cihazdakini kullan')!.onPress!();
  });
  await flush();

  expect(probeText(tree)).toBe('idle|system');
  expect(setDoc).toHaveBeenCalledTimes(1);
  alert.mockRestore();
});
