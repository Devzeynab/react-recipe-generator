/**
 * Type definitions for the Smart Recipe Generator application
 */

// Recipe interface
export interface Recipe {
  id: number;
  title: string;
  image: string;
  readyInMinutes: number;
  servings: number;
  sourceUrl?: string;
  summary: string;
  extendedIngredients: Ingredient[];
  instructions: string[];
  cuisines: string[];
  dishTypes: string[];
  diets: string[];
}

// Ingredient interface
export interface Ingredient {
  id: number;
  name: string;
  original: string;
  amount: number;
  unit: string;
}

// Recipe search response
export interface RecipeSearchResponse {
  recipes: Recipe[];
  totalResults: number;
}

// API error type
export interface ApiError {
  message: string;
  code?: string;
}

