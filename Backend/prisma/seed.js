// Seed script: fills the database with the same starter data the frontend used
// as mock data (6 Filipino recipes + the restaurants that serve them).
//
// Run it with:  npm run seed
// It is idempotent (uses upsert), so running it more than once is safe.

require('dotenv').config();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Ported from Frontend/src/data/mockRecipes.js — ids kept so the restaurant
// foreign keys below line up.
const recipes = [
  {
    id: 'r_adobo',
    title: 'Chicken Adobo',
    category: 'Dinner',
    description: 'Savory-tangy braised chicken in soy sauce, vinegar, and garlic.',
    prepTime: 45,
    ingredients: [
      '1 kg chicken, cut into pieces',
      '1/2 cup soy sauce',
      '1/2 cup white vinegar',
      '1 whole garlic head, crushed',
      '3 bay leaves',
      '1 tsp whole peppercorns',
      '1 cup water',
      '2 tbsp cooking oil',
    ],
    instructions: [
      'Marinate the chicken in soy sauce and garlic for 30 minutes.',
      'Sear the chicken in oil until lightly browned.',
      'Pour in the marinade, vinegar, water, bay leaves, and peppercorns.',
      'Bring to a boil, then simmer covered for 30 minutes.',
      'Uncover and reduce the sauce until slightly thick. Serve with rice.',
    ],
  },
  {
    id: 'r_champorado',
    title: 'Champorado',
    category: 'Breakfast',
    description: 'Sweet chocolate rice porridge best topped with creamy milk.',
    prepTime: 30,
    ingredients: [
      '1 cup glutinous rice (malagkit)',
      '4 cups water',
      '4 tbsp unsweetened cocoa powder',
      '1/2 cup sugar',
      'Evaporated or condensed milk, to serve',
    ],
    instructions: [
      'Boil water and add the glutinous rice, stirring often.',
      'Cook until the rice is soft and the mixture thickens.',
      'Dissolve cocoa powder in a little water and stir it in.',
      'Add sugar and cook for 5 more minutes.',
      'Serve hot, drizzled with milk.',
    ],
  },
  {
    id: 'r_sinigang',
    title: 'Sinigang na Baboy',
    category: 'Lunch',
    description: 'Sour tamarind pork soup loaded with hearty vegetables.',
    prepTime: 60,
    ingredients: [
      '1 kg pork belly or ribs',
      '1 pack tamarind soup mix (or fresh sampalok)',
      '2 tomatoes, quartered',
      '1 onion, quartered',
      '1 radish, sliced',
      '1 bundle string beans (sitaw)',
      '2 cups kangkong leaves',
      '2 long green chilies',
      '8 cups water',
    ],
    instructions: [
      'Boil pork with onion and tomatoes until tender, about 40 minutes.',
      'Add the tamarind soup mix and stir to dissolve.',
      'Add radish and string beans; cook until almost tender.',
      'Add green chilies and kangkong, then simmer for 2 minutes.',
      'Season with fish sauce to taste. Serve hot.',
    ],
  },
  {
    id: 'r_halohalo',
    title: 'Halo-Halo',
    category: 'Dessert',
    description: 'Shaved ice medley with sweet beans, fruits, and leche flan.',
    prepTime: 20,
    ingredients: [
      'Shaved ice',
      'Sweetened red beans',
      'Sweetened saba banana (minatamis)',
      'Nata de coco and kaong',
      'Macapuno strings',
      'Leche flan slice',
      'Ube halaya',
      'Evaporated milk',
      'Scoop of ube ice cream',
    ],
    instructions: [
      'Layer the sweet beans, fruits, and jellies at the bottom of a tall glass.',
      'Pile shaved ice on top until the glass is full.',
      'Pour evaporated milk generously over the ice.',
      'Top with leche flan, ube halaya, and a scoop of ube ice cream.',
      'Mix everything well before eating.',
    ],
  },
  {
    id: 'r_sagotgulaman',
    title: "Sago't Gulaman",
    category: 'Drinks',
    description: 'Chilled brown-sugar drink with chewy sago pearls and jelly.',
    prepTime: 15,
    ingredients: [
      '1 cup cooked sago (tapioca pearls)',
      '1 block unflavored gulaman (agar), set and cubed',
      '1 cup brown sugar',
      '4 cups water',
      '1 tsp vanilla extract',
      'Ice cubes',
    ],
    instructions: [
      'Make the syrup by boiling brown sugar with 1 cup water until dissolved.',
      'Stir in vanilla and let the syrup cool.',
      'Combine the syrup with the remaining water in a pitcher.',
      'Add cooked sago and gulaman cubes.',
      'Serve over plenty of ice.',
    ],
  },
  {
    id: 'r_turon',
    title: 'Turon',
    category: 'Snacks',
    description: 'Crispy fried banana spring rolls dusted with caramelized sugar.',
    prepTime: 25,
    ingredients: [
      '6 ripe saba bananas, halved lengthwise',
      '12 spring roll wrappers',
      '1/2 cup brown sugar',
      'Jackfruit strips (optional)',
      'Cooking oil for frying',
    ],
    instructions: [
      'Roll each banana piece in brown sugar.',
      'Place on a wrapper with a strip of jackfruit and roll tightly, sealing the edge.',
      'Heat oil and sprinkle in a little brown sugar to caramelize.',
      'Fry the rolls until golden and the sugar coating is crisp.',
      'Drain and let cool slightly before serving.',
    ],
  },
];

// Ported from Frontend/src/data/mockRestaurants.js. recipeId points at a recipe above.
const restaurants = [
  { id: 'rest_adobo', name: "Lola Maria's Kitchen", address: '12 Mabini St., Food District', recipeId: 'r_adobo', x: 42, y: 40 },
  { id: 'rest_sinigang', name: 'Kusina ni Aling Nena', address: '8 Rizal Ave., Food District', recipeId: 'r_sinigang', x: 56, y: 32 },
  { id: 'rest_champorado', name: 'Almusal Café', address: '21 Bonifacio St., Food District', recipeId: 'r_champorado', x: 35, y: 55 },
  { id: 'rest_halohalo', name: 'Sweet Tahanan', address: '5 Luna St., Food District', recipeId: 'r_halohalo', x: 62, y: 52 },
  { id: 'rest_turon', name: 'Merienda Corner', address: '17 Aguinaldo St., Food District', recipeId: 'r_turon', x: 48, y: 64 },
  { id: 'rest_sagot', name: 'Refreshment Hub', address: '3 Plaza Square, Food District', recipeId: 'r_sagotgulaman', x: 51, y: 46 },
];

async function main() {
  console.log('Seeding recipes...');
  for (const r of recipes) {
    await prisma.recipe.upsert({
      where: { id: r.id },
      update: r,
      create: r,
    });
  }

  console.log('Seeding restaurants...');
  for (const rest of restaurants) {
    await prisma.restaurant.upsert({
      where: { id: rest.id },
      update: rest,
      create: rest,
    });
  }

  console.log(`Done. ${recipes.length} recipes and ${restaurants.length} restaurants seeded.`);
}

main()
  .catch((err) => {
    console.error('Seeding failed:', err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
