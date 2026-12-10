import React from 'react';
import { DayTracker, PrayerTimeIcon, ScreenModal } from '../../components';
import { PRAYERS } from '../../constants/prayers';
import { usePrayerTracker } from '../../hooks/useDayLog';
import { useI18n } from '../../settings';
import { colors } from '../../theme';
import { PrayerId } from '../../types';
import { dayKey } from '../../utils/calendar';

/** Bugünün vakit girişleri: vakti girmemiş namaz işaretlenemez */
export interface TodayPrayerTimes {
  now: Date;
  times: { id: PrayerId; time: Date }[];
  formatTime: (date: Date) => string;
}

interface TrackerScreenProps {
  visible: boolean;
  onClose: () => void;
  today: TodayPrayerTimes;
}

/** Namaz takibi: aylık takvimde her günün altında 5 vakit noktası */
export function TrackerScreen({ visible, onClose, today }: TrackerScreenProps) {
  const { t } = useI18n();
  return (
    <ScreenModal
      visible={visible}
      onClose={onClose}
      title={t.menu.tracker}
      backLabel={t.tracker.back}
    >
      {() => <TrackerContent today={today} />}
    </ScreenModal>
  );
}

function TrackerContent({ today }: { today: TodayPrayerTimes }) {
  const { t } = useI18n();
  const state = usePrayerTracker();
  const todayKey = dayKey(today.now);
  const lockReason = (key: string, id: PrayerId) => {
    const entry = today.times.find(x => x.id === id);
    return key === todayKey && entry && entry.time > today.now
      ? t.tracker.notYet(today.formatTime(entry.time))
      : undefined;
  };
  return (
    <DayTracker
      state={state}
      items={PRAYERS.map(id => ({
        id,
        label: t.prayers[id],
        renderIcon: checked => (
          <PrayerTimeIcon
            prayer={id}
            color={checked ? colors.accent : colors.icon}
          />
        ),
      }))}
      progressText={(done, total) =>
        done === total ? t.tracker.allDone : t.tracker.progress(done, total)
      }
      monthSummary={t.tracker.monthSummary}
      toggleLabel={t.tracker.toggle}
      lockReason={lockReason}
    />
  );
}
