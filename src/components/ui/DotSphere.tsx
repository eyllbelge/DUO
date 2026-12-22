import { useEffect, useState } from 'react';
import { Animated, Easing } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

// "Setting up" ekranındaki dönen, renkli noktalardan oluşan küre (yükleniyor göstergesi)
const PALETTE = ['#58B9FF', '#F7A23B', '#3EDB7C', '#1A1A1A', '#F577D2', '#9FD8FF'];

// Noktalar bir kez hesaplanır (Fibonacci küresi yöntemiyle eşit dağılım)
const DOTS = Array.from({ length: 90 }, (_, i) => {
  const y = 1 - (i / 89) * 2;
  const radius = Math.sqrt(1 - y * y);
  const theta = i * 2.39996;
  const z = Math.sin(theta) * radius;
  return { x: Math.cos(theta) * radius, y, z, color: PALETTE[i % PALETTE.length] };
}).filter((d) => d.z > -0.2);

export default function DotSphere({ size = 76 }: { size?: number }) {
  const [spin] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const loop = Animated.loop(Animated.timing(spin, { toValue: 1, duration: 4000, easing: Easing.linear, useNativeDriver: true }));
    loop.start();
    return () => loop.stop();
  }, [spin]);

  const rotate = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  const c = size / 2;

  return (
    <Animated.View style={{ width: size, height: size, transform: [{ rotate }] }} accessibilityLabel="Yükleniyor">
      <Svg width={size} height={size}>
        {DOTS.map((d, i) => (
          <Circle key={i} cx={c + d.x * c * 0.9} cy={c + d.y * c * 0.9} r={(2.2 + d.z * 1.6) * (size / 76)} fill={d.color} opacity={0.55 + d.z * 0.45} />
        ))}
      </Svg>
    </Animated.View>
  );
}
