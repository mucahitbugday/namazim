import React, { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { PrayerId } from '../../types';
import { PALETTES, PrayerScene } from './scenes';

const FADE_MS = 800;

interface SceneBackgroundProps {
  prayer: PrayerId;
  /** Güneş/ayın yay üzerindeki konumu (0-1) */
  bodyProgress: number;
}

/**
 * Vakit değiştiğinde yalnızca renkler yumuşakça geçer; manzara ve
 * güneşin konumu iki katmanda da aynıdır.
 */
export function SceneBackground({
  prayer,
  bodyProgress,
}: SceneBackgroundProps) {
  const [previous, setPrevious] = useState<PrayerId | null>(null);
  const shown = useRef(prayer);
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (shown.current === prayer) {
      return;
    }
    setPrevious(shown.current);
    shown.current = prayer;
    opacity.setValue(0);
    const animation = Animated.timing(opacity, {
      toValue: 1,
      duration: FADE_MS,
      useNativeDriver: true,
    });
    animation.start(({ finished }) => finished && setPrevious(null));
    return () => animation.stop();
  }, [prayer, opacity]);

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {previous && (
        <View style={StyleSheet.absoluteFill}>
          <PrayerScene
            palette={PALETTES[previous]}
            bodyProgress={bodyProgress}
            idPrefix={`prev-${previous}`}
          />
        </View>
      )}
      <Animated.View style={[StyleSheet.absoluteFill, { opacity }]}>
        <PrayerScene
          palette={PALETTES[prayer]}
          bodyProgress={bodyProgress}
          idPrefix={`cur-${prayer}`}
        />
      </Animated.View>
    </View>
  );
}
