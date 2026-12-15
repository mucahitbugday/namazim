/**
 * Namaz hareketlerinin yandan görünüş çizimleri (kıble sağda).
 *
 * Her duruş, eklem noktalarından oluşan bir iskelet olarak tanımlanır; çizim
 * bu iskeletten kalın, yuvarlak uçlu çizgilerle üretilir. Fonksiyon saf veri
 * döndürür, böylece hem uygulamada (react-native-svg) hem de testlerde
 * kullanılabilir. Koordinatlar 100×100'lük alandadır, zemin y = 95.
 */

export type Gender = 'male' | 'female';

export type PostureId =
  /** İftitah tekbiri: eller kaldırılır */
  | 'takbir'
  /** Kıyam: ayakta, eller bağlı */
  | 'qiyam'
  /** Rükû: eğilme */
  | 'ruku'
  /** Kavme: rükûdan doğrulma */
  | 'qawma'
  /** Secde */
  | 'sajda'
  /** Celse / ka'de: oturuş */
  | 'qada'
  /** Selam: başı sağa ve sola çevirme */
  | 'salam';

export const POSTURE_IDS: PostureId[] = [
  'takbir',
  'qiyam',
  'ruku',
  'qawma',
  'sajda',
  'qada',
  'salam',
];

type Point = [number, number];

interface Skeleton {
  head: Point;
  neck: Point;
  shoulder: Point;
  elbow: Point;
  wrist: Point;
  hand: Point;
  hip: Point;
  knee: Point;
  ankle: Point;
  toe: Point;
  /** Bakış: gözden bakılan noktaya kesikli çizgi */
  gaze?: Point;
}

export type Shape =
  | {
      type: 'line';
      x1: number;
      y1: number;
      x2: number;
      y2: number;
      width: number;
      color: string;
      dashed?: boolean;
    }
  | { type: 'circle'; cx: number; cy: number; r: number; color: string }
  | {
      type: 'path';
      d: string;
      fill?: string;
      stroke?: string;
      width?: number;
    };

export const GROUND_Y = 95;
const HEAD_R = 7;

const PALETTE = {
  male: { body: '#1F6B75', limb: '#2A8590', cap: '#F7F3EA' },
  female: { body: '#7B5BA6', limb: '#8C6CB7', cap: '#5A3F86' },
  skin: '#EBC8AE',
  foot: '#3E5D63',
  ground: '#B9D7DE',
  gaze: '#1DA8A4',
};

const STANDING = {
  ankle: [50, 91],
  toe: [59, 91],
  knee: [50, 73],
  hip: [50, 55],
  neck: [50, 29],
  head: [51, 20],
  shoulder: [50, 32],
} satisfies Partial<Record<keyof Skeleton, Point>>;

/** Oturuş (erkek: sol ayak üstüne oturur, sağ ayak dik ve parmaklar kıbleye) */
const SITTING_MALE: Omit<Skeleton, 'gaze'> = {
  hip: [36, 80],
  knee: [53, 89],
  ankle: [34, 85],
  toe: [41, 92],
  neck: [38, 54],
  head: [39, 45],
  shoulder: [38, 57],
  elbow: [41, 70],
  wrist: [50, 80],
  hand: [55, 82],
};

/** Oturuş (kadın: yere oturur, ayaklar sağ taraftan dışarı çıkarılır) */
const SITTING_FEMALE: Omit<Skeleton, 'gaze'> = {
  hip: [37, 88],
  knee: [55, 89],
  ankle: [42, 91],
  toe: [35, 92],
  neck: [38, 62],
  head: [39, 53],
  shoulder: [38, 65],
  elbow: [42, 77],
  wrist: [51, 84],
  hand: [56, 85],
};

