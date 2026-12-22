import { memo, useEffect, useState } from 'react';
import { Animated, Easing, Pressable, StyleSheet, View, type DimensionValue } from 'react-native';

import Mascot from '@/components/mascot/Mascot';
import type { MascotKind } from '@/constants/mascots';
import { tapFeedback } from '@/utils/haptics';

// Karşılama ekranında yazının etrafında süzülen karakterler.
// Bütün animasyonlar useNativeDriver ile telefonun grafik tarafında çalışır,
// bu yüzden emülatörde bile akıcıdır. Dokunulan karakter yaylanarak zıplar.

type Spot = {
    kind: MascotKind;
    size: number;
    left?: DimensionValue;
    right?: DimensionValue;
    top: DimensionValue;
    float: number; // bir aşağı-yukarı turunun süresi (ms)
};

const SPOTS: Spot[] = [
    { kind: 'gunes', size: 96, left: '7%', top: '11%', float: 2600 },
    { kind: 'alev', size: 80, right: '9%', top: '8%', float: 2200 },
    { kind: 'bulut', size: 70, left: '40%', top: '22%', float: 3000 },
    { kind: 'nane', size: 72, left: '5%', top: '33%', float: 2400 },
    { kind: 'lila', size: 86, right: '6%', top: '30%', float: 2800 },
    { kind: 'mavi', size: 60, left: '12%', top: '66%', float: 2500 },
];

type Props = {
    leaving: boolean; // true olunca karakterler yukarı uçup ekrandan çıkar
};

export default function FloatingCrew({ leaving }: Props) {
    return (
        <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
            {SPOTS.map((spot, index) => (
                <Floater key={spot.kind} spot={spot} index={index} leaving={leaving} />
            ))}
        </View>
    );
}

function Floater({ spot, index, leaving }: { spot: Spot; index: number; leaving: boolean }) {
    const [enter] = useState(() => new Animated.Value(0));
    const [float] = useState(() => new Animated.Value(0));
    const [bump] = useState(() => new Animated.Value(1));
    const [leave] = useState(() => new Animated.Value(0));
    const [happy, setHappy] = useState(false);

    // Giriş: sırayla zıplayarak belirir, sonra sonsuz döngüde süzülür
    useEffect(() => {
        Animated.spring(enter, { toValue: 1, delay: index * 90, useNativeDriver: true, bounciness: 12 }).start();
        const loop = Animated.loop(
            Animated.sequence([
                Animated.timing(float, { toValue: 1, duration: spot.float / 2, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
                Animated.timing(float, { toValue: 0, duration: spot.float / 2, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
            ]),
        );
        loop.start();
        return () => loop.stop();
    }, [enter, float, index, spot.float]);

    useEffect(() => {
        if (!leaving) return;
        Animated.timing(leave, { toValue: 1, duration: 450, delay: index * 30, easing: Easing.in(Easing.quad), useNativeDriver: true }).start();
    }, [leaving, leave, index]);

    const onPress = () => {
        tapFeedback();
        setHappy(true);
        bump.setValue(1.3);
        Animated.spring(bump, { toValue: 1, useNativeDriver: true, friction: 3, tension: 140 }).start();
        setTimeout(() => setHappy(false), 1200);
    };

    const floatY = float.interpolate({ inputRange: [0, 1], outputRange: [-8, 8] });
    const leaveY = leave.interpolate({ inputRange: [0, 1], outputRange: [0, -900] });
    const rotate = float.interpolate({ inputRange: [0, 1], outputRange: index % 2 ? ['-6deg', '6deg'] : ['6deg', '-6deg'] });

    return (
        <Animated.View
            renderToHardwareTextureAndroid
            style={[
                styles.spot,
                { left: spot.left, right: spot.right, top: spot.top },
                { transform: [{ translateY: Animated.add(floatY, leaveY) }, { rotate }, { scale: Animated.multiply(enter, bump) }] },
            ]}
        >
            <Pressable onPress={onPress} hitSlop={8} accessibilityLabel="Karakter">
                <StillMascot kind={spot.kind} size={spot.size} happy={happy} />
            </Pressable>
        </Animated.View>
    );
}

// Çizim sadece karakter gülümseyince değişir; süzülme sırasında yeniden çizilmez
const StillMascot = memo(function StillMascot({ kind, size, happy }: { kind: string; size: number; happy: boolean }) {
    return <Mascot mascotKey={kind} size={size} mood={happy ? 'happy' : 'normal'} />;
});

const styles = StyleSheet.create({
    spot: { position: 'absolute' },
});