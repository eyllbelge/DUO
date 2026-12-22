import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

import { getCategory } from '@/constants/categories';

// Hedef kategorisinin renkli ikon balonu
export default function CategoryIcon({ category, size = 44 }: { category: string; size?: number }) {
  const { icon, color } = getCategory(category);
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.36,
        backgroundColor: `${color}22`,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Ionicons name={icon} size={size * 0.48} color={color} />
    </View>
  );
}
