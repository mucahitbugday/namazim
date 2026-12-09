import React from 'react';
import Svg, { Path } from 'react-native-svg';
import { IconProps } from './types';

interface ChevronIconProps extends IconProps {
  direction?: 'left' | 'right';
}

export function ChevronIcon({
  size = 18,
  color = '#fff',
  strokeWidth = 2,
  direction = 'right',
}: ChevronIconProps) {
  const d = direction === 'right' ? 'M9 5l7 7-7 7' : 'M15 5l-7 7 7 7';
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d={d}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
