// Tiny state-based navigator for the auth screens (no external nav library
// needed for three screens). Swaps between Login / Sign Up / Forgot.
import { useState } from 'react';
import ForgotPasswordScreen from './ForgotPasswordScreen';
import LoginScreen from './LoginScreen';
import SignUpScreen from './SignUpScreen';

export default function AuthFlow() {
  const [screen, setScreen] = useState('login'); // 'login' | 'signup' | 'forgot'

  if (screen === 'signup') {
    return <SignUpScreen onGoToLogin={() => setScreen('login')} />;
  }
  if (screen === 'forgot') {
    return <ForgotPasswordScreen onGoToLogin={() => setScreen('login')} />;
  }
  return (
    <LoginScreen
      onGoToSignUp={() => setScreen('signup')}
      onGoToForgot={() => setScreen('forgot')}
    />
  );
}
