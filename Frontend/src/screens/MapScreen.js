// Food Map: a stylized map area with restaurant pins clustered in a "food
// district". Tap a pin to rate the taste and the restaurant.
//
// NOTE: This is a lightweight, dependency-free map so it works in Expo Go on
// Android without a Google Maps API key. To switch to a real map later, drop
// in `react-native-maps` and feed it real lat/lng coordinates — the pin +
// rating modal logic here stays the same.
import { useEffect, useMemo, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react-native';
import Location01Icon from '@hugeicons/core-free-icons/dist/esm/Location01Icon';
import StarIcon from '@hugeicons/core-free-icons/dist/esm/StarIcon';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import RestaurantRatingModal from '../components/RestaurantRatingModal';
import Toast from '../components/Toast';
import { getCategoryTheme } from '../constants/categories';
import { mockRestaurants } from '../data/mockRestaurants';
import { useRecipes } from '../hooks/useRecipes';
import { getRatings, saveRating } from '../api/ratingsApi';
import { colors, radius, spacing } from '../theme/colors';

const GOLD = '#f5a623';

export default function MapScreen() {
  const { recipes } = useRecipes();
  const [ratings, setRatings] = useState({});
  const [selected, setSelected] = useState(null);
  const [toast, setToast] = useState({ visible: false, message: '' });

  const recipesById = useMemo(() => {
    const map = {};
    recipes.forEach((r) => {
      map[r.id] = r;
    });
    return map;
  }, [recipes]);

  useEffect(() => {
    getRatings().then(setRatings).catch(() => {});
  }, []);

  const handleSave = async (restaurantId, rating) => {
    const saved = await saveRating(restaurantId, rating);
    setRatings((prev) => ({ ...prev, [restaurantId]: saved }));
    setSelected(null);
    setToast({ visible: true, message: 'Thanks for your rating!' });
  };

  const avgFor = (id) => {
    const r = ratings[id];
    if (!r) return null;
    const vals = [r.taste, r.restaurant].filter((n) => n > 0);
    if (!vals.length) return null;
    return (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Food Map</Text>
        <Text style={styles.subtitle}>
          Tap a pin to rate the taste & the restaurant
        </Text>
      </View>

      <View style={styles.map}>
        {/* Stylized map backdrop */}
        <View style={[styles.water]} />
        <View style={[styles.park]} />
        <View style={[styles.roadH, { top: '28%' }]} />
        <View style={[styles.roadH, { top: '66%' }]} />
        <View style={[styles.roadV, { left: '40%' }]} />
        <View style={[styles.roadV, { left: '70%' }]} />

        {/* District label */}
        <View style={styles.districtTag}>
          <Text style={styles.districtText}>🍽️ Food District</Text>
        </View>

        {/* Restaurant pins */}
        {mockRestaurants.map((rest) => {
          const recipe = recipesById[rest.recipeId];
          const theme = getCategoryTheme(recipe?.category);
          const avg = avgFor(rest.id);
          return (
            <Pressable
              key={rest.id}
              onPress={() => setSelected(rest)}
              style={[styles.pin, { left: `${rest.x}%`, top: `${rest.y}%` }]}
              accessibilityRole="button"
              accessibilityLabel={`${rest.name}, tap to rate`}
            >
              <View style={[styles.pinBadge, { borderColor: theme.fg }]}>
                <HugeiconsIcon icon={theme.icon} size={20} color={theme.fg} />
              </View>
              <View style={[styles.pinTip, { borderTopColor: theme.fg }]} />
              <View style={styles.pinLabel}>
                <Text style={styles.pinLabelText} numberOfLines={1}>
                  {rest.name}
                </Text>
                {avg && (
                  <View style={styles.pinRatingRow}>
                    <HugeiconsIcon icon={StarIcon} size={10} color={GOLD} />
                    <Text style={styles.pinRatingText}>{avg}</Text>
                  </View>
                )}
              </View>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.legend}>
        <HugeiconsIcon icon={Location01Icon} size={16} color={colors.primary} />
        <Text style={styles.legendText}>
          {mockRestaurants.length} restaurants serving your recipes nearby
        </Text>
      </View>

      <RestaurantRatingModal
        visible={!!selected}
        restaurant={selected}
        recipe={selected ? recipesById[selected.recipeId] : null}
        existing={selected ? ratings[selected.id] : null}
        onClose={() => setSelected(null)}
        onSave={handleSave}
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
  safe: { flex: 1, backgroundColor: colors.background },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  title: { fontSize: 22, fontWeight: '800', color: colors.text },
  subtitle: { fontSize: 13, color: colors.textMuted, marginTop: 2 },

  map: {
    flex: 1,
    margin: spacing.lg,
    marginTop: spacing.sm,
    borderRadius: radius.lg,
    backgroundColor: '#e9f0ea',
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    position: 'relative',
  },
  water: {
    position: 'absolute',
    right: '4%',
    top: '6%',
    width: '26%',
    height: '20%',
    backgroundColor: '#cfe6f2',
    borderRadius: 14,
  },
  park: {
    position: 'absolute',
    left: '5%',
    top: '70%',
    width: '28%',
    height: '24%',
    backgroundColor: '#d4ecd7',
    borderRadius: 14,
  },
  roadH: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 16,
    backgroundColor: '#fbfdfb',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#dde6e0',
  },
  roadV: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 16,
    backgroundColor: '#fbfdfb',
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#dde6e0',
  },
  districtTag: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    backgroundColor: 'rgba(255,255,255,0.85)',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  districtText: { fontSize: 11, fontWeight: '700', color: colors.textMuted },

  pin: {
    position: 'absolute',
    width: 96,
    alignItems: 'center',
    // Anchor the pin tip on the coordinate.
    transform: [{ translateX: -48 }, { translateY: -64 }],
  },
  pinBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  pinTip: {
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderTopWidth: 9,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    marginTop: -1,
  },
  pinLabel: {
    marginTop: 2,
    backgroundColor: 'rgba(255,255,255,0.92)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: radius.sm,
    maxWidth: 96,
    alignItems: 'center',
  },
  pinLabelText: { fontSize: 10, fontWeight: '700', color: colors.text },
  pinRatingRow: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  pinRatingText: { fontSize: 10, fontWeight: '700', color: colors.textMuted },

  legend: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingBottom: spacing.md,
  },
  legendText: { fontSize: 13, color: colors.textMuted, fontWeight: '600' },
});
