// Create-account screen with full validation and a terms checkbox.
import { useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react-native';
import Alert02Icon from '@hugeicons/core-free-icons/dist/esm/Alert02Icon';
import ChefIcon from '@hugeicons/core-free-icons/dist/esm/ChefIcon';
import LockPasswordIcon from '@hugeicons/core-free-icons/dist/esm/LockPasswordIcon';
import Mail01Icon from '@hugeicons/core-free-icons/dist/esm/Mail01Icon';
import Tick02Icon from '@hugeicons/core-free-icons/dist/esm/Tick02Icon';
import UserIcon from '@hugeicons/core-free-icons/dist/esm/UserIcon';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import AuthButton from '../../components/auth/AuthButton';
import AuthInput from '../../components/auth/AuthInput';
import AuthScreen from '../../components/auth/AuthScreen';
import { useAuth } from '../../context/AuthContext';
import { colors, radius, spacing } from '../../theme/colors';
import { fonts } from '../../theme/typography';
import { validateSignup } from '../../utils/validation';

export default function SignUpScreen({ onGoToLogin }) {
  const { signUp } = useAuth();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
  });
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((p) => ({ ...p, [key]: undefined }));
  };

  const handleSignUp = async () => {
    setFormError('');
    const fieldErrors = validateSignup({ ...form, acceptedTerms });
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length) return;

    setLoading(true);
    try {
      await signUp({
        name: form.name,
        email: form.email,
        password: form.password,
      });
      // On success the root swaps to the home screen automatically.
    } catch (e) {
      setFormError(e.message || 'Unable to create account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthScreen
      icon={ChefIcon}
      title={"Let's Create\nYour Account"}
      subtitle="Join and start saving your favorite recipes."
    >
      {!!formError && (
        <View style={styles.banner}>
          <HugeiconsIcon icon={Alert02Icon} size={16} color={colors.danger} />
          <Text style={styles.bannerText}>{formError}</Text>
        </View>
      )}

      <AuthInput
        icon={UserIcon}
        value={form.name}
        onChangeText={(t) => setField('name', t)}
        placeholder="Full name"
        autoCapitalize="words"
        error={errors.name}
      />

      <AuthInput
        icon={Mail01Icon}
        value={form.email}
        onChangeText={(t) => setField('email', t)}
        placeholder="Email address"
        keyboardType="email-address"
        error={errors.email}
      />

      <AuthInput
        icon={LockPasswordIcon}
        value={form.password}
        onChangeText={(t) => setField('password', t)}
        placeholder="Password"
        secureTextEntry
        error={errors.password}
      />

      <AuthInput
        icon={LockPasswordIcon}
        value={form.confirm}
        onChangeText={(t) => setField('confirm', t)}
        placeholder="Retype password"
        secureTextEntry
        error={errors.confirm}
      />

      <Pressable
        style={styles.termsRow}
        onPress={() => {
          setAcceptedTerms((v) => !v);
          if (errors.terms) setErrors((p) => ({ ...p, terms: undefined }));
        }}
      >
        <View style={[styles.checkbox, acceptedTerms && styles.checkboxOn]}>
          {acceptedTerms && (
            <HugeiconsIcon
              icon={Tick02Icon}
              size={14}
              color={colors.textInverse}
              strokeWidth={2.5}
            />
          )}
        </View>
        <Text style={styles.termsText}>
          I agree to the <Text style={styles.termsLink}>Terms & Privacy</Text>
        </Text>
      </Pressable>
      {!!errors.terms && <Text style={styles.termsError}>{errors.terms}</Text>}

      <AuthButton label="Sign Up" onPress={handleSignUp} loading={loading} />

      <Pressable onPress={onGoToLogin} style={styles.footer} hitSlop={6}>
        <Text style={styles.footerText}>
          Already have an account? <Text style={styles.footerLink}>Sign In</Text>
        </Text>
      </Pressable>
    </AuthScreen>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.dangerSoft,
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  bannerText: {
    flex: 1,
    color: colors.danger,
    fontSize: 13,
    fontFamily: fonts.semibold,
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
    marginBottom: spacing.sm,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: radius.sm,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  checkboxOn: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  termsText: {
    fontSize: 13,
    color: colors.textMuted,
  },
  termsLink: {
    color: colors.primary,
    fontFamily: fonts.semibold,
  },
  termsError: {
    color: colors.danger,
    fontSize: 12,
    marginBottom: spacing.sm,
    marginLeft: spacing.xs,
    fontFamily: fonts.medium,
  },
  footer: {
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  footerText: {
    fontSize: 14,
    color: colors.textMuted,
  },
  footerLink: {
    color: colors.primary,
    fontFamily: fonts.bold,
  },
});
