// Routes for recipes. Mounted at /recipes in app.js.
const express = require('express');
const prisma = require('../lib/prisma');
const asyncHandler = require('../lib/asyncHandler');

const router = express.Router();

// GET /recipes  -> all recipes, newest first (the app shows new recipes on top).
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const recipes = await prisma.recipe.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json(recipes);
  })
);

// POST /recipes  -> create a recipe.
// Body: { title, category, description, prepTime, ingredients[], instructions[], image? }
router.post(
  '/',
  asyncHandler(async (req, res) => {
    const { title, category, description, prepTime, ingredients, instructions, image } = req.body;

    if (!title || !category) {
      return res.status(400).json({ error: 'title and category are required' });
    }

    const recipe = await prisma.recipe.create({
      data: {
        title,
        category,
        description: description || '',
        prepTime: Number(prepTime) || 0,
        // ingredients/instructions are stored as JSON arrays (see schema.prisma).
        ingredients: Array.isArray(ingredients) ? ingredients : [],
        instructions: Array.isArray(instructions) ? instructions : [],
        image: image || null,
      },
    });

    res.status(201).json(recipe);
  })
);

module.exports = router;
