import { useEffect, useState } from 'react';
import { Animated, Easing, type StyleProp, type ViewStyle } from 'react-native';

import Mascot, { type Mood } from './Mascot';

type Props = {
  mascotKey: string | undefined;
  size: number;
  style?: StyleProp<ViewStyle>;
  delay?: number;
  distance?: number;
  duration?: number;
  mood?: Mood;
};

// Yavaşça yukarı-aşağı süzülen maskot (açılış ekranlarındaki dekoratif karakterler için)
export default function FloatingMascot({ mascotKey, size, style, delay = 0, distance = 6, duration = 1800, mood }: Props) {
  const [offset] = useState(() => new Animated.Value(0));

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(offset, { toValue: 1, duration, delay, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(offset, { toValue: 0, duration, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [offset, delay, duration]);

  const translateY = offset.interpolate({ inputRange: [0, 1], outputRange: [0, -distance] });

  return (
    <Animated.View style={[style, { transform: [{ translateY }] }]} pointerEvents="none">
      <Mascot mascotKey={mascotKey} size={size} mood={mood} />
    </Animated.View>
  );
}
