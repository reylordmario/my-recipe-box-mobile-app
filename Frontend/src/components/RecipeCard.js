// A single recipe card: soft category banner, then title, category tag,
// prep time, and the one-line description.
import { HugeiconsIcon } from '@hugeicons/react-native';
import Clock01Icon from '@hugeicons/core-free-icons/dist/esm/Clock01Icon';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { getCategoryTheme } from '../constants/categories';
import { colors, radius, spacing } from '../theme/colors';

export default function RecipeCard({ recipe, onPress }) {
  const theme = getCategoryTheme(recipe.category);

  return (
    <Pressable
      onPress={() => onPress(recipe)}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      accessibilityRole="button"
      accessibilityLabel={`${recipe.title}, ${recipe.category}`}
    >
      {/* Photo if provided, else a soft color banner with the category icon */}
      {recipe.image ? (
        <Image source={{ uri: recipe.image }} style={styles.bannerImage} />
      ) : (
        <View style={[styles.banner, { backgroundColor: theme.bg }]}>
          <HugeiconsIcon icon={theme.icon} size={30} color={theme.fg} />
          <Text style={[styles.bannerLabel, { color: theme.fg }]}>
            {recipe.category}
          </Text>
        </View>
      )}

      <View style={styles.body}>
        <Text style={styles.title} numberOfLines={1}>
          {recipe.title}
        </Text>

        <View style={styles.metaRow}>
          <View style={[styles.tag, { backgroundColor: theme.bg }]}>
            <Text style={[styles.tagText, { color: theme.fg }]}>
              {recipe.category}
            </Text>
          </View>
          <View style={styles.timeRow}>
            <HugeiconsIcon icon={Clock01Icon} size={14} color={colors.textMuted} />
            <Text style={styles.time}>{recipe.prepTime} min</Text>
          </View>
        </View>

        <Text style={styles.description} numberOfLines={2}>
          {recipe.description}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    // Subtle elevation across platforms
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cardPressed: {
    opacity: 0.85,
  },
  banner: {
    height: 88,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerImage: {
    height: 130,
    width: '100%',
    resizeMode: 'cover',
  },
  bannerLabel: {
    marginTop: 2,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  body: {
    padding: spacing.md,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  tag: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '700',
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  time: {
    fontSize: 12,
    color: colors.textMuted,
    fontWeight: '600',
  },
  description: {
    fontSize: 13,
    lineHeight: 18,
    color: colors.textMuted,
  },
});
