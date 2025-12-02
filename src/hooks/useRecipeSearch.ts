/**
 * Recipe Search Hook
 * Manages recipe search state and API calls
 */

import { useState, useCallback } from 'react';
import { Recipe } from '../types';
import { searchRecipesByIngredients } from '../services/recipeApi';

interface UseRecipeSearchReturn {
  recipes: Recipe[];
  loading: boolean;
  error: string | null;
  totalResults: number;
  search: (ingredients: string[]) => Promise<void>;
  reset: () => void;
}

/**
 * Hook for managing recipe search
 * Handles API calls, loading states, and errors
 */
export const useRecipeSearch = (): UseRecipeSearchReturn => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [totalResults, setTotalResults] = useState<number>(0);

  /**
   * Search for recipes by ingredients
   */
  const search = useCallback(async (ingredients: string[]) => {
    // Validate input
    if (!ingredients || ingredients.length === 0) {
      setError('Please enter at least one ingredient');
      setRecipes([]);
      setTotalResults(0);
      return;
    }

    // Filter out empty strings
    const validIngredients = ingredients.filter((ing) => ing.trim().length > 0);

    if (validIngredients.length === 0) {
      setError('Please enter valid ingredients');
      setRecipes([]);
      setTotalResults(0);
      return;
    }

    setLoading(true);
    setError(null);
    setRecipes([]);

    try {
      const response = await searchRecipesByIngredients(validIngredients);

      if (response.recipes.length === 0) {
        setError('No recipes found with those ingredients. Try different ingredients!');
        setRecipes([]);
        setTotalResults(0);
      } else {
        setRecipes(response.recipes);
        setTotalResults(response.totalResults);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch recipes';
      setError(errorMessage);
      setRecipes([]);
      setTotalResults(0);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Reset search state
   */
  const reset = useCallback(() => {
    setRecipes([]);
    setError(null);
    setLoading(false);
    setTotalResults(0);
  }, []);

  return {
    recipes,
    loading,
    error,
    totalResults,
    search,
    reset,
  };
};

