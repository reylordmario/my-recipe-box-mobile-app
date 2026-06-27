// Encapsulates loading + mutating recipes so screens stay declarative.
import { useCallback, useEffect, useState } from 'react';
import { createRecipe, getRecipes } from '../api/recipesApi';

export function useRecipes() {
  const [recipes, setRecipes] = useState([]);
  const [status, setStatus] = useState('loading'); // 'loading' | 'success' | 'error'
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setStatus('loading');
    setError(null);
    try {
      const data = await getRecipes();
      setRecipes(data);
      setStatus('success');
    } catch (e) {
      setError(e);
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const addRecipe = useCallback(async (input) => {
    const created = await createRecipe(input);
    setRecipes((prev) => [created, ...prev]);
    return created;
  }, []);

  return { recipes, status, error, addRecipe, reload: load };
}
