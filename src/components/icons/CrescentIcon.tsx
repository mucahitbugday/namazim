import React from 'react';
import Svg, { Path } from 'react-native-svg';
import { IconProps } from './types';

/** Dini gün ve geceler için hilal ve yıldız */
export function CrescentIcon({ size = 16, color = '#D99A1E' }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M13.5 3a9 9 0 1 0 7.5 13.9A7.2 7.2 0 0 1 13.5 3z" fill={color} />
      <Path
        d="M18 6.2l.75 1.6 1.75.25-1.27 1.22.3 1.73L18 10.2l-1.53.8.3-1.73L15.5 8.05l1.75-.25z"
        fill={color}
      />
    </Svg>
  );
}
