import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  GuideBlock,
  GuideContent,
  GuideTopic,
  RecitationId,
} from '../../guide';
import { colors, spacing, typography } from '../../theme';
import { PlayButton, RecitationCard } from './RecitationCard';
import { ListRow, NoteBox, Open, RecitationChips, shared } from './shared';

export function TopicListView({
  topics,
  open,
}: {
  topics: GuideTopic[];
  open: Open;
}) {
  return (
    <>
      {topics.map((topic, index) => (
        <ListRow
          key={topic.id}
          icon={<Text style={shared.rowNumber}>{index + 1}</Text>}
          title={topic.title}
          hint={topic.summary}
          onPress={() => open({ kind: 'topic', id: topic.id })}
        />
      ))}
    </>
  );
}

export function RecitationListView({
  ids,
  guide,
  open,
}: {
  ids: RecitationId[];
  guide: GuideContent;
  open: Open;
}) {
  return (
    <>
      {ids.map(id => (
        <ListRow
          key={id}
          title={guide.recitations[id].title}
          hint={guide.recitations[id].note}
          right={<PlayButton id={id} compact />}
          onPress={() => open({ kind: 'recitation', id })}
        />
      ))}
    </>
  );
}

export function TopicView({
  topic,
  guide,
  open,
}: {
  topic: GuideTopic;
  guide: GuideContent;
  open: Open;
}) {
  return (
    <>
      <Text style={styles.summary}>{topic.summary}</Text>
      {topic.blocks.map((block, index) => (
        <Block key={index} block={block} guide={guide} open={open} />
      ))}
    </>
  );
}

function Block({
  block,
  guide,
  open,
}: {
  block: GuideBlock;
  guide: GuideContent;
  open: Open;
}) {
  switch (block.type) {
    case 'text':
      return <Text style={shared.paragraph}>{block.text}</Text>;

    case 'list':
      return (
        <View style={shared.card}>
          {block.title ? (
            <Text style={shared.cardTitle}>{block.title}</Text>
          ) : null}
          {block.items.map((item, index) => (
            <View key={index} style={styles.listItem}>
              <Text style={styles.bullet}>
                {block.ordered ? `${index + 1}.` : '•'}
              </Text>
              <Text style={styles.listText}>{item}</Text>
            </View>
          ))}
        </View>
      );

    case 'steps':
      return (
        <View style={shared.card}>
          {block.title ? (
            <Text style={shared.cardTitle}>{block.title}</Text>
          ) : null}
          {block.items.map((step, index) => (
            <View key={index} style={styles.step}>
              <View style={styles.stepRail}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{index + 1}</Text>
                </View>
                {index < block.items.length - 1 ? (
                  <View style={styles.stepLine} />
                ) : null}
              </View>
              <View style={styles.stepBody}>
                <Text style={styles.stepTitle}>{step.title}</Text>
                {step.text ? (
                  <Text style={styles.stepText}>{step.text}</Text>
                ) : null}
                <RecitationChips
                  ids={step.recitations ?? []}
                  guide={guide}
                  open={open}
                />
              </View>
            </View>
          ))}
        </View>
      );

    case 'recitation':
      return (
        <RecitationCard id={block.id} text={guide.recitations[block.id]} />
      );

    case 'note':
      return (
        <NoteBox tone={block.tone} title={block.title} text={block.text} />
      );
  }
}

const styles = StyleSheet.create({
  summary: {
    ...typography.body,
    lineHeight: 24,
    color: colors.text,
  },
  listItem: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  bullet: {
    ...typography.caption,
    fontSize: 15,
    lineHeight: 22,
    color: colors.accent,
    fontWeight: '700',
    minWidth: 16,
  },
  listText: {
    ...typography.caption,
    fontSize: 15,
    lineHeight: 22,
    color: colors.text,
    flex: 1,
  },
  step: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  stepRail: {
    alignItems: 'center',
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
  },
  stepNumberText: {
    ...typography.small,
    fontWeight: '700',
    color: colors.white,
  },
  stepLine: {
    flex: 1,
    width: 2,
    backgroundColor: colors.divider,
    marginVertical: 2,
  },
  stepBody: {
    flex: 1,
    paddingBottom: spacing.lg,
  },
  stepTitle: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text,
    marginTop: 3,
  },
  stepText: {
    ...typography.caption,
    fontSize: 14,
    lineHeight: 21,
    color: colors.text,
    marginTop: 4,
  },
});
