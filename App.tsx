/**
 * Namazım
 *
 * @format
 */

import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/auth';
import { BackupProvider, BackupRestorePrompt } from './src/backup';
import { HomeScreen } from './src/screens';
import { SettingsProvider } from './src/settings';

function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        {/* Yedek geri yüklenince içindeki her şey yeniden kurulup veriler cihazdan okunur */}
        <BackupProvider>
          <SettingsProvider>
            <HomeScreen />
            <BackupRestorePrompt />
          </SettingsProvider>
        </BackupProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

export default App;
