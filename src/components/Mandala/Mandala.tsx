import React from 'react';
import Svg, { Circle, Ellipse, G } from 'react-native-svg';

interface MandalaProps {
  size?: number;
  color?: string;
  opacity?: number;
}

/** Kartlarda arka plan süsü olarak kullanılan hafif desen */
export function Mandala({
  size = 140,
  color = '#9CC9D3',
  opacity = 0.35,
}: MandalaProps) {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" opacity={opacity}>
      <G stroke={color} strokeWidth={0.6} fill="none">
        <Circle cx={50} cy={50} r={46} />
        <Circle cx={50} cy={50} r={38} />
        <Circle cx={50} cy={50} r={12} />
        {petals.map(angle => (
          <Ellipse
            key={angle}
            cx={50}
            cy={30}
            rx={6}
            ry={14}
            transform={`rotate(${angle} 50 50)`}
          />
        ))}
      </G>
    </Svg>
  );
}
