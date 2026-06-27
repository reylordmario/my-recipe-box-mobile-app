// Pure filtering logic kept separate from UI so it is easy to read and test.
// Search matches title OR any ingredient; category narrows further.
// Both filters apply together. "All" means no category restriction.

export function filterRecipes(recipes, { query = '', category = 'All' } = {}) {
  const q = query.trim().toLowerCase();

  return recipes.filter((recipe) => {
    const matchesCategory = category === 'All' || recipe.category === category;
    if (!matchesCategory) return false;

    if (!q) return true;

    const inTitle = recipe.title.toLowerCase().includes(q);
    const inIngredients = (recipe.ingredients || []).some((item) =>
      item.toLowerCase().includes(q)
    );
    return inTitle || inIngredients;
  });
}
