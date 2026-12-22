import { useState, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { ALL_DAYS, MAX_TARGET, POINT_OPTIONS } from '@convex/lib/rules';
import { AppText, Button, Card, Chip, IconButton, TextField } from '@/components/ui';
import { CATEGORIES, DEFAULT_POINTS, getCategory } from '@/constants/categories';
import { useTheme } from '@/context/ThemeContext';
import { type Palette } from '@/theme';
import type { GoalInput } from '@/types';
import { stepFor } from '@/utils/goalStep';
import { validateGoalTitle } from '@/utils/validation';
import DaysPicker from './DaysPicker';
import GoalCard from './GoalCard';

const EMPTY_GOAL: GoalInput = { title: '', category: 'water', target: 8, unit: 'bardak', points: DEFAULT_POINTS, days: ALL_DAYS };

type Props = {
    initialGoal?: GoalInput;
    submitTitle: string;
    submitting: boolean;
    onSubmit: (goal: GoalInput) => void;
};

// Hedef ekleme/düzenleme formu. Kategori seçilince birim ve hedef sayısı,
// kullanıcı bu alanları elle değiştirmediyse kategorinin varsayılanlarıyla dolar.
export default function GoalForm({ initialGoal, submitTitle, submitting, onSubmit }: Props) {
    const { colors } = useTheme();
    const styles = useMemo(() => makeStyles(colors), [colors]);
    const [goal, setGoal] = useState<GoalInput>(initialGoal ?? EMPTY_GOAL);
    const [touched, setTouched] = useState({ unit: Boolean(initialGoal), target: Boolean(initialGoal) });
    const [titleError, setTitleError] = useState<string | null>(null);

    const update = (changes: Partial<GoalInput>) => setGoal((g) => ({ ...g, ...changes }));

    const selectCategory = (key: string) => {
        const category = getCategory(key);
        update({
            category: key,
            ...(touched.unit ? null : { unit: category.unit }),
            ...(touched.target ? null : { target: category.defaultTarget }),
        });
    };

    const setTarget = (value: number) => {
        setTouched((t) => ({ ...t, target: true }));
        update({ target: Math.min(MAX_TARGET, Math.max(1, value)) });
    };

    const handleSubmit = () => {
        const error = validateGoalTitle(goal.title);
        setTitleError(error);
        if (!error) onSubmit({ ...goal, unit: goal.unit.trim() || getCategory(goal.category).unit });
    };

    return (
        <View style={styles.form}>
            <TextField label="Hedefin adı" value={goal.title} onChangeText={(title) => update({ title })} placeholder="Ör. Su içmek" maxLength={40} error={titleError} />

            <View>
                <Label text="Kategori" />
                <View style={styles.chips}>
                    {CATEGORIES.map((c) => (
                        <Chip key={c.key} label={c.label} icon={c.icon} color={c.color} selected={goal.category === c.key} onPress={() => selectCategory(c.key)} />
                    ))}
                </View>
            </View>

            <View style={styles.row}>
                <View style={styles.flex}>
                    <Label text="Günlük hedef" />
                    <View style={styles.stepper}>
                        <IconButton icon="remove" onPress={() => setTarget(goal.target - stepFor(goal.target - 1))} disabled={goal.target <= 1} label="Azalt" />
                        <TextField
                            value={String(goal.target)}
                            onChangeText={(text) => setTarget(Number(text.replace(/[^0-9]/g, '')) || 1)}
                            keyboardType="number-pad"
                            maxLength={3}
                            style={styles.flex}
                            inputStyle={styles.targetInput}
                            accessibilityLabel="Günlük hedef sayısı"
                        />
                        <IconButton icon="add" onPress={() => setTarget(goal.target + stepFor(goal.target))} disabled={goal.target >= MAX_TARGET} label="Artır" />
                    </View>
                </View>
                <View style={styles.unit}>
                    <Label text="Birim" />
                    <TextField
                        value={goal.unit}
                        onChangeText={(unit) => {
                            setTouched((t) => ({ ...t, unit: true }));
                            update({ unit });
                        }}
                        placeholder="bardak"
                        maxLength={12}
                    />
                </View>
            </View>

            <View>
                <Label text="Hangi günler?" />
                <DaysPicker value={goal.days} onChange={(days) => update({ days })} />
            </View>

            <View>
                <Label text="Tamamlayınca kazanılacak puan" />
                <View style={styles.chips}>
                    {POINT_OPTIONS.map((p) => (
                        <Chip key={p} label={`${p} puan`} selected={goal.points === p} onPress={() => update({ points: p })} />
                    ))}
                </View>
            </View>

            <View>
                <Label text="Önizleme" />
                <GoalCard goal={{ ...goal, title: goal.title || 'Hedefin adı' }} readOnly />
            </View>

            <Card style={styles.hint}>
                <AppText variant="caption" color={colors.textMuted}>
                    Bu hedef senin ve partnerinin listesine eklenir. Her biriniz kendi ilerlemesini ayrı işaretler.
                </AppText>
            </Card>

            <Button title={submitTitle} onPress={handleSubmit} loading={submitting} />
        </View>
    );
}

function Label({ text }: { text: string }) {
    const { colors } = useTheme();
    const styles = useMemo(() => makeStyles(colors), [colors]);
    return (
        <AppText variant="label" color={colors.textMuted} style={styles.label}>
            {text.toLocaleUpperCase('tr-TR')}
        </AppText>
    );
}

const makeStyles = (colors: Palette) =>
    StyleSheet.create({
        form: { gap: 18 },
        label: { marginBottom: 8, marginLeft: 4 },
        chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
        row: { flexDirection: 'row', gap: 12 },
        flex: { flex: 1 },
        stepper: { flexDirection: 'row', alignItems: 'center', gap: 8 },
        targetInput: { textAlign: 'center', paddingHorizontal: 0 },
        unit: { width: 110 },
        hint: { backgroundColor: colors.surfaceMuted, padding: 14 },
    });git --version