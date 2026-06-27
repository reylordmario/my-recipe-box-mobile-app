// Bottom-sheet style modal: shows a restaurant, the recipe it serves, and
// lets the user rate the Taste and the Restaurant (1-5 stars each).
import { useEffect, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react-native';
import Cancel01Icon from '@hugeicons/core-free-icons/dist/esm/Cancel01Icon';
import Location01Icon from '@hugeicons/core-free-icons/dist/esm/Location01Icon';
import {
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { getCategoryTheme } from '../constants/categories';
import { colors, radius, spacing } from '../theme/colors';
import { fonts } from '../theme/typography';
import StarRating from './StarRating';

export default function RestaurantRatingModal({
  visible,
  restaurant,
  recipe,
  existing,
  onClose,
  onSave,
}) {
  const [taste, setTaste] = useState(0);
  const [place, setPlace] = useState(0);
  const [saving, setSaving] = useState(false);

  // Reset the form to the saved values whenever a new restaurant is opened.
  useEffect(() => {
    setTaste(existing?.taste || 0);
    setPlace(existing?.restaurant || 0);
    setSaving(false);
  }, [restaurant, existing]);

  if (!restaurant) return null;
  const theme = getCategoryTheme(recipe?.category);

  const handleSave = async () => {
    setSaving(true);
    await onSave(restaurant.id, { taste, restaurant: place });
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        {/* Stop taps inside the sheet from closing it */}
        <Pressable style={styles.sheet} onPress={() => {}}>
          <View style={styles.handle} />

          <View style={styles.headerRow}>
            <View style={styles.titleWrap}>
              <Text style={styles.name}>{restaurant.name}</Text>
              <View style={styles.addressRow}>
                <HugeiconsIcon icon={Location01Icon} size={13} color={colors.textMuted} />
                <Text style={styles.address}>{restaurant.address}</Text>
              </View>
            </View>
            <Pressable onPress={onClose} hitSlop={8} accessibilityLabel="Close">
              <HugeiconsIcon icon={Cancel01Icon} size={22} color={colors.textMuted} />
            </Pressable>
          </View>

          {!!recipe && (
            <View style={styles.recipeRow}>
              {recipe.image ? (
                <Image source={{ uri: recipe.image }} style={styles.recipeThumb} />
              ) : (
                <View style={[styles.recipeThumb, { backgroundColor: theme.bg }]}>
                  <HugeiconsIcon icon={theme.icon} size={24} color={theme.fg} />
                </View>
              )}
              <View style={styles.recipeInfo}>
                <Text style={styles.serves}>Serves</Text>
                <Text style={styles.recipeTitle}>{recipe.title}</Text>
              </View>
            </View>
          )}

          <View style={styles.ratingBlock}>
            <Text style={styles.ratingLabel}>Rate the taste</Text>
            <StarRating value={taste} onChange={setTaste} />
          </View>

          <View style={styles.ratingBlock}>
            <Text style={styles.ratingLabel}>Rate the restaurant</Text>
            <StarRating value={place} onChange={setPlace} />
          </View>

          <Pressable
            onPress={handleSave}
            disabled={saving || (taste === 0 && place === 0)}
            style={({ pressed }) => [
              styles.saveBtn,
              pressed && styles.saveBtnPressed,
              (saving || (taste === 0 && place === 0)) && styles.saveBtnDisabled,
            ]}
          >
            <Text style={styles.saveText}>
              {saving ? 'Saving…' : existing ? 'Update rating' : 'Submit rating'}
            </Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.lg * 1.5,
    borderTopRightRadius: radius.lg * 1.5,
    padding: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  handle: {
    alignSelf: 'center',
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.border,
    marginBottom: spacing.lg,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  titleWrap: { flex: 1, marginRight: spacing.md },
  name: { fontSize: 20, fontWeight: '800', color: colors.text },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  address: { fontSize: 13, color: colors.textMuted },
  recipeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: radius.md,
    padding: spacing.sm,
    marginTop: spacing.lg,
  },
  recipeThumb: {
    width: 52,
    height: 52,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
    resizeMode: 'cover',
  },
  recipeInfo: { flex: 1 },
  serves: {
    fontSize: 11,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    fontWeight: '700',
  },
  recipeTitle: { fontSize: 15, fontWeight: '700', color: colors.text },
  ratingBlock: { marginTop: spacing.xl },
  ratingLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  saveBtn: {
    marginTop: spacing.xl,
    height: 50,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnPressed: { backgroundColor: colors.primaryDark },
  saveBtnDisabled: { opacity: 0.5 },
  saveText: {
    color: colors.textInverse,
    fontSize: 16,
    fontFamily: fonts.bold,
  },
});
