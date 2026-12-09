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
