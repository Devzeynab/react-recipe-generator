/**
 * Recipe Modal Component
 * Displays detailed recipe information in a modal
 */

import React, { useEffect } from 'react';
import { X, Clock, Users, ChefHat, ExternalLink } from 'lucide-react';
import { Recipe } from '../types';

interface RecipeModalProps {
  recipe: Recipe | null;
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Modal component for displaying full recipe details
 * @param recipe - Recipe object with full details
 * @param isOpen - Whether the modal is open
 * @param onClose - Function to close the modal
 */
export const RecipeModal: React.FC<RecipeModalProps> = ({ recipe, isOpen, onClose }) => {
  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !recipe) return null;

  const imageUrl = recipe.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400';

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        <div
          className="relative bg-white dark:bg-gray-800 rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-10 h-10 bg-white dark:bg-gray-700 rounded-full shadow-lg flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Scrollable content */}
          <div className="overflow-y-auto max-h-[90vh] scrollbar-thin">
            {/* Image header */}
            <div className="relative w-full h-64 md:h-80 overflow-hidden bg-gray-200 dark:bg-gray-700">
              <img
                src={imageUrl}
                alt={recipe.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{recipe.title}</h2>
                <div className="flex flex-wrap gap-4 text-white">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    <span>{recipe.readyInMinutes} minutes</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    <span>{recipe.servings} servings</span>
                  </div>
                  {recipe.cuisines && recipe.cuisines.length > 0 && (
                    <div className="flex items-center gap-2">
                      <ChefHat className="w-5 h-5" />
                      <span>{recipe.cuisines.join(', ')}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 md:p-8">
              {/* Summary */}
              {recipe.summary && (
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">About</h3>
                  <p
                    className="text-gray-700 dark:text-gray-300 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: recipe.summary }}
                  />
                </div>
              )}

              {/* Ingredients */}
              {recipe.extendedIngredients && recipe.extendedIngredients.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    Ingredients
                  </h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {recipe.extendedIngredients.map((ingredient, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 p-2 bg-gray-50 dark:bg-gray-700 rounded-lg"
                      >
                        <span className="text-primary-600 dark:text-primary-400 font-medium">
                          {ingredient.amount} {ingredient.unit}
                        </span>
                        <span className="text-gray-700 dark:text-gray-300">{ingredient.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Instructions */}
              {recipe.instructions && recipe.instructions.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    Instructions
                  </h3>
                  <ol className="space-y-4">
                    {recipe.instructions.map((instruction, index) => (
                      <li key={index} className="flex gap-4">
                        <span className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-semibold">
                          {index + 1}
                        </span>
                        <p className="text-gray-700 dark:text-gray-300 leading-relaxed flex-1">
                          {instruction}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Tags */}
              {(recipe.diets || recipe.dishTypes) && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {recipe.diets?.map((diet) => (
                    <span
                      key={diet}
                      className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 rounded-full text-sm"
                    >
                      {diet}
                    </span>
                  ))}
                  {recipe.dishTypes?.map((type) => (
                    <span
                      key={type}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full text-sm"
                    >
                      {type}
                    </span>
                  ))}
                </div>
              )}

              {/* Source link */}
              {recipe.sourceUrl && (
                <a
                  href={recipe.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
                >
                  View Original Recipe
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

