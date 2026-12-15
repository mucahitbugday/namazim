import React, {
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { ScreenModal } from '../../components';
import {
  GuideContent,
  POSTURE_TEXT,
  getGuide,
  getPrayerText,
} from '../../guide';
import { Language } from '../../i18n';
import { stopPlayback } from '../../services/guideAudio';
import { useI18n } from '../../settings';
import { spacing } from '../../theme';
import { HomeView } from './HomeView';
import { PosturesView } from './PosturesView';
import { PrayerView } from './PrayerView';
import { RecitationCard } from './RecitationCard';
import { Route } from './shared';
import { RecitationListView, TopicListView, TopicView } from './TopicView';

interface GuideScreenProps {
  visible: boolean;
  onClose: () => void;
}

/** Namaz rehberi: ana sayfa → vakit namazları, hareketler, konular, sureler */
export function GuideScreen({ visible, onClose }: GuideScreenProps) {
  const { t, language } = useI18n();
  const guide = getGuide(language);
  const [stack, setStack] = useState<Route[]>([{ kind: 'home' }]);
  const route = stack[stack.length - 1];

  const open = useCallback(
    (next: Route) => setStack(current => [...current, next]),
    [],
  );
  const back = () => {
    stopPlayback();
    if (stack.length > 1) {
      setStack(current => current.slice(0, -1));
    } else {
      onClose();
    }
  };

  useEffect(() => {
    if (!visible) {
      setStack([{ kind: 'home' }]);
    }
  }, [visible]);

  return (
    <ScreenModal
      visible={visible}
      onClose={back}
      title={routeTitle(
        route,
        guide,
        language,
        t.menu.guide,
        t.guide.movements,
      )}
      backLabel={t.guide.back}
    >
      {() => (
        <GuideBody key={stack.length} route={route} guide={guide} open={open} />
      )}
    </ScreenModal>
  );
}

function routeTitle(
  route: Route,
  guide: GuideContent,
  language: Language,
  home: string,
  movements: string,
): string {
  switch (route.kind) {
    case 'home':
      return home;
    case 'category':
      return guide.categories[route.id].title;
    case 'topic':
      return guide.topics.find(topic => topic.id === route.id)?.title ?? home;
    case 'recitation':
      return guide.recitations[route.id].title;
    case 'prayer':
      return getPrayerText(language).prayers[route.id].name;
    case 'postures':
      return movements;
    case 'posture':
      return POSTURE_TEXT[language][route.id].title;
  }
}

function GuideBody({
  route,
  guide,
  open,
}: {
  route: Route;
  guide: GuideContent;
  open: (route: Route) => void;
}) {
  // Ekran kapanınca ses de durur
  useEffect(() => stopPlayback, []);
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const scrollTop = useCallback(
    () => scrollRef.current?.scrollTo({ y: 0, animated: false }),
    [],
  );

  let content: ReactNode = null;
  switch (route.kind) {
    case 'home':
      content = <HomeView guide={guide} open={open} />;
      break;
    case 'category':
      content =
        route.id === 'surahs' || route.id === 'duas' ? (
          <RecitationListView
            ids={route.id === 'surahs' ? guide.surahOrder : guide.duaOrder}
            guide={guide}
            open={open}
          />
        ) : (
          <TopicListView
            topics={guide.topics.filter(topic => topic.category === route.id)}
            open={open}
          />
        );
      break;
    case 'topic': {
      const topic = guide.topics.find(item => item.id === route.id);
      content = topic ? (
        <TopicView topic={topic} guide={guide} open={open} />
      ) : null;
      break;
    }
    case 'recitation':
      content = (
        <RecitationCard
          id={route.id}
          text={guide.recitations[route.id]}
          showTitle={false}
        />
      );
      break;
    case 'prayer':
      content = (
        <PrayerView
          prayer={route.id}
          guide={guide}
          open={open}
          onPartChange={scrollTop}
        />
      );
      break;
    case 'postures':
      content = <PosturesView />;
      break;
    case 'posture':
      content = <PosturesView only={route.id} />;
      break;
  }

  return (
    <ScrollView
      ref={scrollRef}
      style={styles.scroll}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      {content}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl * 2,
    gap: spacing.md,
  },
});
