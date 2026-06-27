// Reusable 5-star rating. Tappable when editable; static otherwise.
import { HugeiconsIcon } from '@hugeicons/react-native';
import StarIcon from '@hugeicons/core-free-icons/dist/esm/StarIcon';
import { Pressable, StyleSheet, View } from 'react-native';
import { colors } from '../theme/colors';

const GOLD = '#f5a623';

export default function StarRating({
  value = 0,
  onChange,
  size = 30,
  editable = true,
}) {
  return (
    <View style={styles.row}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Pressable
          key={n}
          disabled={!editable}
          onPress={() => onChange && onChange(n)}
          hitSlop={4}
          style={styles.star}
          accessibilityRole="button"
          accessibilityLabel={`${n} star${n > 1 ? 's' : ''}`}
        >
          <HugeiconsIcon
            icon={StarIcon}
            size={size}
            color={n <= value ? GOLD : colors.border}
          />
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  star: {
    paddingHorizontal: 3,
  },
});
