// Lightweight, self-dismissing toast for success/info feedback.
import { useEffect, useRef } from 'react';
import { HugeiconsIcon } from '@hugeicons/react-native';
import Alert02Icon from '@hugeicons/core-free-icons/dist/esm/Alert02Icon';
import CheckmarkCircle02Icon from '@hugeicons/core-free-icons/dist/esm/CheckmarkCircle02Icon';
import { Animated, StyleSheet, Text } from 'react-native';
import { colors, radius, spacing } from '../theme/colors';

export default function Toast({ visible, message, type = 'success', onHide }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    if (!visible) return;

    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 20,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start(() => onHide && onHide());
    }, 2200);

    return () => clearTimeout(timer);
  }, [visible, message, opacity, translateY, onHide]);

  if (!visible) return null;

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.toast,
        type === 'error' && styles.toastError,
        { opacity, transform: [{ translateY }] },
      ]}
    >
      <HugeiconsIcon
        icon={type === 'error' ? Alert02Icon : CheckmarkCircle02Icon}
        size={18}
        color={colors.textInverse}
        style={styles.icon}
      />
      <Text style={styles.text}>{message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    left: spacing.xl,
    right: spacing.xl,
    bottom: spacing.xxl,
    backgroundColor: colors.text,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  toastError: {
    backgroundColor: colors.danger,
  },
  icon: {
    marginRight: spacing.sm,
  },
  text: {
    color: colors.textInverse,
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
});
