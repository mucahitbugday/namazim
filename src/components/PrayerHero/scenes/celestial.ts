import { PrayerId } from '../../../types';
import { SCENE_WIDTH } from './shapes';

/**
 * Her vaktin, gökyüzü yayı üzerinde kapladığı aralık (0 = sol ufuk, 1 = sağ ufuk).
 * Güneş imsaktan akşama doğudan batıya ilerler, akşamda ufkun altına iner;
 * yatsıda aynı yayı ay izler.
 */
const ARC_RANGES: Record<PrayerId, [number, number]> = {
  fajr: [0.02, 0.5],
  dhuhr: [0.5, 0.72],
  asr: [0.72, 0.94],
  maghrib: [0.94, 1.08],
  isha: [0.04, 0.96],
};

/** Vakit içindeki ilerlemeye (0-1) göre yay üzerindeki konum */
export function arcProgress(prayer: PrayerId, periodProgress: number): number {
  const [from, to] = ARC_RANGES[prayer];
  const p = Math.min(1, Math.max(0, periodProgress));
  return from + (to - from) * p;
}

const HORIZON_Y = 250;
const ARC_HEIGHT = 175;
const ARC_RADIUS_X = 155;

/** Yay üzerindeki konumdan sahne (viewBox) koordinatı */
export function arcPoint(t: number): { x: number; y: number } {
  const angle = Math.PI * t;
  return {
    x: SCENE_WIDTH / 2 - ARC_RADIUS_X * Math.cos(angle),
    y: HORIZON_Y - ARC_HEIGHT * Math.sin(angle),
  };
}
