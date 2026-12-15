import React from 'react';
import { Text } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { AuthProvider } from '../src/auth';
import { BackupProvider } from '../src/backup';
import { SettingsScreen } from '../src/screens';
import { SettingsProvider } from '../src/settings';

jest.setTimeout(20000);

jest.mock(
  'react-native-safe-area-context',
  () => require('react-native-safe-area-context/jest/mock').default,
);

jest.mock('@react-native-google-signin/google-signin', () => ({
  GoogleSignin: {
    configure: jest.fn(),
    hasPlayServices: jest.fn().mockResolvedValue(true),
    signIn: jest.fn(),
    signInSilently: jest.fn(),
    signOut: jest.fn().mockResolvedValue(null),
  },
  statusCodes: {
    SIGN_IN_CANCELLED: 'SIGN_IN_CANCELLED',
    IN_PROGRESS: 'IN_PROGRESS',
    PLAY_SERVICES_NOT_AVAILABLE: 'PLAY_SERVICES_NOT_AVAILABLE',
  },
  isErrorWithCode: (e: unknown) =>
    typeof e === 'object' && e !== null && 'code' in e,
}));

const textOf = (tree: ReactTestRenderer.ReactTestRenderer) =>
  tree.root
    .findAllByType(Text)
    .map(node => [node.props.children].flat().join(''))
    .join('\n');

const renderSettings = async () => {
  let tree!: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(async () => {
    tree = ReactTestRenderer.create(
      <SafeAreaProvider>
        <AuthProvider>
          <BackupProvider>
            <SettingsProvider>
              <SettingsScreen
                visible
                onClose={jest.fn()}
                notificationStatus={{
                  permission: 'granted',
                  exactAlarms: true,
                }}
                onOpenPermissionSettings={jest.fn()}
              />
            </SettingsProvider>
          </BackupProvider>
        </AuthProvider>
      </SafeAreaProvider>,
    );
  });
  return tree;
};

const press = (tree: ReactTestRenderer.ReactTestRenderer, label: string) =>
  ReactTestRenderer.act(async () => {
    await tree.root
      .find(
        node =>
          typeof node.props.onPress === 'function' &&
          (node.props.accessibilityLabel === label ||
            node.findAllByType(Text).some(t => t.props.children === label)),
      )
      .props.onPress();
  });

beforeEach(() => {
  jest
    .mocked(GoogleSignin.signInSilently)
    .mockResolvedValue({ type: 'noSavedCredentialFound', data: null });
  jest.mocked(GoogleSignin.signIn).mockResolvedValue({
    type: 'success',
    data: {
      user: {
        id: '1',
        name: 'Ahmet Yılmaz',
        email: 'ahmet@example.com',
        photo: null,
        familyName: 'Yılmaz',
        givenName: 'Ahmet',
      },
      scopes: [],
      idToken: null,
      serverAuthCode: null,
    },
  });
});

test('settings is a full screen page with an account section; guests can sign in with Google', async () => {
  const tree = await renderSettings();

  let text = textOf(tree);
  expect(text).toContain('Ayarlar');
  expect(text).toContain('Misafir kullanıcı');
  expect(text).toContain('Google ile giriş yap');
  // Misafir kullanıcı diğer ayarları kullanabilir
  expect(text).toContain('Uygulama dili');
  expect(text).toContain('Bildirimler');

  await press(tree, 'Google ile giriş yap');
  text = textOf(tree);
  expect(text).toContain('Ahmet Yılmaz');
  expect(text).toContain('ahmet@example.com');
  expect(text).not.toContain('Misafir kullanıcı');

  await press(tree, 'Çıkış yap');
  expect(GoogleSignin.signOut).toHaveBeenCalled();
  text = textOf(tree);
  expect(text).toContain('Misafir kullanıcı');
});

test('a previous Google session is restored on start', async () => {
  jest.mocked(GoogleSignin.signInSilently).mockResolvedValue({
    type: 'success',
    data: {
      user: {
        id: '2',
        name: null,
        email: 'kayitli@example.com',
        photo: null,
        familyName: null,
        givenName: null,
      },
      scopes: [],
      idToken: null,
      serverAuthCode: null,
    },
  });
  const tree = await renderSettings();
  const text = textOf(tree);
  expect(text).toContain('kayitli@example.com');
  expect(text).toContain('Çıkış yap');
  // Firebase henüz ayarlanmadığında yedekleme kapalı olduğu söylenir
  expect(text).toContain('Bulut yedekleme henüz ayarlanmadı.');
  expect(text).not.toContain('Google ile giriş yap');
});
