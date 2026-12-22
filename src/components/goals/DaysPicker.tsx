import { StyleSheet, View } from 'react-native';

import { Chip } from '@/components/ui';
import { SHORT_DAYS } from '@/utils/date';

// Hedefin aktif olduğu günlerin seçimi. Liste Pazartesiden başlar.
const ORDER = [1, 2, 3, 4, 5, 6, 0];
const WEEKDAYS = [1, 2, 3, 4, 5];
const ALL = [0, 1, 2, 3, 4, 5, 6];

const sameDays = (a: number[], b: number[]) => a.length === b.length && b.every((d) => a.includes(d));

export default function DaysPicker({ value, onChange }: { value: number[]; onChange: (days: number[]) => void }) {
  const toggle = (day: number) => {
    const next = value.includes(day) ? value.filter((d) => d !== day) : [...value, day];
    if (next.length > 0) onChange(next); // en az bir gün seçili kalmalı
  };

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        {ORDER.map((day) => (
          <Chip key={day} label={SHORT_DAYS[day]} small selected={value.includes(day)} onPress={() => toggle(day)} />
        ))}
      </View>
      <View style={styles.presets}>
        <Chip label="Her gün" selected={sameDays(value, ALL)} onPress={() => onChange(ALL)} />
        <Chip label="Hafta içi" selected={sameDays(value, WEEKDAYS)} onPress={() => onChange(WEEKDAYS)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  presets: { flexDirection: 'row', gap: 8 },
});
