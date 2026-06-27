// Forgot-password screen. Mock-only: validates the email and shows a
// confirmation. When a backend exists, swap the success block for an API call.
import { useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react-native';
import ArrowLeft01Icon from '@hugeicons/core-free-icons/dist/esm/ArrowLeft01Icon';
import LockPasswordIcon from '@hugeicons/core-free-icons/dist/esm/LockPasswordIcon';
import Mail01Icon from '@hugeicons/core-free-icons/dist/esm/Mail01Icon';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import AuthButton from '../../components/auth/AuthButton';
import AuthInput from '../../components/auth/AuthInput';
import AuthScreen from '../../components/auth/AuthScreen';
import { colors, spacing } from '../../theme/colors';
import { fonts } from '../../theme/typography';
import { validateEmailOnly } from '../../utils/validation';

export default function ForgotPasswordScreen({ onGoToLogin }) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleReset = async () => {
    const errors = validateEmailOnly({ email });
    setError(errors.email || '');
    if (errors.email) return;

    setLoading(true);
    // Simulated request. Replace with a real call when the backend is ready.
    setTimeout(() => {
      setLoading(false);
      Alert.alert(
        'Check your email',
        `If an account exists for ${email.trim()}, we've sent reset instructions.`,
        [{ text: 'Back to Login', onPress: onGoToLogin }]
      );
    }, 600);
  };

  return (
    <AuthScreen
      icon={LockPasswordIcon}
      title="Forgot Password?"
      subtitle="No worries, we'll send you reset instructions."
    >
      <AuthInput
        icon={Mail01Icon}
        value={email}
        onChangeText={(t) => {
          setEmail(t);
          if (error) setError('');
        }}
        placeholder="Email address"
        keyboardType="email-address"
        error={error}
      />

      <AuthButton label="Reset Password" onPress={handleReset} loading={loading} />

      <Pressable onPress={onGoToLogin} style={styles.footer} hitSlop={6}>
        <View style={styles.footerRow}>
          <HugeiconsIcon icon={ArrowLeft01Icon} size={16} color={colors.primary} />
          <Text style={styles.footerLink}>Back to Login</Text>
        </View>
      </Pressable>
    </AuthScreen>
  );
}

const styles = StyleSheet.create({
  footer: {
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  footerLink: {
    color: colors.primary,
    fontSize: 14,
    fontFamily: fonts.bold,
  },
});
