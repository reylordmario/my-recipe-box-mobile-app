// Full-screen modal showing a single recipe's complete details.
import { HugeiconsIcon } from '@hugeicons/react-native';
import Cancel01Icon from '@hugeicons/core-free-icons/dist/esm/Cancel01Icon';
import Clock01Icon from '@hugeicons/core-free-icons/dist/esm/Clock01Icon';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getCategoryTheme } from '../constants/categories';
import { colors, radius, spacing } from '../theme/colors';

export default function RecipeDetailModal({ visible, recipe, onClose }) {
  if (!recipe) return null;
  const theme = getCategoryTheme(recipe.category);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      onRequestClose={onClose}
      presentationStyle="pageSheet"
    >
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <View style={styles.headerRow}>
          <Text style={styles.headerTitle} numberOfLines={1}>
            Recipe
          </Text>
          <Pressable onPress={onClose} hitSlop={8} accessibilityLabel="Close">
            <HugeiconsIcon icon={Cancel01Icon} size={22} color={colors.textMuted} />
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          {recipe.image ? (
            <Image source={{ uri: recipe.image }} style={styles.bannerImage} />
          ) : (
            <View style={[styles.banner, { backgroundColor: theme.bg }]}>
              <HugeiconsIcon icon={theme.icon} size={56} color={theme.fg} />
            </View>
          )}

          <Text style={styles.title}>{recipe.title}</Text>

          <View style={styles.metaRow}>
            <View style={[styles.tag, { backgroundColor: theme.bg }]}>
              <Text style={[styles.tagText, { color: theme.fg }]}>
                {recipe.category}
              </Text>
            </View>
            <View style={styles.timeRow}>
              <HugeiconsIcon icon={Clock01Icon} size={15} color={colors.textMuted} />
              <Text style={styles.time}>{recipe.prepTime} min</Text>
            </View>
          </View>

          <Text style={styles.description}>{recipe.description}</Text>

          <Text style={styles.sectionTitle}>Ingredients</Text>
          {recipe.ingredients.map((item, i) => (
            <View key={i} style={styles.ingredientRow}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.ingredientText}>{item}</Text>
            </View>
          ))}

          <Text style={styles.sectionTitle}>Instructions</Text>
          {recipe.instructions.map((step, i) => (
            <View key={i} style={styles.stepRow}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{i + 1}</Text>
              </View>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  banner: {
    height: 140,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  bannerImage: {
    height: 200,
    width: '100%',
    borderRadius: radius.lg,
    marginBottom: spacing.lg,
    resizeMode: 'cover',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text,
    marginBottom: spacing.sm,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  tag: {
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '700',
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  time: {
    fontSize: 13,
    color: colors.textMuted,
    fontWeight: '600',
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.textMuted,
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  ingredientRow: {
    flexDirection: 'row',
    marginBottom: spacing.xs,
  },
  bullet: {
    color: colors.primary,
    fontSize: 16,
    marginRight: spacing.sm,
    lineHeight: 22,
  },
  ingredientText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    color: colors.text,
  },
  stepRow: {
    flexDirection: 'row',
    marginBottom: spacing.md,
    alignItems: 'flex-start',
  },
  stepNumber: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  stepNumberText: {
    color: colors.primaryDark,
    fontWeight: '800',
    fontSize: 13,
  },
  stepText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    color: colors.text,
  },
});
