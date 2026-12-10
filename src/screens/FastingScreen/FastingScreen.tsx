import React from 'react';
import { CrescentIcon, DayTracker, ScreenModal } from '../../components';
import { useFastingTracker } from '../../hooks/useDayLog';
import { useI18n } from '../../settings';
import { colors } from '../../theme';
import { CalendarDay } from '../../utils/calendar';

interface FastingScreenProps {
  visible: boolean;
  onClose: () => void;
}

/** Hicri takvimde Ramazan 9. aydır */
const isRamadan = (day: CalendarDay) => day.hijri.month === 9;

/** Oruç takibi: aylık takvimde oruç tutulan günlerin altında nokta */
export function FastingScreen({ visible, onClose }: FastingScreenProps) {
  const { t } = useI18n();
  return (
    <ScreenModal
      visible={visible}
      onClose={onClose}
      title={t.menu.fasting}
      backLabel={t.fasting.back}
    >
      {() => <FastingContent />}
    </ScreenModal>
  );
}

function FastingContent() {
  const { t } = useI18n();
  const state = useFastingTracker();
  return (
    <DayTracker
      state={state}
      items={[
        {
          id: 'fast',
          label: t.fasting.fasted,
          renderIcon: checked => (
            <CrescentIcon
              size={22}
              color={checked ? colors.accent : colors.icon}
            />
          ),
        },
      ]}
      progressText={done => (done ? t.fasting.done : t.fasting.notDone)}
      monthSummary={done => t.fasting.monthSummary(done)}
      toggleLabel={t.fasting.toggle}
      highlightDay={isRamadan}
      dayNote={day => (isRamadan(day) ? t.fasting.ramadan : undefined)}
    />
  );
}
