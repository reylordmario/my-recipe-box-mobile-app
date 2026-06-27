// Friendly placeholder shown when no recipes match the current filters.
import { HugeiconsIcon } from '@hugeicons/react-native';
import Restaurant01Icon from '@hugeicons/core-free-icons/dist/esm/Restaurant01Icon';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../theme/colors';

export default function EmptyState({ title, message }) {
  return (
    <View style={styles.container}>
      <HugeiconsIcon
        icon={Restaurant01Icon}
        size={44}
        color={colors.textMuted}
        style={styles.emoji}
      />
      <Text style={styles.title}>{title}</Text>
      {!!message && <Text style={styles.message}>{message}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxl * 1.5,
    paddingHorizontal: spacing.xl,
  },
  emoji: {
    marginBottom: spacing.md,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  message: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
  },
});
