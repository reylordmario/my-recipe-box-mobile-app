// Main screen: header, search, category filters, and the responsive recipe
// grid. Owns the search/filter state and orchestrates the modals + toast.
import { useMemo, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react-native';
import WavingHand01Icon from '@hugeicons/core-free-icons/dist/esm/WavingHand01Icon';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '../context/AuthContext';

import AddRecipeModal from '../components/AddRecipeModal';
import CategoryFilter from '../components/CategoryFilter';
import EmptyState from '../components/EmptyState';
import Header from '../components/Header';
import RecipeCard from '../components/RecipeCard';
import RecipeDetailModal from '../components/RecipeDetailModal';
import SearchBar from '../components/SearchBar';
import Toast from '../components/Toast';
import { useRecipes } from '../hooks/useRecipes';
import { filterRecipes } from '../utils/filterRecipes';
import { colors, spacing } from '../theme/colors';

// Responsive columns: phone 1, tablet 2, large 3 (matches the web breakpoints).
function getColumns(width) {
  if (width >= 900) return 3;
  if (width >= 600) return 2;
  return 1;
}

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const columns = getColumns(width);

  const { recipes, status, addRecipe } = useRecipes();
  const { user, signOut } = useAuth();
  const firstName = user?.name ? user.name.split(' ')[0] : 'there';

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const [addVisible, setAddVisible] = useState(false);
  const [selected, setSelected] = useState(null);
  const [toast, setToast] = useState({ visible: false, message: '' });

  const visibleRecipes = useMemo(
    () => filterRecipes(recipes, { query, category }),
    [recipes, query, category]
  );

  const handleAdd = async (data) => {
    await addRecipe(data);
    setAddVisible(false);
    setToast({ visible: true, message: `"${data.title}" added!` });
  };

  const handleLogout = () => {
    Alert.alert('Log out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: signOut },
    ]);
  };

  const renderHeader = () => (
    <View style={styles.controls}>
      <View style={styles.greetingRow}>
        <Text style={styles.greeting}>Hi, {firstName}!</Text>
        <HugeiconsIcon icon={WavingHand01Icon} size={20} color={colors.primary} />
      </View>
      <Text style={styles.subtitle}>What will you cook today?</Text>
      <SearchBar value={query} onChangeText={setQuery} />
      <View style={styles.filters}>
        <CategoryFilter active={category} onSelect={setCategory} />
      </View>
      {status === 'success' && (
        <Text style={styles.resultCount}>
          {visibleRecipes.length}{' '}
          {visibleRecipes.length === 1 ? 'recipe' : 'recipes'}
        </Text>
      )}
    </View>
  );

  const renderBody = () => {
    if (status === 'loading') {
      return (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.loadingText}>Loading recipes…</Text>
        </View>
      );
    }

    if (status === 'error') {
      return (
        <EmptyState
          title="Couldn't load recipes"
          message="Please check your connection and try again."
        />
      );
    }

    return (
      <FlatList
        // Re-mount when column count changes (FlatList requires this).
        key={`cols-${columns}`}
        data={visibleRecipes}
        keyExtractor={(item) => item.id}
        numColumns={columns}
        renderItem={({ item }) => (
          <View style={[styles.cardWrap, columns > 1 && styles.cardWrapGrid]}>
            <RecipeCard recipe={item} onPress={setSelected} />
          </View>
        )}
        columnWrapperStyle={columns > 1 ? styles.columnWrapper : undefined}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={
          <EmptyState
            title="No recipes found"
            message="Try a different search or category — or add a new recipe."
          />
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      />
    );
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Header onAddPress={() => setAddVisible(true)} onLogout={handleLogout} />

      {renderBody()}

      <AddRecipeModal
        visible={addVisible}
        onClose={() => setAddVisible(false)}
        onSubmit={handleAdd}
      />

      <RecipeDetailModal
        visible={!!selected}
        recipe={selected}
        onClose={() => setSelected(null)}
      />

      <Toast
        visible={toast.visible}
        message={toast.message}
        onHide={() => setToast({ visible: false, message: '' })}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  controls: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  greetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  greeting: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textMuted,
    marginTop: 2,
    marginBottom: spacing.md,
  },
  filters: {
    marginTop: spacing.md,
  },
  resultCount: {
    marginTop: spacing.md,
    marginBottom: spacing.xs,
    fontSize: 13,
    color: colors.textMuted,
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  columnWrapper: {
    gap: spacing.md,
  },
  cardWrap: {
    marginBottom: spacing.md,
  },
  cardWrapGrid: {
    flex: 1,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    marginTop: spacing.md,
    color: colors.textMuted,
    fontSize: 14,
  },
});
