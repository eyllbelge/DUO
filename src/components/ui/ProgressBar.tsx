import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/context/ThemeContext';
import { type Gradient } from '@/theme';

type Props = {
  progress: number; // 0–1
  height?: number;
  gradient?: Gradient;
  track?: string;
};

// Yatay gradyanlı ilerleme çubuğu
export default function ProgressBar({ progress, height = 8, gradient, track }: Props) {
  const { colors, gradients } = useTheme();
  const width = `${Math.round(Math.min(1, Math.max(0, progress)) * 100)}%` as const;
  return (
    <View style={[styles.track, { height, borderRadius: height / 2, backgroundColor: track ?? colors.track }]}>
      <LinearGradient colors={gradient ?? gradients.progress} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={{ width, height, borderRadius: height / 2 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { overflow: 'hidden', width: '100%' },
});
