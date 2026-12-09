import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';
import { PrayerId } from '../../types';
import { IconProps } from './types';

interface PrayerTimeIconProps extends IconProps {
  prayer: PrayerId;
}

/** Her vakit için ince çizgili gün-durumu ikonu */
export function PrayerTimeIcon({
  prayer,
  size = 22,
  color = '#5E6E76',
  strokeWidth = 1.3,
}: PrayerTimeIconProps) {
  const stroke = {
    stroke: color,
    strokeWidth,
    strokeLinecap: 'round' as const,
    fill: 'none',
  };

  const content = (() => {
    switch (prayer) {
      case 'fajr':
        return (
          <>
            <Path d="M13.5 3.5a7 7 0 1 0 6 11 6 6 0 0 1-6-11z" {...stroke} />
            <Path d="M3 19.5h12M5 22h8" {...stroke} />
          </>
        );
      case 'dhuhr':
        return (
          <>
            <Circle cx={12} cy={12} r={4} {...stroke} />
            <Path
              d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"
              {...stroke}
            />
          </>
        );
      case 'asr':
        return (
          <>
            <Circle cx={12} cy={12} r={3.4} {...stroke} />
            <Path d="M2 12h4.5M17.5 12H22M12 5.5v2M12 16.5v2" {...stroke} />
          </>
        );
      case 'maghrib':
        return (
          <>
            <Path d="M7 15a5 5 0 0 1 10 0" {...stroke} />
            <Path d="M12 6v2.2M5.6 9.2l1.4 1.2M18.4 9.2L17 10.4" {...stroke} />
            <Path d="M2.5 15h19M6 18h12M9 21h6" {...stroke} />
          </>
        );
      case 'isha':
        return (
          <>
            <Path
              d="M14 3.5a8 8 0 1 0 6.5 12.5 6.5 6.5 0 0 1-6.5-12.5z"
              {...stroke}
            />
            <Path d="M19 3.5v3M17.5 5h3" {...stroke} />
          </>
        );
    }
  })();

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {content}
    </Svg>
  );
}
