import React from 'react';
import Svg, {
  Circle,
  Defs,
  G,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';
import { arcPoint } from './celestial';
import { ScenePalette } from './palettes';
import { cloud, forest, SCENE_HEIGHT, SCENE_WIDTH } from './shapes';

const STARS: Array<[number, number, number]> = [
  [30, 40, 0.8],
  [80, 25, 0.6],
  [140, 55, 0.7],
  [200, 30, 0.5],
  [250, 60, 0.8],
  [60, 95, 0.5],
  [110, 120, 0.6],
  [180, 85, 0.4],
  [230, 115, 0.6],
  [20, 150, 0.5],
  [300, 25, 0.6],
  [160, 15, 0.5],
  [330, 80, 0.5],
  [275, 140, 0.4],
];

/** Sahnenin tüm vakitlerde ortak olan yeryüzü şekilleri */
const MOUNTAINS = [
  'M0 215 L35 195 L70 210 L120 160 L160 200 L200 175 L250 205 L300 165 L360 200 V440 H0Z',
  'M0 250 L45 215 L90 245 L140 205 L190 245 L240 215 L290 240 L330 210 L360 225 V440 H0Z',
  'M0 290 Q60 245 120 285 T240 275 T360 265 V440 H0Z',
  'M0 330 Q80 295 170 325 T360 310 V440 H0Z',
];

const TREES = forest([
  [10, 400, 120],
  [32, 410, 95],
  [55, 400, 135],
  [80, 415, 90],
  [105, 420, 70],
  [150, 345, 40],
  [165, 350, 34],
  [215, 340, 36],
  [262, 420, 70],
  [290, 405, 110],
  [318, 400, 130],
  [343, 410, 100],
  [362, 400, 125],
]);

const GROUND = 'M0 410 Q180 380 360 410 V440 H0Z';

const CLOUDS = [cloud(20, 70, 1.3), cloud(290, 120, 1.4), cloud(-10, 195, 1)];

interface PrayerSceneProps {
  palette: ScenePalette;
  /** Güneş/ayın yay üzerindeki konumu (0 = sol ufuk, 1 = sağ ufuk) */
  bodyProgress: number;
  /** Aynı anda iki sahne çizilirken gradyan kimlikleri çakışmasın diye */
  idPrefix: string;
}

/** Tek sahne: aynı manzara, vakte göre renkler ve güneşin konumu değişir */
export function PrayerScene({
  palette,
  bodyProgress,
  idPrefix,
}: PrayerSceneProps) {
  const sun = arcPoint(bodyProgress);
  const id = (name: string) => `${idPrefix}-${name}`;

  return (
    <Svg
      width="100%"
      height="100%"
      viewBox={`0 0 ${SCENE_WIDTH} ${SCENE_HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <Defs>
        <LinearGradient id={id('sky')} x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={palette.sky[0]} />
          <Stop offset="0.3" stopColor={palette.sky[1]} />
          <Stop offset="0.58" stopColor={palette.sky[2]} />
        </LinearGradient>
        <RadialGradient id={id('glow')} cx="0.5" cy="0.5" r="0.5">
          <Stop
            offset="0"
            stopColor={palette.glow}
            stopOpacity={palette.glowOpacity}
          />
          <Stop offset="1" stopColor={palette.glow} stopOpacity="0" />
        </RadialGradient>
      </Defs>

      {/* Gökyüzü */}
      <Rect
        width={SCENE_WIDTH}
        height={SCENE_HEIGHT}
        fill={`url(#${id('sky')})`}
      />

      {palette.starOpacity > 0 && (
        <G fill="#fff" opacity={palette.starOpacity}>
          {STARS.map(([x, y, r], i) => (
            <Circle key={i} cx={x} cy={y} r={r} />
          ))}
        </G>
      )}

      {/* Güneş / ay: dağların arkasında kalır, ufka inince kaybolur */}
      <Circle cx={sun.x} cy={sun.y} r={80} fill={`url(#${id('glow')})`} />
      <Circle cx={sun.x} cy={sun.y} r={24} fill={palette.body} />

      <G fill={palette.cloud} opacity={palette.cloudOpacity}>
        {CLOUDS.map((d, i) => (
          <Path key={i} d={d} />
        ))}
      </G>

      {/* Yeryüzü */}
      {MOUNTAINS.map((d, i) => (
        <Path key={i} d={d} fill={palette.mountains[i]} />
      ))}
      <Path d={TREES} fill={palette.trees} />
      <Path d={GROUND} fill={palette.ground} />
    </Svg>
  );
}
