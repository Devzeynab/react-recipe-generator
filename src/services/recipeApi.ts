/**
 * Recipe API Service
 * Provides recipe search functionality using Spoonacular API or mock data
 * 
 * Note: Spoonacular API requires an API key. For demo purposes, this uses mock data.
 * To use real API:
 * 1. Get API key from https://spoonacular.com/food-api
 * 2. Set API_KEY constant below
 * 3. Uncomment the real API code
 */

import { Recipe, RecipeSearchResponse } from '../types';

// API Configuration
const API_KEY = ''; // Add your Spoonacular API key here
const BASE_URL = 'https://api.spoonacular.com/recipes';

/**
 * Generate mock recipes based on ingredients
 * This provides working data without API key
 */
const generateMockRecipes = (ingredients: string[]): Recipe[] => {
  // Sample recipe templates that can be customized
  const recipeTemplates: Omit<Recipe, 'id'>[] = [
    {
      title: `Delicious ${ingredients[0] || 'Mixed'} Pasta`,
      image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400',
      readyInMinutes: 30,
      servings: 4,
      summary: `A tasty pasta dish featuring ${ingredients.slice(0, 3).join(', ')} and more fresh ingredients. Perfect for a quick and satisfying meal.`,
      extendedIngredients: ingredients.map((ing, idx) => ({
        id: idx + 1,
        name: ing.toLowerCase(),
        original: `1 cup ${ing}`,
        amount: 1,
        unit: 'cup',
      })),
      instructions: [
        'Boil water in a large pot and add salt.',
        'Cook pasta according to package instructions.',
        `Heat oil in a pan and sauté ${ingredients[0] || 'vegetables'} until tender.`,
        'Add remaining ingredients and cook for 5 minutes.',
        'Drain pasta and mix with the sauce.',
        'Serve hot and enjoy!',
      ],
      cuisines: ['Italian'],
      dishTypes: ['lunch', 'dinner'],
      diets: ['vegetarian'],
    },
    {
      title: `${ingredients.slice(0, 2).join(' & ')} Stir Fry`,
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
      readyInMinutes: 20,
      servings: 3,
      summary: `A quick and healthy stir fry with ${ingredients.slice(0, 2).join(' and ')}. Packed with flavor and nutrients.`,
      extendedIngredients: ingredients.map((ing, idx) => ({
        id: idx + 1,
        name: ing.toLowerCase(),
        original: `200g ${ing}`,
        amount: 200,
        unit: 'g',
      })),
      instructions: [
        'Cut all vegetables into bite-sized pieces.',
        'Heat a wok or large pan over high heat.',
        'Add oil and stir-fry vegetables for 5 minutes.',
        'Add seasonings and continue cooking for 2 minutes.',
        'Serve immediately over rice or noodles.',
      ],
      cuisines: ['Asian'],
      dishTypes: ['lunch', 'dinner'],
      diets: ['vegan'],
    },
    {
      title: `Healthy ${ingredients[0] || 'Vegetable'} Salad`,
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400',
      readyInMinutes: 15,
      servings: 2,
      summary: `A fresh and vibrant salad combining ${ingredients.slice(0, 4).join(', ')} for a light and nutritious meal.`,
      extendedIngredients: ingredients.map((ing, idx) => ({
        id: idx + 1,
        name: ing.toLowerCase(),
        original: `1/2 cup ${ing}`,
        amount: 0.5,
        unit: 'cup',
      })),
      instructions: [
        'Wash and dry all vegetables thoroughly.',
        'Chop vegetables into desired sizes.',
        'Combine all ingredients in a large bowl.',
        'Drizzle with olive oil and lemon juice.',
        'Toss gently and season with salt and pepper.',
        'Serve fresh and enjoy!',
      ],
      cuisines: ['Mediterranean'],
      dishTypes: ['lunch', 'dinner'],
      diets: ['vegetarian', 'vegan'],
    },
    {
      title: `${ingredients.slice(0, 2).join(' & ')} Soup`,
      image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400',
      readyInMinutes: 45,
      servings: 4,
      summary: `A comforting and hearty soup made with ${ingredients.slice(0, 3).join(', ')}. Perfect for cold days.`,
      extendedIngredients: ingredients.map((ing, idx) => ({
        id: idx + 1,
        name: ing.toLowerCase(),
        original: `2 cups ${ing}`,
        amount: 2,
        unit: 'cup',
      })),
      instructions: [
        'Heat oil in a large pot over medium heat.',
        `Add ${ingredients[0] || 'vegetables'} and cook until softened.`,
        'Add broth and bring to a boil.',
        'Reduce heat and simmer for 30 minutes.',
        'Season to taste and serve hot.',
      ],
      cuisines: ['International'],
      dishTypes: ['lunch', 'dinner'],
      diets: ['vegetarian'],
    },
    {
      title: `Quick ${ingredients[0] || 'Ingredient'} Wrap`,
      image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400',
      readyInMinutes: 10,
      servings: 1,
      summary: `A fast and easy wrap filled with ${ingredients.slice(0, 3).join(', ')}. Great for a quick meal on the go.`,
      extendedIngredients: ingredients.slice(0, 5).map((ing, idx) => ({
        id: idx + 1,
        name: ing.toLowerCase(),
        original: `1/4 cup ${ing}`,
        amount: 0.25,
        unit: 'cup',
      })),
      instructions: [
        'Warm a tortilla or wrap.',
        'Layer ingredients in the center.',
        'Add your favorite sauce or dressing.',
        'Fold the sides and roll tightly.',
        'Cut in half and serve immediately.',
      ],
      cuisines: ['International'],
      dishTypes: ['lunch', 'snack'],
      diets: ['vegetarian'],
    },
  ];

  // Generate recipes with unique IDs based on ingredients
  return recipeTemplates.slice(0, 5).map((template, idx) => ({
    ...template,
    id: Date.now() + idx,
  }));
};

