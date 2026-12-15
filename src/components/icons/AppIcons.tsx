import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';
import { IconProps } from './types';

/** Paylaş: birbirine bağlı üç nokta */
export function ShareIcon({
  size = 22,
  color = '#fff',
  strokeWidth = 1.7,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle
        cx={18}
        cy={5.5}
        r={2.5}
        stroke={color}
        strokeWidth={strokeWidth}
      />
      <Circle cx={6} cy={12} r={2.5} stroke={color} strokeWidth={strokeWidth} />
      <Circle
        cx={18}
        cy={18.5}
        r={2.5}
        stroke={color}
        strokeWidth={strokeWidth}
      />
      <Path
        d="M8.2 10.8l7.6-4.1M8.2 13.2l7.6 4.1"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Değerlendir: yıldız (dolu ya da çizgi) */
export function StarIcon({
  size = 22,
  color = '#fff',
  strokeWidth = 1.7,
  filled = false,
}: IconProps & { filled?: boolean }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 3.2l2.6 5.5 6 .8-4.4 4.1 1.1 5.9L12 16.6l-5.3 2.9 1.1-5.9-4.4-4.1 6-.8L12 3.2z"
        stroke={color}
        fill={filled ? color : 'none'}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Güncelleme: yukarı ok ve tepsi */
export function UpdateIcon({
  size = 22,
  color = '#fff',
  strokeWidth = 1.7,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 15V4m0 0L7.5 8.5M12 4l4.5 4.5M4.5 14v3.5A2.5 2.5 0 007 20h10a2.5 2.5 0 002.5-2.5V14"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
