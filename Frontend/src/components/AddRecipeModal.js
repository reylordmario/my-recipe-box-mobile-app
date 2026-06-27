// Modal form for adding a new recipe. Includes all fields, validation, and
// a confirm-on-discard guard so users don't lose their input by accident.
import { useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react-native';
import ImageAdd02Icon from '@hugeicons/core-free-icons/dist/esm/ImageAdd02Icon';
import Cancel01Icon from '@hugeicons/core-free-icons/dist/esm/Cancel01Icon';
import * as ImagePicker from 'expo-image-picker';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CATEGORIES, getCategoryTheme } from '../constants/categories';
import { colors, radius, spacing } from '../theme/colors';

const EMPTY_FORM = {
  title: '',
  category: CATEGORIES[0],
  description: '',
  ingredients: '',
  instructions: '',
  prepTime: '',
  image: null,
};

// Split a multiline text field into a clean array (one item per line).
const toList = (text) =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

export default function AddRecipeModal({ visible, onClose, onSubmit }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const pickImage = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert(
        'Permission needed',
        'Please allow photo access to add a recipe image.'
      );
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.7,
    });
    if (!result.canceled) {
      setField('image', result.assets[0].uri);
    }
  };

  const isDirty = JSON.stringify(form) !== JSON.stringify(EMPTY_FORM);

  const reset = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setSubmitting(false);
  };

  const handleClose = () => {
    if (!isDirty) {
      reset();
      onClose();
      return;
    }
    Alert.alert('Discard recipe?', 'Your unsaved changes will be lost.', [
      { text: 'Keep editing', style: 'cancel' },
      {
        text: 'Discard',
        style: 'destructive',
        onPress: () => {
          reset();
          onClose();
        },
      },
    ]);
  };

  const validate = () => {
    const next = {};
    if (!form.title.trim()) next.title = 'Title is required.';
    if (!form.description.trim())
      next.description = 'Add a short one-line description.';
    if (toList(form.ingredients).length === 0)
      next.ingredients = 'Add at least one ingredient.';
    if (toList(form.instructions).length === 0)
      next.instructions = 'Add at least one step.';

    const prep = Number(form.prepTime);
    if (!form.prepTime.trim() || Number.isNaN(prep) || prep <= 0)
      next.prepTime = 'Enter prep time in minutes.';

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setSubmitting(true);
    try {
      await onSubmit({
        title: form.title.trim(),
        category: form.category,
        description: form.description.trim(),
        ingredients: toList(form.ingredients),
        instructions: toList(form.instructions),
        prepTime: Number(form.prepTime),
        image: form.image || null,
      });
      reset();
    } catch (e) {
      setSubmitting(false);
      Alert.alert('Could not save', 'Something went wrong. Please try again.');
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      onRequestClose={handleClose}
      presentationStyle="pageSheet"
    >
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <View style={styles.headerRow}>
          <Pressable onPress={handleClose} hitSlop={8}>
            <Text style={styles.cancel}>Cancel</Text>
          </Pressable>
          <Text style={styles.headerTitle}>Add Recipe</Text>
          <Pressable onPress={handleSubmit} hitSlop={8} disabled={submitting}>
            <Text style={[styles.save, submitting && styles.saveDisabled]}>
              {submitting ? 'Saving…' : 'Save'}
            </Text>
          </Pressable>
        </View>

        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
          >
            <Field label="Photo" hint="Optional">
              <Pressable style={styles.imagePicker} onPress={pickImage}>
                {form.image ? (
                  <>
                    <Image source={{ uri: form.image }} style={styles.imagePreview} />
                    <Pressable
                      style={styles.imageRemove}
                      onPress={() => setField('image', null)}
                      hitSlop={8}
                      accessibilityLabel="Remove photo"
                    >
                      <HugeiconsIcon icon={Cancel01Icon} size={16} color={colors.textInverse} />
                    </Pressable>
                  </>
                ) : (
                  <View style={styles.imagePlaceholder}>
                    <HugeiconsIcon icon={ImageAdd02Icon} size={28} color={colors.primary} />
                    <Text style={styles.imageHint}>Tap to add a photo</Text>
                  </View>
                )}
              </Pressable>
            </Field>

            <Field label="Title" error={errors.title}>
              <TextInput
                style={[styles.input, errors.title && styles.inputError]}
                value={form.title}
                onChangeText={(t) => setField('title', t)}
                placeholder="e.g. Chicken Adobo"
                placeholderTextColor={colors.textMuted}
              />
            </Field>

            <Field label="Category">
              <View style={styles.chipWrap}>
                {CATEGORIES.map((cat) => {
                  const isActive = form.category === cat;
                  const theme = getCategoryTheme(cat);
                  return (
                    <Pressable
                      key={cat}
                      onPress={() => setField('category', cat)}
                      style={[
                        styles.chip,
                        isActive && { backgroundColor: theme.bg, borderColor: theme.fg },
                      ]}
                    >
                      <HugeiconsIcon
                        icon={theme.icon}
                        size={16}
                        color={isActive ? theme.fg : colors.textMuted}
                      />
                      <Text
                        style={[
                          styles.chipText,
                          isActive && { color: theme.fg, fontWeight: '700' },
                        ]}
                      >
                        {cat}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </Field>

            <Field label="Short description" error={errors.description}>
              <TextInput
                style={[styles.input, errors.description && styles.inputError]}
                value={form.description}
                onChangeText={(t) => setField('description', t)}
                placeholder="One line that sums up the dish"
                placeholderTextColor={colors.textMuted}
              />
            </Field>

            <Field label="Prep time (minutes)" error={errors.prepTime}>
              <TextInput
                style={[styles.input, errors.prepTime && styles.inputError]}
                value={form.prepTime}
                onChangeText={(t) =>
                  setField('prepTime', t.replace(/[^0-9]/g, ''))
                }
                placeholder="e.g. 30"
                placeholderTextColor={colors.textMuted}
                keyboardType="number-pad"
              />
            </Field>

            <Field
              label="Ingredients"
              hint="One per line"
              error={errors.ingredients}
            >
              <TextInput
                style={[
                  styles.input,
                  styles.textArea,
                  errors.ingredients && styles.inputError,
                ]}
                value={form.ingredients}
                onChangeText={(t) => setField('ingredients', t)}
                placeholder={'1 kg chicken\n1/2 cup soy sauce\n1/2 cup vinegar'}
                placeholderTextColor={colors.textMuted}
                multiline
                textAlignVertical="top"
              />
            </Field>

            <Field
              label="Instructions"
              hint="One step per line"
              error={errors.instructions}
            >
              <TextInput
                style={[
                  styles.input,
                  styles.textArea,
                  errors.instructions && styles.inputError,
                ]}
                value={form.instructions}
                onChangeText={(t) => setField('instructions', t)}
                placeholder={'Marinate the chicken\nSear until browned\nSimmer for 30 minutes'}
                placeholderTextColor={colors.textMuted}
                multiline
                textAlignVertical="top"
              />
            </Field>

            <Pressable
              onPress={handleSubmit}
              disabled={submitting}
              style={({ pressed }) => [
                styles.submitBtn,
                pressed && styles.submitBtnPressed,
                submitting && styles.submitBtnDisabled,
              ]}
            >
              <Text style={styles.submitText}>
                {submitting ? 'Saving…' : 'Save Recipe'}
              </Text>
            </Pressable>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}

// Small labeled field wrapper to keep the form markup tidy.
function Field({ label, hint, error, children }) {
  return (
    <View style={styles.field}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>{label}</Text>
        {!!hint && <Text style={styles.hint}>{hint}</Text>}
      </View>
      {children}
      {!!error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.surface },
  flex: { flex: 1 },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: { fontSize: 16, fontWeight: '800', color: colors.text },
  cancel: { fontSize: 15, color: colors.textMuted },
  save: { fontSize: 15, fontWeight: '800', color: colors.primary },
  saveDisabled: { opacity: 0.5 },
  content: { padding: spacing.lg, paddingBottom: spacing.xxl },
  field: { marginBottom: spacing.lg },
  imagePicker: {
    height: 170,
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.background,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderStyle: 'dashed',
  },
  imagePreview: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  imagePlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  imageHint: {
    fontSize: 13,
    color: colors.textMuted,
    fontWeight: '600',
  },
  imageRemove: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(0,0,0,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  label: { fontSize: 14, fontWeight: '700', color: colors.text },
  hint: { fontSize: 12, color: colors.textMuted },
  input: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: 15,
    color: colors.text,
  },
  textArea: { height: 110 },
  inputError: { borderColor: colors.danger, backgroundColor: colors.dangerSoft },
  errorText: { color: colors.danger, fontSize: 12, marginTop: spacing.xs },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipText: { fontSize: 13, color: colors.textMuted },
  submitBtn: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.lg,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  submitBtnPressed: { backgroundColor: colors.primaryDark },
  submitBtnDisabled: { opacity: 0.6 },
  submitText: { color: colors.textInverse, fontSize: 16, fontWeight: '800' },
});
