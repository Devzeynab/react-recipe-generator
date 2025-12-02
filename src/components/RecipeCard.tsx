/**
 * Recipe Card Component
 * Displays recipe information in a card format
 */

import React from 'react';
import { Clock, Users, ChefHat } from 'lucide-react';
import { Recipe } from '../types';

interface RecipeCardProps {
  recipe: Recipe;
  onClick: () => void;
}

/**
 * Recipe card component displaying recipe preview
 * @param recipe - Recipe object to display
 * @param onClick - Click handler to view details
 */
export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onClick }) => {
  // Handle missing images
  const imageUrl = recipe.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400';

  return (
    <div
      onClick={onClick}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition-shadow duration-300 group"
    >
      {/* Recipe Image */}
      <div className="relative w-full h-48 overflow-hidden bg-gray-200 dark:bg-gray-700">
        <img
          src={imageUrl}
          alt={recipe.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400';
          }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
      </div>

      {/* Recipe Info */}
      <div className="p-4">
        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
          {recipe.title}
        </h3>

        {/* Metadata */}
        <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{recipe.readyInMinutes} min</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{recipe.servings} servings</span>
          </div>
        </div>

        {/* Summary */}
        {recipe.summary && (
          <p
            className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3"
            dangerouslySetInnerHTML={{ 
              __html: recipe.summary.length > 150 
                ? recipe.summary.substring(0, 150) + '...' 
                : recipe.summary 
            }}
          />
        )}

        {/* Ingredients count */}
        {recipe.extendedIngredients && recipe.extendedIngredients.length > 0 && (
          <div className="mt-3 flex items-center gap-2 text-sm text-primary-600 dark:text-primary-400">
            <ChefHat className="w-4 h-4" />
            <span>{recipe.extendedIngredients.length} ingredient{recipe.extendedIngredients.length !== 1 ? 's' : ''}</span>
          </div>
        )}
      </div>
    </div>
  );
};

