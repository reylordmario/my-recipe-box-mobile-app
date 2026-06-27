// The recipe categories used across the app, plus per-category theming for
// the soft color banners and tags on each card. Icons come from HugeIcons
// (@hugeicons/core-free-icons) and render via <HugeiconsIcon icon={...} />.
import CakeIcon from '@hugeicons/core-free-icons/dist/esm/CakeIcon';
import CookingPotIcon from '@hugeicons/core-free-icons/dist/esm/CookingPotIcon';
import Dish01Icon from '@hugeicons/core-free-icons/dist/esm/Dish01Icon';
import DrinkIcon from '@hugeicons/core-free-icons/dist/esm/DrinkIcon';
import EggsIcon from '@hugeicons/core-free-icons/dist/esm/EggsIcon';
import PopcornIcon from '@hugeicons/core-free-icons/dist/esm/PopcornIcon';
import RiceBowl01Icon from '@hugeicons/core-free-icons/dist/esm/RiceBowl01Icon';

export const CATEGORIES = [
  'Breakfast',
  'Lunch',
  'Dinner',
  'Dessert',
  'Drinks',
  'Snacks',
];

// "All" is only a filter option, never an actual recipe category.
export const FILTERS = ['All', ...CATEGORIES];

export const CATEGORY_THEME = {
  Breakfast: { bg: '#fff1e6', fg: '#c2410c', icon: EggsIcon },
  Lunch: { bg: '#e7f5ec', fg: '#1f8a4c', icon: RiceBowl01Icon },
  Dinner: { bg: '#eaf0fb', fg: '#2b5fb3', icon: CookingPotIcon },
  Dessert: { bg: '#fde9f0', fg: '#be2a63', icon: CakeIcon },
  Drinks: { bg: '#e3f6f5', fg: '#0f8a85', icon: DrinkIcon },
  Snacks: { bg: '#fff6e0', fg: '#b7860b', icon: PopcornIcon },
};

// Safe fallback so the UI never crashes on an unknown category.
export const FALLBACK_THEME = { bg: '#eef1f0', fg: '#6b7a72', icon: Dish01Icon };

export function getCategoryTheme(category) {
  return CATEGORY_THEME[category] || FALLBACK_THEME;
}
