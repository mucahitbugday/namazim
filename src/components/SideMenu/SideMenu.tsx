import React, { ReactNode, useEffect, useRef, useState } from 'react';
import {
  Animated,
  Modal,
  PanResponder,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useI18n } from '../../settings';
import { colors, radius, spacing, typography } from '../../theme';
import { APP_VERSION } from '../../constants/app';
import {
  openStorePage,
  PLAY_STORE_URL,
  shareApp,
} from '../../services/appStore';
import {
  BeadsIcon,
  BookIcon,
  ChevronIcon,
  CrescentIcon,
  ShareIcon,
  StarIcon,
  TrackerIcon,
} from '../icons';
import { MenuHeaderArt } from './MenuHeaderArt';

export type SideMenuItem = 'guide' | 'tracker' | 'fasting' | 'tesbihat';

interface SideMenuProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (item: SideMenuItem) => void;
}

const MAX_WIDTH = 340;
const CLOSE_DISTANCE = 80;
/** Durum çubuğu hariç görsel yüksekliği */
const HEADER_HEIGHT = 180;

/** Sağdan sola açılan menü: üstte görsel, altında uygulama bölümleri */
export function SideMenu({ visible, onClose, onSelect }: SideMenuProps) {
  const { t } = useI18n();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const panelWidth = Math.min(width * 0.84, MAX_WIDTH);
  const headerHeight = insets.top + HEADER_HEIGHT;

  const [mounted, setMounted] = useState(visible);
  const progress = useRef(new Animated.Value(0)).current;
  const drag = useRef(new Animated.Value(0)).current;
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (visible) {
      setMounted(true);
      drag.setValue(0);
      Animated.spring(progress, {
        toValue: 1,
        useNativeDriver: true,
        bounciness: 0,
        speed: 18,
      }).start();
    } else {
      Animated.timing(progress, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start(({ finished }) => finished && setMounted(false));
    }
  }, [visible, progress, drag]);

  // Sağa doğru kaydırınca kapanır
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) =>
        g.dx > 8 && Math.abs(g.dx) > Math.abs(g.dy),
      onPanResponderMove: (_, g) => drag.setValue(Math.max(0, g.dx)),
      onPanResponderRelease: (_, g) => {
        if (g.dx > CLOSE_DISTANCE || g.vx > 0.8) {
          onCloseRef.current();
        } else {
          Animated.spring(drag, { toValue: 0, useNativeDriver: true }).start();
        }
      },
    }),
  ).current;

  const translateX = Animated.add(
    progress.interpolate({ inputRange: [0, 1], outputRange: [panelWidth, 0] }),
    drag,
  );
  const backdropOpacity = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.45],
  });

  return (
    <Modal
      transparent
      visible={mounted}
      animationType="none"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Animated.View style={[styles.backdrop, { opacity: backdropOpacity }]} />
      <Pressable
        style={StyleSheet.absoluteFill}
        onPress={onClose}
        accessibilityRole="button"
        accessibilityLabel={t.menu.close}
      />
      <Animated.View
        {...panResponder.panHandlers}
        style={[
          styles.panel,
          { width: panelWidth, transform: [{ translateX }] },
        ]}
      >
        <View style={{ height: headerHeight }}>
          <MenuHeaderArt width={panelWidth} height={headerHeight} />
          <View
            style={[styles.heading, { paddingTop: insets.top + spacing.lg }]}
          >
            <Text style={styles.appName} accessibilityRole="header">
              {t.menu.appName}
            </Text>
            <Text style={styles.tagline}>{t.menu.tagline}</Text>
          </View>
        </View>

        <ScrollView style={styles.scroll} contentContainerStyle={styles.items}>
          <MenuRow
            icon={<BookIcon color={colors.accent} />}
            title={t.menu.guide}
            hint={t.menu.guideHint}
            onPress={() => onSelect('guide')}
          />
          <MenuRow
            icon={<TrackerIcon color={colors.accent} />}
            title={t.menu.tracker}
            hint={t.menu.trackerHint}
            onPress={() => onSelect('tracker')}
          />
          <MenuRow
            icon={<CrescentIcon size={22} color={colors.accent} />}
            title={t.menu.fasting}
            hint={t.menu.fastingHint}
            onPress={() => onSelect('fasting')}
          />
          <MenuRow
            icon={<BeadsIcon color={colors.accent} />}
            title={t.menu.tesbihat}
            hint={t.menu.tesbihatHint}
            onPress={() => onSelect('tesbihat')}
          />
        </ScrollView>

        <View
          style={[styles.footer, { paddingBottom: insets.bottom + spacing.md }]}
        >
          <View style={styles.appActions}>
            <SmallAction
              icon={<ShareIcon size={15} color={colors.accent} />}
              label={t.menu.share}
              hint={t.menu.shareHint}
              onPress={() =>
                shareApp(t.shareApp.message(PLAY_STORE_URL), t.shareApp.title)
              }
            />
            <SmallAction
              icon={<StarIcon size={15} color={colors.accent} />}
              label={t.menu.rate}
              hint={t.menu.rateHint}
              onPress={openStorePage}
            />
          </View>
          <Text style={styles.version}>
            {t.menu.appName} · {t.menu.version(APP_VERSION)}
          </Text>
        </View>
      </Animated.View>
    </Modal>
  );
}

interface SmallActionProps {
  icon: ReactNode;
  label: string;
  hint: string;
  onPress: () => void;
}

/** Menünün en altındaki küçük uygulama butonları (paylaş, değerlendir) */
function SmallAction({ icon, label, hint, onPress }: SmallActionProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={hint}
      hitSlop={6}
      style={({ pressed }) => [
        styles.smallAction,
        pressed && styles.rowPressed,
      ]}
    >
      {icon}
      <Text style={styles.smallActionText}>{label}</Text>
    </Pressable>
  );
}

interface MenuRowProps {
  icon: ReactNode;
  title: string;
  hint: string;
  onPress: () => void;
}

function MenuRow({ icon, title, hint, onPress }: MenuRowProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityHint={hint}
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
    >
      <View style={styles.rowIcon}>{icon}</View>
      <View style={styles.rowText}>
        <Text style={styles.rowTitle}>{title}</Text>
        <Text style={styles.rowHint} numberOfLines={1}>
          {hint}
        </Text>
      </View>
      <ChevronIcon color={colors.icon} size={16} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#000',
  },
  panel: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.background,
    borderTopLeftRadius: radius.lg,
    borderBottomLeftRadius: radius.lg,
    overflow: 'hidden',
  },
  heading: {
    ...StyleSheet.absoluteFill,
    paddingHorizontal: spacing.xl,
  },
  appName: {
    ...typography.title,
    color: colors.white,
  },
  tagline: {
    ...typography.small,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
    maxWidth: '50%',
  },
  scroll: {
    flex: 1,
  },
  items: {
    padding: spacing.lg,
    gap: spacing.sm,
  },
  appActions: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  smallAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 6,
    paddingHorizontal: spacing.md,
    borderRadius: 16,
    backgroundColor: colors.card,
  },
  smallActionText: {
    ...typography.small,
    fontSize: 12,
    color: colors.text,
  },
  footer: {
    paddingTop: spacing.md,
    paddingHorizontal: spacing.lg,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.divider,
    alignItems: 'center',
  },
  version: {
    ...typography.small,
    fontSize: 12,
    color: colors.textMuted,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.card,
  },
  rowPressed: {
    backgroundColor: colors.row,
  },
  rowIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowText: {
    flex: 1,
  },
  rowTitle: {
    ...typography.body,
    color: colors.text,
  },
  rowHint: {
    ...typography.small,
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 1,
  },
});
