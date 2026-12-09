import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';
import { IconProps } from './types';

export function SettingsIcon({
  size = 24,
  color = '#fff',
  strokeWidth = 1.6,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2.5l8.2 4.75v9.5L12 21.5l-8.2-4.75v-9.5z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Circle
        cx={12}
        cy={12}
        r={3.4}
        stroke={color}
        strokeWidth={strokeWidth}
      />
    </Svg>
  );
}
