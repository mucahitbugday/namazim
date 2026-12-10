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
import { colors } from '../../theme';

interface MenuHeaderArtProps {
  width: number;
  height: number;
}

const VIEW_W = 320;
const VIEW_H = 200;

const SILHOUETTE = '#082C31';
const LIGHT = '#FFD98A';

/** Yıldızlar: [x, y, yarıçap, opaklık] */
const STARS: [number, number, number, number][] = [
  [28, 22, 1.2, 0.8],
  [64, 46, 0.9, 0.6],
  [102, 18, 1.1, 0.7],
  [140, 54, 0.8, 0.5],
  [176, 26, 1.3, 0.9],
  [214, 60, 0.9, 0.6],
  [238, 18, 1, 0.7],
  [20, 70, 0.8, 0.5],
  [124, 84, 0.9, 0.45],
  [302, 92, 0.8, 0.5],
];

/** Dört köşeli parıltı */
const sparkle = (x: number, y: number, r: number) =>
  `M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}` +
  `Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`;

/** Kubbe: tabanın ortası (cx, baseY), yarı genişlik w, yükseklik h */
const dome = (cx: number, baseY: number, w: number, h: number) =>
  `M${cx - w} ${baseY}C${cx - w} ${baseY - h * 0.62} ${cx - w * 0.35} ${
    baseY - h * 0.7
  } ${cx} ${baseY - h}C${cx + w * 0.35} ${baseY - h * 0.7} ${cx + w} ${
    baseY - h * 0.62
  } ${cx + w} ${baseY}Z`;

/** Minare: gövde, şerefe ve külah */
function Minaret({ x, top }: { x: number; top: number }) {
  return (
    <G fill={SILHOUETTE}>
      <Path d={`M${x - 5} ${top} L${x} ${top - 22} L${x + 5} ${top} Z`} />
      <Rect x={x - 4} y={top} width={8} height={VIEW_H - top} />
      <Rect x={x - 6.5} y={top + 22} width={13} height={4} rx={1} />
      <Rect x={x - 6.5} y={top + 52} width={13} height={3} rx={1} />
      <Rect
        x={x - 1.2}
        y={top + 8}
        width={2.4}
        height={8}
        rx={1.2}
        fill={LIGHT}
        opacity={0.75}
      />
    </G>
  );
}

/** Kemerli pencere */
const archWindow = (x: number, y: number, w: number, h: number) =>
  `M${x} ${y + h}V${y + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${
    y + w / 2
  }V${y + h}Z`;

/** Menü üst bandı: gece gökyüzü, hilal ve cami silueti */
export function MenuHeaderArt({ width, height }: MenuHeaderArtProps) {
  return (
    <Svg
      width={width}
      height={height}
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      preserveAspectRatio="xMaxYMax slice"
    >
      <Defs>
        <LinearGradient id="menuSky" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#072A30" />
          <Stop offset="0.6" stopColor={colors.header} />
          <Stop offset="1" stopColor="#1C6E70" />
        </LinearGradient>
        <RadialGradient id="menuMoonGlow" cx="0.5" cy="0.5" r="0.5">
          <Stop offset="0" stopColor={LIGHT} stopOpacity="0.35" />
          <Stop offset="1" stopColor={LIGHT} stopOpacity="0" />
        </RadialGradient>
      </Defs>

      <Rect width={VIEW_W} height={VIEW_H} fill="url(#menuSky)" />

      {STARS.map(([x, y, r, o], i) => (
        <Circle key={i} cx={x} cy={y} r={r} fill="#FFFFFF" opacity={o} />
      ))}
      <Path d={sparkle(196, 40, 4)} fill="#FFFFFF" opacity={0.85} />
      <Path d={sparkle(48, 34, 3)} fill="#FFFFFF" opacity={0.6} />

      {/* Hilal */}
      <Circle cx={288} cy={40} r={34} fill="url(#menuMoonGlow)" />
      <Path d="M288 22A18 18 0 1 0 288 58A12 18 0 1 1 288 22Z" fill={LIGHT} />

      {/* Uzak tepeler */}
      <Path
        d="M0 176C40 160 76 158 112 168C150 178 176 160 214 156C252 152 290 164 320 158V200H0Z"
        fill="#165C60"
        opacity={0.55}
      />
      <Path
        d="M0 186C34 178 70 180 104 186C140 192 168 182 196 184V200H0Z"
        fill="#0E474C"
      />

      {/* Cami */}
      <G fill={SILHOUETTE}>
        <Minaret x={176} top={92} />
        <Minaret x={290} top={92} />

        <Rect x={192} y={150} width={82} height={50} />
        <Rect x={196} y={140} width={74} height={12} rx={2} />
        <Path d={dome(233, 141, 30, 42)} />
        <Rect x={232} y={90} width={2} height={12} />
        <Circle cx={233} cy={88} r={2.6} />

        <Rect x={184} y={170} width={24} height={30} />
        <Path d={dome(196, 171, 12, 16)} />
        <Rect x={258} y={170} width={24} height={30} />
        <Path d={dome(270, 171, 12, 16)} />
      </G>

      {/* Işıklı pencereler */}
      <G fill={LIGHT} opacity={0.8}>
        <Path d={archWindow(206, 160, 8, 14)} />
        <Path d={archWindow(229, 158, 9, 17)} />
        <Path d={archWindow(252, 160, 8, 14)} />
        <Path d={archWindow(192, 182, 7, 11)} />
        <Path d={archWindow(266, 182, 7, 11)} />
      </G>
      <Path d={archWindow(227, 184, 13, 16)} fill="#04191C" />

      <Rect y={197} width={VIEW_W} height={3} fill="#04191C" />
    </Svg>
  );
}
