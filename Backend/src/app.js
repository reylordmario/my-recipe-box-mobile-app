// Builds and configures the Express application.
// (server.js is what actually starts it listening — keeping them separate makes
//  the app easy to test.)
const express = require('express');
const cors = require('cors');

const recipesRouter = require('./routes/recipes');
const authRouter = require('./routes/auth');
const ratingsRouter = require('./routes/ratings');
const restaurantsRouter = require('./routes/restaurants');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

// --- Global middleware (runs on every request) ------------------------------
app.use(cors()); // let the Expo app (any origin) call this API during development
app.use(express.json()); // parse JSON request bodies -> req.body

// --- Health check: quick way to confirm the server is running ---------------
app.get('/health', (req, res) => {
  res.json({ ok: true, service: 'recipe-box-api' });
});

// --- Feature routes ---------------------------------------------------------
app.use('/recipes', recipesRouter);
app.use('/auth', authRouter);
app.use('/ratings', ratingsRouter);
app.use('/restaurants', restaurantsRouter);

// --- Fallbacks (MUST be last) -----------------------------------------------
app.use(notFound); // unmatched route -> 404 JSON
app.use(errorHandler); // any error -> JSON error response

module.exports = app;
