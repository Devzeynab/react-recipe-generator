/**
 * Ingredient Input Component
 * Allows users to input multiple ingredients with tag-style display
 */

import React, { useState, KeyboardEvent } from 'react';
import { Plus, X } from 'lucide-react';

interface IngredientInputProps {
  ingredients: string[];
  onIngredientsChange: (ingredients: string[]) => void;
  onGenerate: () => void;
  disabled?: boolean;
}

/**
 * Component for inputting multiple ingredients
 * Supports adding ingredients by pressing Enter or comma
 * @param ingredients - Current list of ingredients
 * @param onIngredientsChange - Callback when ingredients change
 * @param onGenerate - Callback when generate button is clicked
 * @param disabled - Whether input is disabled
 */
export const IngredientInput: React.FC<IngredientInputProps> = ({
  ingredients,
  onIngredientsChange,
  onGenerate,
  disabled = false,
}) => {
  const [inputValue, setInputValue] = useState<string>('');

  /**
   * Add ingredient to the list
   */
  const addIngredient = (ingredient: string) => {
    const trimmed = ingredient.trim();
    if (trimmed && !ingredients.includes(trimmed)) {
      onIngredientsChange([...ingredients, trimmed]);
      setInputValue('');
    }
  };

  /**
   * Remove ingredient from the list
   */
  const removeIngredient = (ingredientToRemove: string) => {
    onIngredientsChange(ingredients.filter((ing) => ing !== ingredientToRemove));
  };

  /**
   * Handle keyboard input
   */
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      if (inputValue.trim()) {
        addIngredient(inputValue);
      } else if (e.key === 'Enter') {
        // If Enter pressed with empty input, trigger generate
        onGenerate();
      }
    }
  };

  /**
   * Handle input blur - add ingredient if value exists
   */
  const handleBlur = () => {
    if (inputValue.trim()) {
      addIngredient(inputValue);
    }
  };

  return (
    <div className="space-y-4">
      {/* Input field */}
      <div className="relative">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleBlur}
          placeholder="Type an ingredient and press Enter or comma..."
          disabled={disabled}
          className="w-full px-4 py-3 text-lg border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200 dark:focus:ring-primary-800 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
        />
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
          <Plus className="w-5 h-5" />
        </div>
      </div>

      {/* Ingredient tags */}
      {ingredients.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {ingredients.map((ingredient) => (
            <span
              key={ingredient}
              className="inline-flex items-center gap-2 px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 rounded-full text-sm font-medium"
            >
              {ingredient}
              <button
                onClick={() => removeIngredient(ingredient)}
                disabled={disabled}
                className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors disabled:opacity-50"
                aria-label={`Remove ${ingredient}`}
              >
                <X className="w-4 h-4" />
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Generate button */}
      <button
        onClick={onGenerate}
        disabled={disabled || ingredients.length === 0}
        className="w-full px-6 py-3 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
      >
        Generate Recipes
      </button>
    </div>
  );
};