const SKELETONS: Record<PostureId, Record<Gender, Skeleton>> = {
  takbir: {
    // Erkek: başparmaklar kulak memelerine değecek kadar
    male: {
      ...STANDING,
      elbow: [56, 38],
      wrist: [58, 26],
      hand: [58, 17],
      gaze: [72, 92],
    },
    // Kadın: eller omuz hizasına
    female: {
      ...STANDING,
      elbow: [55, 42],
      wrist: [58, 35],
      hand: [58, 28],
      gaze: [72, 92],
    },
  },
  qiyam: {
    // Erkek: eller göbek altında bağlı
    male: {
      ...STANDING,
      elbow: [47, 45],
      wrist: [55, 51],
      hand: [59, 51],
      gaze: [72, 92],
    },
    // Kadın: eller göğüs üzerinde
    female: {
      ...STANDING,
      elbow: [48, 44],
      wrist: [55, 39],
      hand: [59, 37],
      gaze: [72, 92],
    },
  },
  ruku: {
    // Erkek: sırt ve baş düz bir hizada, bacaklar dik, eller dizleri kavrar
    male: {
      ankle: [40, 91],
      toe: [49, 91],
      knee: [40, 73],
      hip: [40, 55],
      neck: [66, 55],
      head: [75, 55],
      shoulder: [63, 56],
      elbow: [53, 64],
      wrist: [44, 71],
      hand: [42, 76],
      gaze: [48, 92],
    },
    // Kadın: biraz eğilir, dizler hafif bükük, eller dizlerin üstünde
    female: {
      ankle: [43, 91],
      toe: [52, 91],
      knee: [47, 74],
      hip: [42, 57],
      neck: [63, 43],
      head: [71, 38],
      shoulder: [61, 45],
      elbow: [55, 57],
      wrist: [50, 67],
      hand: [48, 72],
      gaze: [52, 92],
    },
  },
  qawma: {
    male: {
      ...STANDING,
      elbow: [50, 44],
      wrist: [51, 56],
      hand: [51, 61],
      gaze: [72, 92],
    },
    female: {
      ...STANDING,
      elbow: [50, 44],
      wrist: [51, 56],
      hand: [51, 61],
      gaze: [72, 92],
    },
  },
  sajda: {
    // Erkek: kollar yerden ve yanlardan uzak, karın uyluklardan ayrı,
    // ayak parmakları kıbleye doğru bükülü
    male: {
      toe: [36, 91],
      ankle: [29, 84],
      knee: [47, 90],
      hip: [43, 70],
      neck: [66, 79],
      head: [75, 87],
      shoulder: [63, 79],
      elbow: [62, 88],
      wrist: [72, 91],
      hand: [79, 91],
    },
    // Kadın: toplu durur, kollar yere yakın, karın uyluklara yakın,
    // ayaklar sağdan dışarı yatık
    female: {
      toe: [27, 91],
      ankle: [35, 91],
      knee: [54, 90],
      hip: [40, 78],
      neck: [64, 84],
      head: [72, 88],
      shoulder: [61, 84],
      elbow: [58, 91],
      wrist: [70, 91],
      hand: [76, 91],
    },
  },
  qada: {
    male: { ...SITTING_MALE, gaze: [52, 84] },
    female: { ...SITTING_FEMALE, gaze: [54, 88] },
  },
  salam: {
    male: { ...SITTING_MALE },
    female: { ...SITTING_FEMALE },
  },
};

const sub = (a: Point, b: Point): Point => [a[0] - b[0], a[1] - b[1]];
const add = (a: Point, b: Point): Point => [a[0] + b[0], a[1] + b[1]];
const scale = (a: Point, k: number): Point => [a[0] * k, a[1] * k];
const unit = (a: Point): Point => {
  const length = Math.hypot(a[0], a[1]) || 1;
  return [a[0] / length, a[1] / length];
};
/** Ekran koordinatlarında 90° saat yönünde döndürme: yukarı → sağ */
const rotate = (a: Point): Point => [-a[1], a[0]];
const fmt = (n: number) => Math.round(n * 10) / 10;
const pt = (p: Point) => `${fmt(p[0])} ${fmt(p[1])}`;

const line = (
  a: Point,
  b: Point,
  width: number,
  color: string,
  dashed?: boolean,
): Shape => ({
  type: 'line',
  x1: fmt(a[0]),
  y1: fmt(a[1]),
  x2: fmt(b[0]),
  y2: fmt(b[1]),
  width,
  color,
  ...(dashed ? { dashed } : {}),
});

