/**
 * Namazım
 *
 * @format
 */

import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { HomeScreen } from './src/screens';
import { SettingsProvider } from './src/settings';

function App() {
  return (
    <SafeAreaProvider>
      <SettingsProvider>
        <HomeScreen />
      </SettingsProvider>
    </SafeAreaProvider>
  );
}

export default App;
