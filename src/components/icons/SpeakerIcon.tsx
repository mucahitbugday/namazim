import React from 'react';
import Svg, { Path } from 'react-native-svg';
import { IconProps } from './types';

interface SpeakerIconProps extends IconProps {
  muted?: boolean;
  flipped?: boolean;
}

export function SpeakerIcon({
  size = 24,
  color = '#1DA8A4',
  strokeWidth = 1.6,
  muted = false,
  flipped = false,
}: SpeakerIconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={flipped ? { transform: [{ scaleX: -1 }] } : undefined}
    >
      <Path
        d="M3.5 9.2h3.2L12 5v14l-5.3-4.2H3.5z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      {muted ? (
        <Path
          d="M16 9.5l5 5M21 9.5l-5 5"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
      ) : (
        <Path
          d="M16 8.2a5.2 5.2 0 0 1 0 7.6"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
      )}
    </Svg>
  );
}
