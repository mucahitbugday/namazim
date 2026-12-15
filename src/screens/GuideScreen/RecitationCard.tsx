import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { PlayIcon, StopIcon } from '../../components';
import {
  BASMALA,
  RECITATIONS,
  RecitationId,
  RecitationText,
} from '../../guide';
import { useGuidePlayer } from '../../hooks/useGuideAudio';
import {
  hasAudio,
  playRecitation,
  stopPlayback,
} from '../../services/guideAudio';
import { useI18n } from '../../settings';
import { colors, radius, spacing, typography } from '../../theme';

const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const toArabicDigits = (n: number) =>
  String(n).replace(/\d/g, d => ARABIC_DIGITS[Number(d)]);

/** Ayetler arasına ayet numarası işareti konur: ﴿١﴾ */
export function arabicText(id: RecitationId): string {
  const { arabic, kind } = RECITATIONS[id];
  if (kind !== 'surah') {
    return arabic.join(' ');
  }
  return arabic
    .map((ayah, i) => `${ayah} ﴿${toArabicDigits(i + 1)}﴾`)
    .join(' ');
}

/** Dinle / Durdur butonu; ses ilk dinlemede indirilir, sonra telefondan çalar */
export function PlayButton({
  id,
  compact,
}: {
  id: RecitationId;
  compact?: boolean;
}) {
  const { t } = useI18n();
  const player = useGuidePlayer();
  if (!hasAudio(id)) {
    return null;
  }
  const active = player.id === id;
  const loading = active && player.status === 'loading';
  const playing = active && player.status === 'playing';

  return (
    <Pressable
      onPress={() => (active && !loading ? stopPlayback() : playRecitation(id))}
      accessibilityRole="button"
      accessibilityLabel={playing ? t.guide.stop : t.guide.play}
      accessibilityState={{ busy: loading }}
      hitSlop={8}
      style={({ pressed }) => [
        compact ? styles.playCompact : styles.play,
        playing && styles.playActive,
        pressed && styles.pressed,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={colors.white} />
      ) : playing ? (
        <StopIcon size={compact ? 14 : 16} />
      ) : (
        <PlayIcon size={compact ? 14 : 16} />
      )}
      {compact ? null : (
        <Text style={styles.playText}>
          {loading ? t.guide.preparing : playing ? t.guide.stop : t.guide.play}
        </Text>
      )}
    </Pressable>
  );
}

/** Sure ya da duanın tam kartı: Arapça, okunuş, anlam ve ses */
export function RecitationCard({
  id,
  text,
  showTitle = true,
}: {
  id: RecitationId;
  text: RecitationText;
  showTitle?: boolean;
}) {
  const { t } = useI18n();
  const player = useGuidePlayer();
  const recitation = RECITATIONS[id];
  const failed = player.id === id && player.status === 'error';

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.headerText}>
          {showTitle ? <Text style={styles.title}>{text.title}</Text> : null}
          {text.note ? <Text style={styles.note}>{text.note}</Text> : null}
        </View>
        <PlayButton id={id} />
      </View>
      {failed ? <Text style={styles.error}>{t.guide.audioFailed}</Text> : null}
      {!hasAudio(id) ? (
        <Text style={styles.muted}>{t.guide.noAudio}</Text>
      ) : null}

      <View style={styles.arabicBox}>
        {recitation.basmala ? (
          <Text style={[styles.arabic, styles.basmala]}>{BASMALA}</Text>
        ) : null}
        <Text style={styles.arabic}>{arabicText(id)}</Text>
      </View>

      <Text style={styles.label}>{t.guide.reading}</Text>
      <Text style={styles.reading}>{text.reading}</Text>

      <Text style={styles.label}>{t.guide.meaning}</Text>
      <Text style={styles.meaning}>{text.meaning}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  headerText: {
    flex: 1,
  },
  title: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text,
  },
  note: {
    ...typography.caption,
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  play: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    minHeight: 38,
    borderRadius: 19,
    backgroundColor: colors.accent,
  },
  playCompact: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
  },
  playActive: {
    backgroundColor: colors.header,
  },
  playText: {
    ...typography.small,
    fontWeight: '600',
    color: colors.white,
  },
  pressed: {
    opacity: 0.7,
  },
  error: {
    ...typography.caption,
    fontSize: 12,
    color: colors.danger,
  },
  muted: {
    ...typography.caption,
    fontSize: 12,
    color: colors.textMuted,
  },
  arabicBox: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    marginTop: spacing.xs,
    gap: spacing.sm,
  },
  arabic: {
    fontSize: 24,
    lineHeight: 46,
    color: colors.text,
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  basmala: {
    textAlign: 'center',
    fontSize: 21,
    color: colors.header,
  },
  label: {
    ...typography.small,
    fontSize: 11,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginTop: spacing.sm,
  },
  reading: {
    ...typography.caption,
    fontStyle: 'italic',
    lineHeight: 22,
    color: colors.text,
  },
  meaning: {
    ...typography.caption,
    lineHeight: 22,
    color: colors.text,
  },
});
