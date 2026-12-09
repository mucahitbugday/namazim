/**
 * Sahnelerde ortak kullanılan şekil yardımcıları.
 * Tüm sahneler 360x440 viewBox'ına göre çizilir.
 */
export const SCENE_WIDTH = 360;
export const SCENE_HEIGHT = 440;

/** Katmanlı çam ağacı silüeti */
export function pineTree(x: number, base: number, h: number): string {
  const w = h * 0.22;
  const t1 = base - h * 0.62;
  const t2 = base - h * 0.32;
  return [
    `M${x} ${base - h}`,
    `L${x + w * 0.8} ${t1}`,
    `L${x + w * 0.45} ${t1}`,
    `L${x + w * 1.15} ${t2}`,
    `L${x + w * 0.6} ${t2}`,
    `L${x + w * 1.5} ${base}`,
    `L${x - w * 1.5} ${base}`,
    `L${x - w * 0.6} ${t2}`,
    `L${x - w * 1.15} ${t2}`,
    `L${x - w * 0.45} ${t1}`,
    `L${x - w * 0.8} ${t1}`,
    'Z',
  ].join(' ');
}

export function forest(
  trees: Array<[x: number, base: number, height: number]>,
): string {
  return trees.map(([x, base, h]) => pineTree(x, base, h)).join(' ');
}

/** Yumuşak bulut şekli */
export function cloud(x: number, y: number, s: number): string {
  return [
    `M${x} ${y}`,
    `a${8 * s} ${8 * s} 0 0 1 ${10 * s} ${-9 * s}`,
    `a${12 * s} ${12 * s} 0 0 1 ${22 * s} ${-4 * s}`,
    `a${10 * s} ${10 * s} 0 0 1 ${17 * s} ${6 * s}`,
    `a${7 * s} ${7 * s} 0 0 1 ${7 * s} ${7 * s}`,
    'Z',
  ].join(' ');
}
