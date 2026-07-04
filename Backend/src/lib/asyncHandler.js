// Express 4 does not automatically catch errors thrown inside `async` route
// handlers. This tiny wrapper does: if the handler rejects, the error is passed
// to Express's central error handler (see middleware/errorHandler.js) instead of
// crashing the server. Usage:  router.get('/', asyncHandler(async (req, res) => {...}))
module.exports = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);
