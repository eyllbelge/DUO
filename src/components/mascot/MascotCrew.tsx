import { StyleSheet, View } from 'react-native';

import FloatingMascot from './FloatingMascot';

// Birbirine yaslanmış maskot grubu ("Setting up" ve eşleşme ekranlarındaki karakter kalabalığı)
const CREW = [
  { key: 'mavi', size: 0.36, left: 0.0, top: 0.38, delay: 0 },
  { key: 'alev', size: 0.34, left: 0.66, top: 0.34, delay: 300 },
  { key: 'lila', size: 0.28, left: 0.38, top: 0.0, delay: 600 },
  { key: 'nane', size: 0.36, left: 0.2, top: 0.22, delay: 200 },
  { key: 'gunes', size: 0.4, left: 0.44, top: 0.3, delay: 500 },
  { key: 'bulut', size: 0.26, left: 0.74, top: 0.02, delay: 800 },
];

export default function MascotCrew({ width = 300 }: { width?: number }) {
  const height = width * 0.72;
  return (
    <View style={[styles.wrap, { width, height }]}>
      {CREW.map((item) => (
        <FloatingMascot
          key={item.key}
          mascotKey={item.key}
          size={width * item.size}
          delay={item.delay}
          style={{ position: 'absolute', left: width * item.left, top: height * item.top }}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignSelf: 'center' },
});
