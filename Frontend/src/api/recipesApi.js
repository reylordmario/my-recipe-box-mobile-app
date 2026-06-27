// Data-access layer (the "backend seam").
//
// Every screen/component talks to the app ONLY through these functions, never
// directly to storage or fetch. Today they are backed by local storage + mock
// data; swapping to a real HTTP backend means changing only the bodies here.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { mockRecipes } from '../data/mockRecipes';
import { API_CONFIG } from './config';

const STORAGE_KEY = '@my_recipe_box/recipes';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const genId = () =>
  'r_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

// --- Local (mock) implementation ------------------------------------------

async function seedIfEmpty() {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (raw == null) {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(mockRecipes));
    return mockRecipes;
  }
  try {
    return JSON.parse(raw);
  } catch {
    // Corrupted data — reset to seed rather than crash.
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(mockRecipes));
    return mockRecipes;
  }
}

// --- Public API ------------------------------------------------------------

export async function getRecipes() {
  if (!API_CONFIG.useMock) {
    const res = await fetch(`${API_CONFIG.baseUrl}/recipes`);
    if (!res.ok) throw new Error('Failed to load recipes');
    return res.json();
  }

  await wait(API_CONFIG.mockLatency);
  return seedIfEmpty();
}

export async function createRecipe(input) {
  if (!API_CONFIG.useMock) {
    const res = await fetch(`${API_CONFIG.baseUrl}/recipes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    if (!res.ok) throw new Error('Failed to save recipe');
    return res.json();
  }

  await wait(API_CONFIG.mockLatency);
  const recipes = await seedIfEmpty();
  const recipe = {
    id: genId(),
    createdAt: new Date().toISOString(),
    ...input,
  };
  const updated = [recipe, ...recipes];
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return recipe;
}
