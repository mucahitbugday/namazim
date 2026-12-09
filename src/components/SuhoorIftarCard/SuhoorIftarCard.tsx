import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../../theme';
import { SpeakerIcon } from '../icons';
import { Mandala } from '../Mandala';

interface SuhoorIftarCardProps {
  suhoor: string;
  iftaar: string;
  suhoorLabel: string;
  iftaarLabel: string;
}

export function SuhoorIftarCard({
  suhoor,
  iftaar,
  suhoorLabel,
  iftaarLabel,
}: SuhoorIftarCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.mandala} pointerEvents="none">
        <Mandala size={150} />
      </View>

      <View style={styles.half}>
        <SpeakerIcon flipped />
        <TimeBlock label={suhoorLabel} time={suhoor} />
      </View>

      <View style={styles.divider} />

      <View style={styles.half}>
        <TimeBlock label={iftaarLabel} time={iftaar} />
        <SpeakerIcon />
      </View>
    </View>
  );
}

function TimeBlock({ label, time }: { label: string; time: string }) {
  return (
    <View style={styles.timeBlock}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.time}>{time}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
    overflow: 'hidden',
    shadowColor: colors.shadow,
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  mandala: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  half: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  divider: {
    width: 1,
    alignSelf: 'stretch',
    backgroundColor: colors.divider,
    marginHorizontal: spacing.lg,
  },
  timeBlock: {
    alignItems: 'flex-end',
  },
  label: {
    ...typography.body,
    color: colors.text,
  },
  time: {
    ...typography.heading,
    fontWeight: '500',
    color: colors.text,
    marginTop: 2,
  },
});
