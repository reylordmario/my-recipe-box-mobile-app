// Ratings data-access layer (same backend seam pattern as recipes/auth).
// Stores per-restaurant ratings { taste, restaurant } locally; swap the
// bodies for real HTTP calls when a backend exists.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_CONFIG } from './config';

const KEY = '@my_recipe_box/ratings';

// Returns a map: { [restaurantId]: { taste, restaurant, updatedAt } }
export async function getRatings() {
  if (!API_CONFIG.useMock) {
    const res = await fetch(`${API_CONFIG.baseUrl}/ratings`);
    if (!res.ok) throw new Error('Failed to load ratings');
    return res.json();
  }
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export async function saveRating(restaurantId, rating) {
  if (!API_CONFIG.useMock) {
    const res = await fetch(`${API_CONFIG.baseUrl}/ratings/${restaurantId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(rating),
    });
    if (!res.ok) throw new Error('Failed to save rating');
    return res.json();
  }
  const all = await getRatings();
  const entry = { ...rating, updatedAt: new Date().toISOString() };
  const next = { ...all, [restaurantId]: entry };
  await AsyncStorage.setItem(KEY, JSON.stringify(next));
  return entry;
}
