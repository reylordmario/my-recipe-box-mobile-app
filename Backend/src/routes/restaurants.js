// Restaurant routes. Mounted at /restaurants in app.js.
// (The frontend currently uses local mock restaurants; this endpoint lets you
// switch it to real data later.)
const express = require('express');
const prisma = require('../lib/prisma');
const asyncHandler = require('../lib/asyncHandler');

const router = express.Router();

// GET /restaurants  -> all restaurants.
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const restaurants = await prisma.restaurant.findMany();
    res.json(restaurants);
  })
);

module.exports = router;
