import { useId, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';

import { useTheme } from '@/context/ThemeContext';
import { type Gradient } from '@/theme';

type Props = {
  progress: number;
  size?: number;
  stroke?: number;
  gradient?: Gradient;
  children?: ReactNode;
};

// Gradyanlı dairesel ilerleme göstergesi. progress: 0–1
// children (ör. yüzde yazısı) halkanın tam ortasına yerleştirilir.
export default function ProgressRing({ progress, size = 72, stroke = 8, gradient: customGradient, children }: Props) {
  const { colors, gradients } = useTheme();
  const gradient = customGradient ?? gradients.progress;
  const id = `r${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const r = (size - stroke) / 2;
  const circumference = 2 * Math.PI * r;
  const clamped = Math.min(1, Math.max(0, progress));

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size} style={styles.layer}>
        <Defs>
          <LinearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={gradient[0]} />
            <Stop offset="1" stopColor={gradient[gradient.length - 1]} />
          </LinearGradient>
        </Defs>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={colors.track} strokeWidth={stroke} fill="none" />
        {clamped > 0 ? (
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            stroke={`url(#${id})`}
            strokeWidth={stroke}
            strokeLinecap="round"
            fill="none"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={circumference * (1 - clamped)}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        ) : null}
      </Svg>
      {children ? <View style={[styles.layer, styles.center]}>{children}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  // Halka ve ortadaki yazı üst üste, kutunun tamamını kaplayan iki katman olarak çizilir
  layer: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  center: { alignItems: 'center', justifyContent: 'center' },
});
