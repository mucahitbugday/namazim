import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';
import { IconProps } from './types';

/** Namaz takibi: daire içinde onay işareti */
export function TrackerIcon({
  size = 22,
  color = '#fff',
  strokeWidth = 1.7,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={12} r={8.5} stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M8.3 12.3l2.5 2.5 5-5.2"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Tesbih taneleri */
export function BeadsIcon({
  size = 22,
  color = '#fff',
  strokeWidth = 1.6,
}: IconProps) {
  const beads = [0, 1, 2, 3, 4, 5, 6, 7].map(i => {
    const angle = (Math.PI * 2 * i) / 8 - Math.PI / 2;
    return { cx: 12 + Math.cos(angle) * 6.5, cy: 10 + Math.sin(angle) * 6.5 };
  });
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {beads.map(({ cx, cy }, i) => (
        <Circle
          key={i}
          cx={cx}
          cy={cy}
          r={1.7}
          stroke={color}
          strokeWidth={strokeWidth * 0.8}
        />
      ))}
      <Path
        d="M12 16.5v3M10.5 21.5h3"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function CheckIcon({
  size = 16,
  color = '#fff',
  strokeWidth = 2.4,
}: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M5 12.5l4.5 4.5L19 7.5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
