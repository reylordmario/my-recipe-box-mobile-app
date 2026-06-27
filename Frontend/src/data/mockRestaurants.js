// Mock restaurants that serve the seeded recipes. Positions are normalized
// percentages (x/y from 0-100) on the stylized map, intentionally clustered
// in one "food district" so the recipes appear close to each other.
//
// Each restaurant links to a recipe by id (see src/data/mockRecipes.js).

export const mockRestaurants = [
  {
    id: 'rest_adobo',
    name: "Lola Maria's Kitchen",
    address: '12 Mabini St., Food District',
    recipeId: 'r_adobo',
    x: 42,
    y: 40,
  },
  {
    id: 'rest_sinigang',
    name: 'Kusina ni Aling Nena',
    address: '8 Rizal Ave., Food District',
    recipeId: 'r_sinigang',
    x: 56,
    y: 32,
  },
  {
    id: 'rest_champorado',
    name: 'Almusal Café',
    address: '21 Bonifacio St., Food District',
    recipeId: 'r_champorado',
    x: 35,
    y: 55,
  },
  {
    id: 'rest_halohalo',
    name: 'Sweet Tahanan',
    address: '5 Luna St., Food District',
    recipeId: 'r_halohalo',
    x: 62,
    y: 52,
  },
  {
    id: 'rest_turon',
    name: 'Merienda Corner',
    address: '17 Aguinaldo St., Food District',
    recipeId: 'r_turon',
    x: 48,
    y: 64,
  },
  {
    id: 'rest_sagot',
    name: 'Refreshment Hub',
    address: '3 Plaza Square, Food District',
    recipeId: 'r_sagotgulaman',
    x: 51,
    y: 46,
  },
];
