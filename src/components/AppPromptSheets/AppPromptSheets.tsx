import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { APP_VERSION } from '../../constants/app';
import { useI18n } from '../../settings';
import { colors, radius, spacing, typography } from '../../theme';
import { RateAnswer, UpdateOffer } from '../../utils/appPrompts';
import { BottomSheet } from '../BottomSheet';
import { StarIcon, UpdateIcon } from '../icons';

type ShownOffer = Exclude<UpdateOffer, { kind: 'none' }>;

interface AppUpdateSheetProps {
  /** null ya da 'none': panel kapalı */
  offer: UpdateOffer | null;
  onUpdate: () => void;
  onLater: () => void;
}

/** Mağazada yeni sürüm varsa gösterilen panel; zorunlu güncellemede kapatılamaz */
export function AppUpdateSheet({
  offer,
  onUpdate,
  onLater,
}: AppUpdateSheetProps) {
  const { t } = useI18n();
  const visible = offer !== null && offer.kind !== 'none';
  // Kapanış animasyonu sürerken içerik kaybolmasın
  const [shown, setShown] = useState<ShownOffer | null>(null);
  useEffect(() => {
    if (offer && offer.kind !== 'none') {
      setShown(offer);
    }
  }, [offer]);

  const required = shown?.kind === 'required';
  const notes = shown?.notes.length ? shown.notes : [t.appUpdate.defaultNote];

  return (
    <BottomSheet
      visible={visible}
      onClose={onLater}
      dismissible={!required}
      title={required ? t.appUpdate.requiredTitle : t.appUpdate.title}
      closeLabel={t.appUpdate.later}
    >
      {shown && (
        <View style={styles.content}>
          <View style={styles.icon}>
            <UpdateIcon size={32} color={colors.accent} />
          </View>
          <Text style={styles.lead}>
            {t.appUpdate.available(shown.version)}
          </Text>
          <Text style={styles.muted}>{t.appUpdate.current(APP_VERSION)}</Text>
          {required && (
            <Text style={styles.warning}>{t.appUpdate.required}</Text>
          )}

          <View style={styles.notes}>
            <Text style={styles.notesTitle}>{t.appUpdate.whatsNew}</Text>
            {notes.map((note, i) => (
              <View key={i} style={styles.noteRow}>
                <View style={styles.bullet} />
                <Text style={styles.noteText}>{note}</Text>
              </View>
            ))}
          </View>

          <SheetButton primary label={t.appUpdate.update} onPress={onUpdate} />
          {!required && (
            <SheetButton label={t.appUpdate.later} onPress={onLater} />
          )}
        </View>
      )}
    </BottomSheet>
  );
}

interface RateAppSheetProps {
  visible: boolean;
  onAnswer: (answer: RateAnswer) => void;
}

/** Birkaç açılıştan sonra Google Play'de yorum ve puan ister */
export function RateAppSheet({ visible, onAnswer }: RateAppSheetProps) {
  const { t } = useI18n();
  return (
    <BottomSheet
      visible={visible}
      onClose={() => onAnswer('later')}
      title={t.rateApp.title}
      closeLabel={t.rateApp.later}
    >
      <View style={styles.content}>
        <View style={styles.stars} accessibilityElementsHidden>
          {[0, 1, 2, 3, 4].map(i => (
            <StarIcon key={i} size={30} color="#F2B544" filled />
          ))}
        </View>
        <Text style={styles.lead}>{t.rateApp.question}</Text>
        <Text style={[styles.muted, styles.center]}>{t.rateApp.message}</Text>
        <View style={styles.spacer} />
        <SheetButton
          primary
          label={t.rateApp.rate}
          onPress={() => onAnswer('rate')}
        />
        <View style={styles.row}>
          <SheetButton
            flex
            label={t.rateApp.later}
            onPress={() => onAnswer('later')}
          />
          <SheetButton
            flex
            label={t.rateApp.never}
            onPress={() => onAnswer('never')}
          />
        </View>
      </View>
    </BottomSheet>
  );
}

interface SheetButtonProps {
  label: string;
  onPress: () => void;
  primary?: boolean;
  flex?: boolean;
}

function SheetButton({ label, onPress, primary, flex }: SheetButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.button,
        primary ? styles.primary : styles.secondary,
        flex && styles.flex,
        pressed && styles.pressed,
      ]}
    >
      <Text style={primary ? styles.primaryText : styles.secondaryText}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
    paddingTop: spacing.md,
    gap: spacing.sm,
  },
  icon: {
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
    marginBottom: spacing.xs,
  },
  stars: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  lead: {
    ...typography.heading,
    color: colors.text,
    textAlign: 'center',
  },
  muted: {
    ...typography.small,
    color: colors.textMuted,
  },
  center: {
    textAlign: 'center',
  },
  warning: {
    ...typography.small,
    color: colors.danger,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  notes: {
    alignSelf: 'stretch',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.lg,
    marginVertical: spacing.md,
    gap: spacing.sm,
  },
  notesTitle: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text,
  },
  noteRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.accent,
    marginTop: 8,
  },
  noteText: {
    ...typography.small,
    color: colors.text,
    flex: 1,
  },
  spacer: {
    height: spacing.md,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
    alignSelf: 'stretch',
  },
  button: {
    alignSelf: 'stretch',
    alignItems: 'center',
    paddingVertical: spacing.md + 2,
    borderRadius: radius.md,
  },
  flex: {
    flex: 1,
  },
  secondary: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.divider,
  },
  primary: {
    backgroundColor: colors.accent,
  },
  pressed: {
    opacity: 0.8,
  },
  secondaryText: {
    ...typography.body,
    color: colors.text,
  },
  primaryText: {
    ...typography.body,
    fontWeight: '600',
    color: colors.white,
  },
});
