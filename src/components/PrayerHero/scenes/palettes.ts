import { PrayerId } from '../../../types';

/**
 * Tüm vakitler aynı sahneyi (aynı dağlar, ağaçlar, bulutlar) kullanır;
 * vakte göre yalnızca renkler değişir.
 */
export interface ScenePalette {
  /** Gökyüzü gradyanı: üst, orta, ufuk */
  sky: [string, string, string];
  /** Güneş (yatsıda ay) */
  body: string;
  glow: string;
  glowOpacity: number;
  cloud: string;
  cloudOpacity: number;
  /** Yıldızlar yalnızca gece görünür */
  starOpacity: number;
  /** Uzaktan yakına dağ katmanları */
  mountains: [string, string, string, string];
  trees: string;
  ground: string;
}

export const PALETTES: Record<PrayerId, ScenePalette> = {
  // Şafak: mavi dağlar, şeftali ufuk
  fajr: {
    sky: ['#3F5F7F', '#8E8E9C', '#F5BE8D'],
    body: '#FFD9A0',
    glow: '#FFC98A',
    glowOpacity: 0.7,
    cloud: '#FFFFFF',
    cloudOpacity: 0.22,
    starOpacity: 0.15,
    mountains: ['#8FB0DA', '#5C82BC', '#3C5F98', '#2A4678'],
    trees: '#1B2D55',
    ground: '#16264A',
  },
  // Öğle: sıcak gökyüzü, pembe-mor dağlar
  dhuhr: {
    sky: ['#8F8676', '#D9CB9A', '#ECDCB0'],
    body: '#F7F4F8',
    glow: '#FFFFFF',
    glowOpacity: 0.6,
    cloud: '#FFFFFF',
    cloudOpacity: 0.28,
    starOpacity: 0,
    mountains: ['#E78BAE', '#E05BA0', '#B7409F', '#7A3DC8'],
    trees: '#4A2794',
    ground: '#33206E',
  },
  // İkindi: altın-kehribar tonlar
  asr: {
    sky: ['#4E8FBF', '#9CC3D6', '#F4DDA8'],
    body: '#FFD27A',
    glow: '#FFE7A3',
    glowOpacity: 0.75,
    cloud: '#FFFFFF',
    cloudOpacity: 0.3,
    starOpacity: 0,
    mountains: ['#E9C48A', '#E0A45C', '#C98042', '#8E5530'],
    trees: '#5A321C',
    ground: '#43241A',
  },
  // Akşam: gün batımı, mor silüetler
  maghrib: {
    sky: ['#2F2A5E', '#C2457A', '#FFB45E'],
    body: '#FFE09A',
    glow: '#FFD58A',
    glowOpacity: 0.85,
    cloud: '#FFB7A0',
    cloudOpacity: 0.25,
    starOpacity: 0.2,
    mountains: ['#B4527A', '#7A3168', '#542457', '#3A1D4A'],
    trees: '#1E0F2A',
    ground: '#170B21',
  },
  // Yatsı: gece, turkuaz dağlar, ay ve yıldızlar
  isha: {
    sky: ['#0C2E37', '#14555E', '#1F7C84'],
    body: '#F3F0D6',
    glow: '#FFFFFF',
    glowOpacity: 0.35,
    cloud: '#FFFFFF',
    cloudOpacity: 0.06,
    starOpacity: 0.75,
    mountains: ['#2B9AA0', '#1B7880', '#135C64', '#0F3D45'],
    trees: '#071D23',
    ground: '#06171C',
  },
};
