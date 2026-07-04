// Ratings routes. Mounted at /ratings in app.js.
// The app expects ratings as a MAP keyed by restaurant id, so GET builds that
// shape from the table rows.
const express = require('express');
const prisma = require('../lib/prisma');
const asyncHandler = require('../lib/asyncHandler');

const router = express.Router();

// GET /ratings  ->  { [restaurantId]: { taste, restaurant, updatedAt }, ... }
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const rows = await prisma.rating.findMany();
    const map = {};
    for (const r of rows) {
      map[r.restaurantId] = {
        taste: r.taste,
        restaurant: r.restaurant,
        updatedAt: r.updatedAt,
      };
    }
    res.json(map);
  })
);

// PUT /ratings/:restaurantId  Body: { taste, restaurant }
// Creates the rating if it doesn't exist yet, otherwise updates it (upsert).
router.put(
  '/:restaurantId',
  asyncHandler(async (req, res) => {
    const { restaurantId } = req.params;
    const taste = Number(req.body.taste) || 0;
    const restaurant = Number(req.body.restaurant) || 0;

    const saved = await prisma.rating.upsert({
      where: { restaurantId },
      update: { taste, restaurant },
      create: { restaurantId, taste, restaurant },
    });

    res.json({
      taste: saved.taste,
      restaurant: saved.restaurant,
      updatedAt: saved.updatedAt,
    });
  })
);

module.exports = router;
