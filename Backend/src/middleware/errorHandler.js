// Two catch-all middlewares that run LAST (see app.js).

// 1) Any request that didn't match a route -> a clean 404 JSON response.
function notFound(req, res, next) {
  res.status(404).json({ error: `Not found: ${req.method} ${req.originalUrl}` });
}

// 2) Central error handler. Express recognizes this as an error handler
//    specifically because it takes FOUR arguments (err, req, res, next).
//    Anything passed to next(err) or thrown in an asyncHandler ends up here.
function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
  console.error(err); // log the full error to your terminal for debugging
  const status = err.status || 500;
  res.status(status).json({ error: err.message || 'Internal server error' });
}

module.exports = { notFound, errorHandler };
