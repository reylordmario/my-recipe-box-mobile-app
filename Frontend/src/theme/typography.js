// Raleway typography. We load the static weights and then make every <Text>
// in the app default to the matching Raleway variant based on its fontWeight,
// so existing styles (fontWeight: '700', etc.) "just work" with no rewrites.
import React from 'react';
import { StyleSheet, Text } from 'react-native';
import {
  Raleway_400Regular,
  Raleway_500Medium,
  Raleway_600SemiBold,
  Raleway_700Bold,
  Raleway_800ExtraBold,
} from '@expo-google-fonts/raleway';

// Map passed to useFonts() in App.js.
export const ralewayFonts = {
  Raleway_400Regular,
  Raleway_500Medium,
  Raleway_600SemiBold,
  Raleway_700Bold,
  Raleway_800ExtraBold,
};

// Named families for explicit use in styles.
export const fonts = {
  regular: 'Raleway_400Regular',
  medium: 'Raleway_500Medium',
  semibold: 'Raleway_600SemiBold',
  bold: 'Raleway_700Bold',
  extrabold: 'Raleway_800ExtraBold',
};

const WEIGHT_TO_FAMILY = {
  '100': fonts.regular,
  '200': fonts.regular,
  '300': fonts.regular,
  '400': fonts.regular,
  normal: fonts.regular,
  '500': fonts.medium,
  '600': fonts.semibold,
  '700': fonts.bold,
  bold: fonts.bold,
  '800': fonts.extrabold,
  '900': fonts.extrabold,
};

// Patch Text.render once so every Text gets the right Raleway family.
let patched = false;
export function applyRalewayToText() {
  if (patched) return;
  try {
    const oldRender = Text.render;
    if (typeof oldRender !== 'function') return;
    Text.render = function render(...args) {
      const origin = oldRender.apply(this, args);
      const flat = StyleSheet.flatten(origin.props.style) || {};
      const family =
        flat.fontFamily ||
        WEIGHT_TO_FAMILY[String(flat.fontWeight ?? '400')] ||
        fonts.regular;
      return React.cloneElement(origin, {
        style: [{ fontFamily: family }, origin.props.style, { fontWeight: undefined }],
      });
    };
    patched = true;
  } catch {
    // If the internal API ever changes, fall back to system fonts silently.
  }
}

// Apply on import so the whole app picks up Raleway.
applyRalewayToText();
