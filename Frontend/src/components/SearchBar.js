// Live search input. Filters the grid as the user types.
import { HugeiconsIcon } from '@hugeicons/react-native';
import Cancel01Icon from '@hugeicons/core-free-icons/dist/esm/Cancel01Icon';
import Search01Icon from '@hugeicons/core-free-icons/dist/esm/Search01Icon';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { colors, radius, spacing } from '../theme/colors';

export default function SearchBar({ value, onChangeText }) {
  return (
    <View style={styles.container}>
      <HugeiconsIcon
        icon={Search01Icon}
        size={18}
        color={colors.textMuted}
        style={styles.icon}
      />
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder="Search recipes or ingredients..."
        placeholderTextColor={colors.textMuted}
        autoCorrect={false}
        returnKeyType="search"
        clearButtonMode="while-editing"
        accessibilityLabel="Search recipes"
      />
      {value.length > 0 && (
        <Pressable
          onPress={() => onChangeText('')}
          hitSlop={8}
          accessibilityLabel="Clear search"
        >
          <HugeiconsIcon
            icon={Cancel01Icon}
            size={16}
            color={colors.textMuted}
            style={styles.clear}
          />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    height: 46,
  },
  icon: {
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
    paddingVertical: 0,
  },
  clear: {
    marginLeft: spacing.xs,
  },
});
