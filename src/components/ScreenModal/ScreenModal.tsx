import React, { ReactNode } from 'react';
import { Modal, Pressable, StatusBar, StyleSheet, Text, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { colors, spacing, typography } from '../../theme';
import { ChevronIcon } from '../icons';

interface ScreenModalProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  backLabel: string;
  /** Yalnızca ekran açıkken çağrılır, böylece kapalı ekranlar iş yapmaz */
  children: () => ReactNode;
}

/** Tam ekran açılan sayfa: koyu üst bant, geri butonu ve başlık */
export function ScreenModal({ visible, onClose, ...rest }: ScreenModalProps) {
  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaProvider>
        {visible && <ScreenContent onClose={onClose} {...rest} />}
      </SafeAreaProvider>
    </Modal>
  );
}

function ScreenContent({
  onClose,
  title,
  subtitle,
  backLabel,
  children,
}: Omit<ScreenModalProps, 'visible'>) {
  const insets = useSafeAreaInsets();
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={[styles.header, { paddingTop: insets.top + spacing.sm }]}>
        <Pressable
          onPress={onClose}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel={backLabel}
          style={styles.side}
        >
          <ChevronIcon direction="left" size={22} />
        </Pressable>
        <View style={styles.titleBlock}>
          <Text style={styles.title} accessibilityRole="header">
            {title}
          </Text>
          {subtitle ? (
            <Text style={styles.subtitle} numberOfLines={1}>
              {subtitle}
            </Text>
          ) : null}
        </View>
        <View style={styles.side} />
      </View>
      <View style={[styles.body, { paddingBottom: insets.bottom }]}>
        {children()}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.header,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
  side: {
    width: 32,
  },
  titleBlock: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    ...typography.heading,
    fontSize: 18,
    color: colors.white,
  },
  subtitle: {
    ...typography.small,
    color: 'rgba(255,255,255,0.75)',
  },
  body: {
    flex: 1,
  },
});
