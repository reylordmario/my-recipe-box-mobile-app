// Entry point. Loads environment variables, then starts the HTTP server.
require('dotenv').config(); // reads Backend/.env into process.env (must be first)

const app = require('./app');

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`\n  Recipe Box API is running`);
  console.log(`  Local:  http://localhost:${PORT}`);
  console.log(`  Health: http://localhost:${PORT}/health\n`);
});
