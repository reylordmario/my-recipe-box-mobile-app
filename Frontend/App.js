import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AuthProvider, useAuth } from './src/context/AuthContext';
import MainScreen from './src/screens/MainScreen';
import AuthFlow from './src/screens/auth/AuthFlow';
import { colors } from './src/theme/colors';
import { ralewayFonts } from './src/theme/typography';

function Splash() {
  return (
    <View style={styles.splash}>
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  );
}

// Decides which experience to show based on auth state.
function Root() {
  const { status } = useAuth();
  if (status === 'loading') return <Splash />;
  return status === 'authed' ? <MainScreen /> : <AuthFlow />;
}

export default function App() {
  const [fontsLoaded] = useFonts(ralewayFonts);

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      {fontsLoaded ? (
        <AuthProvider>
          <Root />
        </AuthProvider>
      ) : (
        <Splash />
      )}
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
});
