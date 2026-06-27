// Single place to configure the data source.
//
// HOW TO PLUG IN A REAL BACKEND LATER:
//   1. Stand up your API with GET /recipes and POST /recipes.
//   2. Set EXPO_PUBLIC_API_URL in a .env file (e.g. https://api.example.com).
//   3. Flip `useMock` to false (or set EXPO_PUBLIC_USE_MOCK=false).
// No component or screen needs to change — only this file and recipesApi.js.

export const API_CONFIG = {
  baseUrl: process.env.EXPO_PUBLIC_API_URL || '',
  useMock:
    process.env.EXPO_PUBLIC_USE_MOCK === 'false'
      ? false
      : !process.env.EXPO_PUBLIC_API_URL, // mock until a real URL is provided
  // Simulated network latency (ms) so loading states behave like production.
  mockLatency: 250,
};
