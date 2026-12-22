import { Ionicons } from '@expo/vector-icons';
import { memo, useMemo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import Mascot from '@/components/mascot/Mascot';
import { AppText, Card, ProgressBar } from '@/components/ui';
import { useTheme } from '@/context/ThemeContext';
import { type Palette } from '@/theme';
import type { GoalInput, Log } from '@/types';
import { SHORT_DAYS } from '@/utils/date';
import { stepFor } from '@/utils/goalStep';
import CategoryIcon from './CategoryIcon';

type Props = {
    goal: GoalInput;
    log?: Log;
    partnerLog?: Log;
    partnerMascot?: string;
    onChangeCount?: (count: number) => void;
    onPress?: () => void;
    readOnly?: boolean; // partnerin hedefleri ve önizleme için: butonlar gizlenir
    busy?: boolean;
};

// Haftanın her günü değilse aktif günleri kısa yazar: "Pzt, Çar, Cum"
function daysLabel(days: number[]): string | null {
    if (days.length === 7) return null;
    if (days.length === 5 && [1, 2, 3, 4, 5].every((d) => days.includes(d))) return 'Hafta içi';
    return [1, 2, 3, 4, 5, 6, 0].filter((d) => days.includes(d)).map((d) => SHORT_DAYS[d]).join(', ');
}

// Bir günlük hedefin kartı.
// - Hedef sayısı 1 ise: tek dokunuşla tamamla / geri al
// - Hedef sayısı 1'den büyükse (ör. 8 bardak su): − / + sayaç.
//   Büyük hedeflerde sayaç adım adım artar (60 dk → 10'ar), + uzun basılırsa hedef tamamlanır.
function GoalCard({ goal, log, partnerLog, partnerMascot, onChangeCount, onPress, readOnly = false, busy = false }: Props) {
    const { colors } = useTheme();
    const styles = useMemo(() => makeStyles(colors), [colors]);
    const count = log?.count ?? 0;
    const completed = Boolean(log?.completed);
    const isCounter = goal.target > 1;
    const change = (value: number) => onChangeCount?.(Math.max(0, Math.min(goal.target, value)));
    const step = stepFor(goal.target);

    const progressText = isCounter ? `${count}/${goal.target} ${goal.unit}` : goal.unit ? `1 ${goal.unit}` : 'Günlük';
    const days = daysLabel(goal.days);

    return (
        <Card onPress={onPress} style={[styles.card, completed && styles.completedCard]}>
            <View style={styles.row}>
                <CategoryIcon category={goal.category} />
                <View style={styles.info}>
                    <AppText variant="subheading" numberOfLines={1} style={completed && styles.doneTitle}>
                        {goal.title}
                    </AppText>
                    <View style={styles.meta}>
                        <AppText variant="caption" color={colors.textMuted}>
                            {progressText}
                        </AppText>
                        <View style={styles.dot} />
                        <AppText variant="caption" color={colors.textMuted}>
                            {goal.points} puan
                        </AppText>
                        {days ? (
                            <>
                                <View style={styles.dot} />
                                <AppText variant="caption" color={colors.textMuted} numberOfLines={1} style={styles.days}>
                                    {days}
                                </AppText>
                            </>
                        ) : null}
                    </View>
                </View>

                {partnerMascot ? (
                    <View style={styles.partner} accessibilityLabel={partnerLog?.completed ? 'Partnerin tamamladı' : 'Partnerin henüz tamamlamadı'}>
                        <Mascot mascotKey={partnerMascot} size={30} mood={partnerLog?.completed ? 'happy' : 'normal'} shadow={false} />
                        {partnerLog?.completed ? (
                            <View style={styles.partnerCheck}>
                                <Ionicons name="checkmark" size={9} color={colors.onInk} />
                            </View>
                        ) : null}
                    </View>
                ) : null}

                {!readOnly && !isCounter ? (
                    <Pressable
                        onPress={() => change(completed ? 0 : 1)}
                        disabled={busy}
                        hitSlop={8}
                        accessibilityRole="checkbox"
                        accessibilityState={{ checked: completed }}
                        accessibilityLabel={`${goal.title} tamamlandı olarak işaretle`}
                        style={[styles.check, completed && styles.checkDone]}
                    >
                        {completed ? <Ionicons name="checkmark" size={22} color={colors.onInk} /> : null}
                    </Pressable>
                ) : null}

                {readOnly ? (
                    <View style={[styles.check, styles.checkReadOnly, completed && styles.checkDone]}>
                        {completed ? <Ionicons name="checkmark" size={18} color={colors.onInk} /> : null}
                    </View>
                ) : null}
            </View>

            {isCounter ? (
                <View style={styles.counterRow}>
                    <View style={styles.bar}>
                        <ProgressBar progress={count / goal.target} />
                    </View>
                    {!readOnly ? (
                        <View style={styles.counter}>
                            <Pressable
                                onPress={() => change(count - step)}
                                disabled={busy || count === 0}
                                hitSlop={6}
                                accessibilityRole="button"
                                accessibilityLabel={`${step} azalt`}
                                style={({ pressed }) => [styles.stepButton, styles.minus, (busy || count === 0) && styles.disabled, pressed && styles.pressed]}
                            >
                                {step > 1 ? (
                                    <AppText variant="label" color={colors.text}>
                                        −{step}
                                    </AppText>
                                ) : (
                                    <Ionicons name="remove" size={17} color={colors.text} />
                                )}
                            </Pressable>
                            <AppText variant="bodyStrong" style={styles.countText}>
                                {count}
                            </AppText>
                            <Pressable
                                onPress={() => change(count + step)}
                                onLongPress={() => change(goal.target)}
                                disabled={busy || completed}
                                hitSlop={6}
                                accessibilityRole="button"
                                accessibilityLabel={`${step} artır`}
                                accessibilityHint="Uzun basarsan hedef tamamlanır"
                                style={({ pressed }) => [styles.stepButton, completed ? styles.plusDone : styles.plus, busy && styles.disabled, pressed && styles.pressed]}
                            >
                                {completed ? (
                                    <Ionicons name="checkmark" size={17} color={colors.onInk} />
                                ) : step > 1 ? (
                                    <AppText variant="label" color={colors.onInk}>
                                        +{step}
                                    </AppText>
                                ) : (
                                    <Ionicons name="add" size={17} color={colors.onInk} />
                                )}
                            </Pressable>
                        </View>
                    ) : null}
                </View>
            ) : null}
        </Card>
    );
}

export default memo(GoalCard);

const makeStyles = (colors: Palette) =>
    StyleSheet.create({
        card: { padding: 14 },
        completedCard: { backgroundColor: colors.completed },
        row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
        info: { flex: 1 },
        doneTitle: { textDecorationLine: 'line-through', color: colors.textMuted },
        meta: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 },
        days: { flexShrink: 1 },
        dot: { width: 3, height: 3, borderRadius: 2, backgroundColor: colors.textSoft },
        partner: { width: 30, height: 30, alignItems: 'center', justifyContent: 'center' },
        partnerCheck: {
            position: 'absolute',
            right: -2,
            bottom: -2,
            width: 14,
            height: 14,
            borderRadius: 7,
            backgroundColor: colors.violet,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 1.5,
            borderColor: colors.surface,
        },
        check: {
            width: 38,
            height: 38,
            borderRadius: 19,
            borderWidth: 2,
            borderColor: colors.border,
            alignItems: 'center',
            justifyContent: 'center',
        },
        checkReadOnly: { width: 30, height: 30, borderRadius: 15 },
        checkDone: { backgroundColor: colors.violet, borderColor: colors.violet },
        counterRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 12 },
        bar: { flex: 1 },
        counter: { flexDirection: 'row', alignItems: 'center', gap: 8 },
        countText: { minWidth: 22, textAlign: 'center' },
        stepButton: { minWidth: 34, height: 34, borderRadius: 17, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center' },
        minus: { backgroundColor: colors.surfaceMuted },
        plus: { backgroundColor: colors.ink },
        plusDone: { backgroundColor: colors.violet },
        disabled: { opacity: 0.35 },
        pressed: { opacity: 0.7 },
    });