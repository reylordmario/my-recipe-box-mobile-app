// Top navigation bar: app name on the left, "Add Recipe" + logout on the right.
import { HugeiconsIcon } from '@hugeicons/react-native';
import AddCircleIcon from '@hugeicons/core-free-icons/dist/esm/AddCircleIcon';
import ChefHatIcon from '@hugeicons/core-free-icons/dist/esm/ChefHatIcon';
import Logout01Icon from '@hugeicons/core-free-icons/dist/esm/Logout01Icon';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../theme/colors';

export default function Header({ onAddPress, onLogout }) {
  return (
    <View style={styles.container}>
      <View style={styles.brand}>
        <View style={styles.logo}>
          <HugeiconsIcon icon={ChefHatIcon} size={22} color={colors.primary} />
        </View>
        <Text style={styles.title} numberOfLines={1}>
          My Recipe Box
        </Text>
      </View>

      <View style={styles.actions}>
        <Pressable
          onPress={onAddPress}
          style={({ pressed }) => [styles.addBtn, pressed && styles.addBtnPressed]}
          accessibilityRole="button"
          accessibilityLabel="Add a recipe"
          hitSlop={6}
        >
          <HugeiconsIcon
            icon={AddCircleIcon}
            size={18}
            color={colors.textInverse}
            style={styles.addBtnPlus}
          />
          <Text style={styles.addBtnText}>Add</Text>
        </Pressable>

        {!!onLogout && (
          <Pressable
            onPress={onLogout}
            style={({ pressed }) => [styles.iconBtn, pressed && styles.iconBtnPressed]}
            accessibilityRole="button"
            accessibilityLabel="Log out"
            hitSlop={6}
          >
            <HugeiconsIcon icon={Logout01Icon} size={18} color={colors.danger} />
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
  },
  logo: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text,
    flexShrink: 1,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
  },
  addBtnPressed: {
    backgroundColor: colors.primaryDark,
  },
  addBtnPlus: {
    marginRight: 4,
  },
  addBtnText: {
    color: colors.textInverse,
    fontWeight: '700',
    fontSize: 14,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtnPressed: {
    backgroundColor: colors.dangerSoft,
  },
});
