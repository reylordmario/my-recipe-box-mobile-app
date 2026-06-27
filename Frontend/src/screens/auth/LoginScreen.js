// Sign-in screen. Validates format, then checks credentials via AuthContext.
import { useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react-native';
import Alert02Icon from '@hugeicons/core-free-icons/dist/esm/Alert02Icon';
import ChefHatIcon from '@hugeicons/core-free-icons/dist/esm/ChefHatIcon';
import LockPasswordIcon from '@hugeicons/core-free-icons/dist/esm/LockPasswordIcon';
import Mail01Icon from '@hugeicons/core-free-icons/dist/esm/Mail01Icon';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import AuthButton from '../../components/auth/AuthButton';
import AuthInput from '../../components/auth/AuthInput';
import AuthScreen from '../../components/auth/AuthScreen';
import { useAuth } from '../../context/AuthContext';
import { colors, spacing } from '../../theme/colors';
import { fonts } from '../../theme/typography';
import { validateLogin } from '../../utils/validation';

export default function LoginScreen({ onGoToSignUp, onGoToForgot }) {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setFormError('');
    const fieldErrors = validateLogin({ email, password });
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length) return;

    setLoading(true);
    try {
      await signIn({ email, password });
      // On success, the app root swaps to the home screen automatically.
    } catch (e) {
      setFormError(e.message || 'Unable to sign in.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthScreen
      icon={ChefHatIcon}
      title="My Recipe Box"
      subtitle="Welcome back! Sign in to your kitchen."
    >
      {!!formError && (
        <View style={styles.banner}>
          <HugeiconsIcon icon={Alert02Icon} size={16} color={colors.danger} />
          <Text style={styles.bannerText}>{formError}</Text>
        </View>
      )}

      <AuthInput
        icon={Mail01Icon}
        value={email}
        onChangeText={(t) => {
          setEmail(t);
          if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
        }}
        placeholder="Email address"
        keyboardType="email-address"
        error={errors.email}
      />

      <AuthInput
        icon={LockPasswordIcon}
        value={password}
        onChangeText={(t) => {
          setPassword(t);
          if (errors.password) setErrors((p) => ({ ...p, password: undefined }));
        }}
        placeholder="Password"
        secureTextEntry
        error={errors.password}
      />

      <Pressable
        onPress={onGoToForgot}
        hitSlop={6}
        style={styles.forgotWrap}
      >
        <Text style={styles.forgot}>Forgot Password?</Text>
      </Pressable>

      <AuthButton label="Login" onPress={handleLogin} loading={loading} />

      <View style={styles.dividerRow}>
        <View style={styles.divider} />
        <Text style={styles.dividerText}>or</Text>
        <View style={styles.divider} />
      </View>

      <AuthButton
        label="Create an account"
        variant="outline"
        onPress={onGoToSignUp}
      />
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
  forgotWrap: {
    alignSelf: 'flex-end',
    marginBottom: spacing.md,
  },
  forgot: {
    color: colors.primary,
    fontSize: 13,
    fontFamily: fonts.semibold,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.lg,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dividerText: {
    marginHorizontal: spacing.md,
    color: colors.textMuted,
    fontSize: 13,
  },
});
