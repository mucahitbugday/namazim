import React, { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ChevronIcon } from '../../components';
import {
  GuideCategoryId,
  GuideContent,
  GuideTopicId,
  PostureId,
  PrayerId,
  RecitationId,
} from '../../guide';
import { useGuideGender } from '../../hooks/useGuideGender';
import { useI18n } from '../../settings';
import { colors, radius, spacing, typography } from '../../theme';
import { PlayButton } from './RecitationCard';

/** Rehber içindeki sayfalar */
export type Route =
  | { kind: 'home' }
  | { kind: 'category'; id: GuideCategoryId }
  | { kind: 'topic'; id: GuideTopicId }
  | { kind: 'recitation'; id: RecitationId }
  | { kind: 'prayer'; id: PrayerId }
  | { kind: 'postures' }
  | { kind: 'posture'; id: PostureId };

export type Open = (route: Route) => void;

export function ListRow({
  icon,
  title,
  hint,
  meta,
  right,
  onPress,
}: {
  icon?: ReactNode;
  title: string;
  hint?: string;
  meta?: string;
  right?: ReactNode;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [shared.row, pressed && shared.pressed]}
    >
      {icon ? <View style={shared.rowIcon}>{icon}</View> : null}
      <View style={shared.flex}>
        <Text style={shared.rowTitle}>{title}</Text>
        {hint ? (
          <Text style={shared.rowHint} numberOfLines={2}>
            {hint}
          </Text>
        ) : null}
        {meta ? <Text style={shared.rowMeta}>{meta}</Text> : null}
      </View>
      {right ?? (
        <ChevronIcon direction="right" size={18} color={colors.textMuted} />
      )}
    </Pressable>
  );
}

export function SectionTitle({
  title,
  hint,
}: {
  title: string;
  hint?: string;
}) {
  return (
    <View style={shared.section}>
      <Text style={shared.sectionTitle} accessibilityRole="header">
        {title}
      </Text>
      {hint ? <Text style={shared.sectionHint}>{hint}</Text> : null}
    </View>
  );
}

/** Dokununca sure/dua sayfasını açan, yanında dinle butonu olan küçük kart */
export function RecitationChip({
  id,
  guide,
  open,
}: {
  id: RecitationId;
  guide: GuideContent;
  open: Open;
}) {
  return (
    <Pressable
      onPress={() => open({ kind: 'recitation', id })}
      accessibilityRole="button"
      style={({ pressed }) => [shared.chip, pressed && shared.pressed]}
    >
      <Text style={shared.chipText} numberOfLines={1}>
        {guide.recitations[id].title}
      </Text>
      <PlayButton id={id} compact />
    </Pressable>
  );
}

export function RecitationChips({
  ids,
  guide,
  open,
}: {
  ids: RecitationId[];
  guide: GuideContent;
  open: Open;
}) {
  if (ids.length === 0) {
    return null;
  }
  return (
    <View style={shared.chips}>
      {ids.map((id, index) => (
        <RecitationChip
          key={`${id}-${index}`}
          id={id}
          guide={guide}
          open={open}
        />
      ))}
    </View>
  );
}

export function NoteBox({
  tone,
  title,
  text,
  children,
}: {
  tone: 'shafii' | 'info' | 'warning';
  title?: string;
  text: string;
  children?: ReactNode;
}) {
  return (
    <View
      style={[
        shared.note,
        tone === 'shafii' && shared.noteShafii,
        tone === 'warning' && shared.noteWarning,
      ]}
    >
      {title ? (
        <Text
          style={[
            shared.noteTitle,
            tone === 'shafii' && shared.noteTitleShafii,
            tone === 'warning' && shared.noteTitleWarning,
          ]}
        >
          {title}
        </Text>
      ) : null}
      <Text style={shared.noteText}>{text}</Text>
      {children}
    </View>
  );
}

/** Hareketlerin erkek mi kadın mı için gösterileceğini seçer */
export function GenderToggle() {
  const { t } = useI18n();
  const [gender, setGender] = useGuideGender();
  return (
    <View style={shared.toggleRow}>
      <Text style={shared.toggleLabel}>{t.guide.genderLabel}</Text>
      <View style={shared.toggle} accessibilityRole="radiogroup">
        {(['male', 'female'] as const).map(option => {
          const selected = gender === option;
          return (
            <Pressable
              key={option}
              onPress={() => setGender(option)}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              style={[shared.toggleOption, selected && shared.toggleSelected]}
            >
              <Text
                style={[
                  shared.toggleText,
                  selected && shared.toggleTextSelected,
                ]}
              >
                {option === 'male' ? t.guide.male : t.guide.female}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const SHAFII = '#6B5BA8';
const WARNING = '#B7791F';

export const shared = StyleSheet.create({
  flex: {
    flex: 1,
  },
  pressed: {
    opacity: 0.7,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 20,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  cardTitle: {
    ...typography.body,
    fontWeight: '700',
    color: colors.header,
    marginBottom: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  rowIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.row,
  },
  rowNumber: {
    ...typography.body,
    fontWeight: '700',
    color: colors.accent,
  },
  rowTitle: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text,
  },
  rowHint: {
    ...typography.caption,
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 2,
  },
  rowMeta: {
    ...typography.small,
    fontSize: 11,
    color: colors.accent,
    marginTop: 4,
    fontWeight: '600',
  },
  section: {
    marginTop: spacing.md,
    paddingHorizontal: spacing.xs,
  },
  sectionTitle: {
    ...typography.body,
    fontSize: 17,
    fontWeight: '700',
    color: colors.header,
  },
  sectionHint: {
    ...typography.caption,
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 2,
  },
  paragraph: {
    ...typography.caption,
    fontSize: 15,
    lineHeight: 23,
    color: colors.text,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.row,
    borderRadius: 20,
    paddingLeft: spacing.md,
    paddingRight: 3,
    paddingVertical: 3,
    minHeight: 40,
    maxWidth: '100%',
  },
  chipText: {
    ...typography.small,
    fontWeight: '600',
    color: colors.header,
    flexShrink: 1,
    paddingVertical: spacing.xs,
  },
  note: {
    borderRadius: radius.md,
    borderLeftWidth: 4,
    borderLeftColor: colors.accent,
    backgroundColor: colors.card,
    padding: spacing.md,
    gap: 4,
  },
  noteShafii: {
    borderLeftColor: SHAFII,
    backgroundColor: '#F1EEF9',
  },
  noteWarning: {
    borderLeftColor: WARNING,
    backgroundColor: '#FBF3E4',
  },
  noteTitle: {
    ...typography.small,
    fontWeight: '700',
    color: colors.accent,
  },
  noteTitleShafii: {
    color: SHAFII,
  },
  noteTitleWarning: {
    color: WARNING,
  },
  noteText: {
    ...typography.caption,
    fontSize: 14,
    lineHeight: 21,
    color: colors.text,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    paddingLeft: spacing.lg,
    paddingRight: spacing.xs,
    paddingVertical: spacing.xs,
  },
  toggleLabel: {
    ...typography.small,
    color: colors.textMuted,
    flex: 1,
  },
  toggle: {
    flexDirection: 'row',
    backgroundColor: colors.row,
    borderRadius: 14,
    padding: 3,
  },
  toggleOption: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 11,
  },
  toggleSelected: {
    backgroundColor: colors.header,
  },
  toggleText: {
    ...typography.small,
    fontWeight: '600',
    color: colors.header,
  },
  toggleTextSelected: {
    color: colors.white,
  },
});