/**
 * Search for recipes by ingredients
 * Uses real API if API key is available, otherwise uses mock data
 * @param ingredients - Array of ingredient names
 * @returns Promise with recipe search results
 */
export const searchRecipesByIngredients = async (
  ingredients: string[]
): Promise<RecipeSearchResponse> => {
  // If no ingredients provided, return empty results
  if (!ingredients || ingredients.length === 0) {
    return { recipes: [], totalResults: 0 };
  }

  // If API key is not set, use mock data
  if (!API_KEY) {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    const mockRecipes = generateMockRecipes(ingredients);
    return {
      recipes: mockRecipes,
      totalResults: mockRecipes.length,
    };
  }

  // Real API call (uncomment when API key is available)
  try {
    const ingredientsString = ingredients.join(',+');
    const url = `${BASE_URL}/findByIngredients?ingredients=${ingredientsString}&number=10&apiKey=${API_KEY}`;

    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    // Fetch detailed information for each recipe
    const recipePromises = data.slice(0, 5).map(async (item: any) => {
      const detailUrl = `${BASE_URL}/${item.id}/information?apiKey=${API_KEY}`;
      const detailResponse = await fetch(detailUrl);
      const detailData = await detailResponse.json();

      return {
        id: detailData.id,
        title: detailData.title,
        image: detailData.image,
        readyInMinutes: detailData.readyInMinutes,
        servings: detailData.servings,
        sourceUrl: detailData.sourceUrl,
        summary: detailData.summary,
        extendedIngredients: detailData.extendedIngredients || [],
        instructions: detailData.instructions
          ? detailData.instructions.split('\n').filter((inst: string) => inst.trim())
          : [],
        cuisines: detailData.cuisines || [],
        dishTypes: detailData.dishTypes || [],
        diets: detailData.diets || [],
      } as Recipe;
    });

    const recipes = await Promise.all(recipePromises);

    return {
      recipes,
      totalResults: recipes.length,
    };
  } catch (error) {
    console.error('Error fetching recipes from API:', error);
    // Fallback to mock data on error
    const mockRecipes = generateMockRecipes(ingredients);
    return {
      recipes: mockRecipes,
      totalResults: mockRecipes.length,
    };
  }
};

/**
 * Get detailed recipe information by ID
 * @param recipeId - Recipe ID
 * @returns Promise with recipe details
 */
export const getRecipeDetails = async (recipeId: number): Promise<Recipe | null> => {
  if (!API_KEY) {
    // Return null for mock data (already have full details)
    return null;
  }

  try {
    const url = `${BASE_URL}/${recipeId}/information?apiKey=${API_KEY}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    return {
      id: data.id,
      title: data.title,
      image: data.image,
      readyInMinutes: data.readyInMinutes,
      servings: data.servings,
      sourceUrl: data.sourceUrl,
      summary: data.summary,
      extendedIngredients: data.extendedIngredients || [],
      instructions: data.instructions
        ? data.instructions.split('\n').filter((inst: string) => inst.trim())
        : [],
      cuisines: data.cuisines || [],
      dishTypes: data.dishTypes || [],
      diets: data.diets || [],
    } as Recipe;
  } catch (error) {
    console.error('Error fetching recipe details:', error);
    return null;
  }
};

