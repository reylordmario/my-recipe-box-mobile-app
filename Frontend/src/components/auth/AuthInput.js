// Rounded, icon-prefixed text input used across the auth screens.
// Supports a password show/hide toggle and an inline error message.
// `icon` is a HugeIcons icon object (from @hugeicons/core-free-icons).
import { useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react-native';
import ViewIcon from '@hugeicons/core-free-icons/dist/esm/ViewIcon';
import ViewOffSlashIcon from '@hugeicons/core-free-icons/dist/esm/ViewOffSlashIcon';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, radius, spacing } from '../../theme/colors';
import { fonts } from '../../theme/typography';

export default function AuthInput({
  icon,
  value,
  onChangeText,
  placeholder,
  error,
  secureTextEntry,
  ...rest
}) {
  const [hidden, setHidden] = useState(!!secureTextEntry);

  return (
    <View style={styles.wrap}>
      <View style={[styles.field, error && styles.fieldError]}>
        {!!icon && (
          <HugeiconsIcon
            icon={icon}
            size={18}
            color={colors.textMuted}
            style={styles.icon}
          />
        )}
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          secureTextEntry={hidden}
          autoCapitalize="none"
          autoCorrect={false}
          {...rest}
        />
        {secureTextEntry && (
          <Pressable
            onPress={() => setHidden((h) => !h)}
            hitSlop={8}
            accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
          >
            <HugeiconsIcon
              icon={hidden ? ViewOffSlashIcon : ViewIcon}
              size={18}
              color={colors.textMuted}
              style={styles.eye}
            />
          </Pressable>
        )}
      </View>
      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginBottom: spacing.md,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.border,
    paddingHorizontal: spacing.lg,
    height: 52,
  },
  fieldError: {
    borderColor: colors.danger,
    backgroundColor: colors.dangerSoft,
  },
  icon: {
    marginRight: spacing.sm,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
    fontFamily: fonts.regular,
    paddingVertical: 0,
  },
  eye: {
    marginLeft: spacing.sm,
  },
  error: {
    color: colors.danger,
    fontSize: 12,
    marginTop: spacing.xs,
    marginLeft: spacing.md,
    fontFamily: fonts.medium,
  },
});
