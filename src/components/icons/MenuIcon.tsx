import React from 'react';
import Svg, { Path } from 'react-native-svg';
import { IconProps } from './types';

export function MenuIcon({
  size = 26,
  color = '#fff',
  strokeWidth = 1.8,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M5 6h16M10 12h11M5 18h16"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}
