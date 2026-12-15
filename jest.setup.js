/* global jest */
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest'),
);

jest.mock('@react-native-community/geolocation', () => ({
  setRNConfiguration: jest.fn(),
  getCurrentPosition: jest.fn((success, error) =>
    error({ code: 2, message: 'mock: position unavailable' }),
  ),
}));

jest.mock('react-native-notify-kit', () =>
  require('react-native-notify-kit/jest-mock'),
);

// Firebase testlerde ayarlanmamış kabul edilir (bulut yedekleme kapalı);
// yedekleme testleri bu taklitleri kendi içinde yeniden tanımlar.
jest.mock('@react-native-firebase/app', () => ({
  getApps: jest.fn(() => []),
}));

jest.mock('@react-native-firebase/auth', () => ({
  getAuth: jest.fn(() => ({ currentUser: null })),
  GoogleAuthProvider: { credential: jest.fn(() => ({})) },
  signInWithCredential: jest.fn(),
  signOut: jest.fn(() => Promise.resolve()),
}));

jest.mock('@react-native-firebase/firestore', () => ({
  getFirestore: jest.fn(() => ({})),
  doc: jest.fn((_db, ...path) => ({ path: path.join('/') })),
  getDoc: jest.fn(),
  setDoc: jest.fn(() => Promise.resolve()),
}));

// Güncelleme bilgisi: sunucuda değer yok (Firebase de ayarlı değil);
// güncelleme testleri değerleri kendi içinde verir.
jest.mock('@react-native-firebase/remote-config', () => ({
  getRemoteConfig: jest.fn(() => ({})),
  fetchAndActivate: jest.fn(() => Promise.resolve(true)),
  getString: jest.fn(() => ''),
}));

// Namaz rehberi sesleri: dosyalar "telefonda yok" kabul edilir, indirme ve çalma
// hemen başarılı olur. Ses testleri bu taklitleri kendi içinde değiştirebilir.
jest.mock('@dr.pogodin/react-native-fs', () => ({
  DocumentDirectoryPath: '/docs',
  exists: jest.fn(() => Promise.resolve(false)),
  mkdir: jest.fn(() => Promise.resolve()),
  moveFile: jest.fn(() => Promise.resolve()),
  unlink: jest.fn(() => Promise.resolve()),
  downloadFile: jest.fn(() => ({
    jobId: 1,
    promise: Promise.resolve({ jobId: 1, statusCode: 200, bytesWritten: 1 }),
  })),
}));

jest.mock('react-native-sound', () => {
  class Sound {
    static setCategory = jest.fn();
    static instances = [];
    constructor(path, _base, onLoad) {
      this.path = path;
      Sound.instances.push(this);
      setTimeout(() => onLoad && onLoad(null), 0);
    }
    play = jest.fn(onEnd => setTimeout(() => onEnd && onEnd(true), 0));
    stop = jest.fn();
    release = jest.fn();
  }
  return { __esModule: true, default: Sound };
});
