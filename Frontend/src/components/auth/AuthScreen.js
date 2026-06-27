// Shared layout for auth screens: a green hero up top (title, subtitle, icon)
// and a scrollable, keyboard-aware form area below.
// `icon` is a HugeIcons icon object (from @hugeicons/core-free-icons).
import { HugeiconsIcon } from '@hugeicons/react-native';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radius, spacing } from '../../theme/colors';
import { fonts } from '../../theme/typography';

export default function AuthScreen({ icon, title, subtitle, children }) {
  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.heroSafe} edges={['top']}>
        <View style={styles.hero}>
          <View style={styles.badge}>
            <HugeiconsIcon icon={icon} size={38} color={colors.textInverse} />
          </View>
          <Text style={styles.title}>{title}</Text>
          {!!subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>
      </SafeAreaView>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.formContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.primary,
  },
  flex: {
    flex: 1,
  },
  heroSafe: {
    backgroundColor: colors.primary,
  },
  hero: {
    alignItems: 'center',
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxl,
    paddingHorizontal: spacing.xl,
  },
  badge: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  title: {
    fontSize: 28,
    color: colors.textInverse,
    fontFamily: fonts.extrabold,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
    fontFamily: fonts.regular,
    textAlign: 'center',
    marginTop: spacing.sm,
    lineHeight: 20,
  },
  formContent: {
    backgroundColor: colors.background,
    borderTopLeftRadius: radius.lg * 2,
    borderTopRightRadius: radius.lg * 2,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxl * 1.5,
    flexGrow: 1,
  },
});