/** Bir duruşun çizimini oluşturan şekiller (arkadan öne sıralı) */
export function postureShapes(posture: PostureId, gender: Gender): Shape[] {
  const s = SKELETONS[posture][gender];
  const colors = PALETTE[gender];
  const female = gender === 'female';
  const shapes: Shape[] = [];

  // Zemin
  shapes.push(line([10, GROUND_Y], [90, GROUND_Y], 1.5, PALETTE.ground));

  // Bakış çizgisi
  const up = unit(sub(s.head, s.neck));
  const face = rotate(up);
  if (s.gaze) {
    const eye = add(s.head, add(scale(face, HEAD_R * 0.6), scale(up, 1)));
    shapes.push(line(eye, s.gaze, 0.9, PALETTE.gaze, true));
    shapes.push({
      type: 'circle',
      cx: fmt(s.gaze[0]),
      cy: fmt(s.gaze[1]),
      r: 1.6,
      color: PALETTE.gaze,
    });
  }

  // Bacak ve ayak
  shapes.push(line(s.ankle, s.toe, female ? 5.5 : 5, PALETTE.foot));
  shapes.push(line(s.knee, s.ankle, female ? 10 : 8, colors.limb));
  shapes.push(line(s.hip, s.knee, female ? 12.5 : 10.5, colors.body));
  // Gövde
  shapes.push(line(s.hip, s.neck, female ? 15 : 12.5, colors.body));
  // Kol ve el
  shapes.push(line(s.shoulder, s.elbow, female ? 7 : 6.5, colors.limb));
  shapes.push(line(s.elbow, s.wrist, female ? 6.5 : 6, colors.limb));
  shapes.push(line(s.wrist, s.hand, 4.2, PALETTE.skin));

  // Baş
  if (female) {
    // Başörtüsü: başı ve boynu saran örtü, yüz açık
    const back = scale(face, -1);
    const drapeTop = add(s.head, scale(back, HEAD_R + 1.2));
    const drapeBottom = add(s.neck, add(scale(back, 7.5), scale(up, -3)));
    const chin = add(s.neck, add(scale(face, 5), scale(up, -2)));
    shapes.push({
      type: 'path',
      d: `M${pt(drapeTop)} L${pt(drapeBottom)} L${pt(chin)} Z`,
      fill: colors.cap,
    });
    shapes.push({
      type: 'circle',
      cx: fmt(s.head[0]),
      cy: fmt(s.head[1]),
      r: HEAD_R + 1.6,
      color: colors.cap,
    });
    const faceCenter = add(s.head, scale(face, HEAD_R * 0.45));
    shapes.push({
      type: 'circle',
      cx: fmt(faceCenter[0]),
      cy: fmt(faceCenter[1]),
      r: HEAD_R * 0.62,
      color: PALETTE.skin,
    });
  } else {
    shapes.push({
      type: 'circle',
      cx: fmt(s.head[0]),
      cy: fmt(s.head[1]),
      r: HEAD_R,
      color: PALETTE.skin,
    });
    // Takke
    const base = scale(up, HEAD_R * 0.15);
    const from = add(s.head, add(scale(face, -HEAD_R * 0.99), base));
    const to = add(s.head, add(scale(face, HEAD_R * 0.99), base));
    shapes.push({
      type: 'path',
      d: `M${pt(from)} A${HEAD_R} ${HEAD_R} 0 0 1 ${pt(to)} Z`,
      fill: colors.cap,
      stroke: '#D9D2C2',
      width: 0.8,
    });
  }

  // Selam: başın önce sağa, sonra sola çevrildiğini gösteren ok
  if (posture === 'salam') {
    const [hx, hy] = s.head;
    const top = hy - HEAD_R - 6;
    shapes.push({
      type: 'path',
      d: `M${fmt(hx - 9)} ${fmt(top + 4)} Q${fmt(hx)} ${fmt(top - 4)} ${fmt(
        hx + 9,
      )} ${fmt(top + 4)}`,
      stroke: PALETTE.gaze,
      width: 1.6,
    });
    for (const side of [-1, 1]) {
      const tipX = hx + side * 9;
      const tipY = top + 4;
      shapes.push({
        type: 'path',
        d: `M${fmt(tipX - side * 3.5)} ${fmt(tipY - 0.5)} L${fmt(tipX)} ${fmt(
          tipY,
        )} L${fmt(tipX - side * 1)} ${fmt(tipY - 3.5)}`,
        stroke: PALETTE.gaze,
        width: 1.6,
      });
    }
  }

  return shapes;
}
