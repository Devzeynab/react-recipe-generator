/**
 * Home Page Component
 * Main page with ingredient input and recipe results
 */

import React, { useState } from 'react';
import { ChefHat } from 'lucide-react';
import { IngredientInput } from '../components/IngredientInput';
import { RecipeCard } from '../components/RecipeCard';
import { RecipeModal } from '../components/RecipeModal';
import { Loading, RecipeCardSkeleton } from '../components/Loading';
import { Error, EmptyState } from '../components/Error';
import { ThemeToggle } from '../components/ThemeToggle';
import { useRecipeSearch } from '../hooks/useRecipeSearch';
import { useTheme } from '../hooks/useTheme';
import { Recipe } from '../types';

/**
 * Home page with ingredient input and recipe display
 */
export const Home: React.FC = () => {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const { recipes, loading, error, totalResults, search, reset } = useRecipeSearch();
  const { theme, toggleTheme } = useTheme();
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  /**
   * Handle generate recipes button click
   */
  const handleGenerate = async () => {
    if (ingredients.length === 0) {
      return;
    }
    await search(ingredients);
  };

  /**
   * Handle recipe card click - open modal
   */
  const handleRecipeClick = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    setIsModalOpen(true);
  };

  /**
   * Close modal
   */
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedRecipe(null);
  };

  /**
   * Clear all ingredients and reset search
   */
  const handleClear = () => {
    setIngredients([]);
    reset();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 transition-colors">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ChefHat className="w-8 h-8 text-primary-600 dark:text-primary-400" />
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Smart Recipe Generator
              </h1>
            </div>
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Ingredient Input Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 md:p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            What ingredients do you have?
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Enter your available ingredients and we'll suggest delicious recipes you can make!
          </p>

          <IngredientInput
            ingredients={ingredients}
            onIngredientsChange={setIngredients}
            onGenerate={handleGenerate}
            disabled={loading}
          />

          {/* Clear button */}
          {ingredients.length > 0 && (
            <button
              onClick={handleClear}
              className="mt-4 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 transition-colors"
            >
              Clear all ingredients
            </button>
          )}
        </div>

        {/* Loading State */}
        {loading && recipes.length === 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <RecipeCardSkeleton key={i} />
            ))}
          </div>
        )}

        {/* Error State */}
        {error && recipes.length === 0 && (
          <Error message={error} onRetry={handleGenerate} />
        )}

        {/* Empty State (initial) */}
        {!loading && !error && recipes.length === 0 && ingredients.length === 0 && (
          <div className="text-center py-20">
            <ChefHat className="w-16 h-16 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Start Cooking!
            </h2>
            <p className="text-gray-500 dark:text-gray-400">
              Enter your ingredients above to discover amazing recipes
            </p>
          </div>
        )}

        {/* Empty State (after search with no results) */}
        {!loading && !error && recipes.length === 0 && ingredients.length > 0 && (
          <EmptyState message="No recipes found. Try different ingredients!" />
        )}

        {/* Results Section */}
        {recipes.length > 0 && (
          <>
            {/* Results header */}
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                Suggested Recipes
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Found <span className="font-semibold text-gray-900 dark:text-white">
                  {totalResults}
                </span> recipe{totalResults !== 1 ? 's' : ''}
              </p>
            </div>

            {/* Recipe Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {recipes.map((recipe) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  onClick={() => handleRecipeClick(recipe)}
                />
              ))}
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-12 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-500 dark:text-gray-400 text-sm">
          <p>Built with React, TypeScript, and Tailwind CSS</p>
          <p className="mt-1">Using mock data - Add API key for real recipes</p>
        </div>
      </footer>

      {/* Recipe Details Modal */}
      <RecipeModal
        recipe={selectedRecipe}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
};

