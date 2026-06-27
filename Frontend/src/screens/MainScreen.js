// Authenticated shell: hosts the Recipes and Map tabs with a bottom tab bar.
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import TabBar from '../components/TabBar';
import HomeScreen from './HomeScreen';
import MapScreen from './MapScreen';
import { colors } from '../theme/colors';

export default function MainScreen() {
  const [tab, setTab] = useState('recipes');

  return (
    <View style={styles.root}>
      <View style={styles.content}>
        {tab === 'recipes' ? <HomeScreen /> : <MapScreen />}
      </View>
      <TabBar active={tab} onChange={setTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1 },
});
