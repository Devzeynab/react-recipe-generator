# Smart Recipe Generator

A modern, intelligent recipe generator built with React and TypeScript. Enter your available ingredients and get personalized recipe suggestions!

![React](https://img.shields.io/badge/React-18.2.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2.2-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.3.6-38bdf8)

## ✨ Features

### Core Features
- ✅ **Multi-Ingredient Input** - Add multiple ingredients with tag-style interface
- 🎯 **Smart Recipe Search** - Generate recipes based on available ingredients
- 📋 **Recipe Cards** - Beautiful cards with images, title, cooking time, and servings
- 🔍 **Detailed Recipe View** - Full recipe details in a modal with:
  - Complete ingredients list
  - Step-by-step cooking instructions
  - Nutritional information
  - Recipe summary
- ⚡ **Loading States** - Smooth loading indicators and skeleton loaders
- 🚨 **Error Handling** - User-friendly error messages
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- 🌙 **Dark/Light Mode** - Toggle between themes with system preference detection

### Additional Features
- 🏷️ **Ingredient Tags** - Easy-to-remove ingredient tags
- ⌨️ **Keyboard Support** - Press Enter or comma to add ingredients, Escape to close modal
- 🖼️ **Image Fallback** - Beautiful placeholder images for missing recipe photos
- 💾 **Theme Persistence** - Theme preference saved to localStorage

## 🛠️ Tech Stack

- **React 18** - UI library with functional components
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **Spoonacular API** - Recipe API (optional, includes mock data)

## 📦 Installation

1. **Navigate to the project directory:**
```bash
cd react-recipe-generator
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm run dev
```

4. **Open your browser:**
Navigate to `http://localhost:5173`

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
react-recipe-generator/
├── src/
│   ├── components/              # React components
│   │   ├── IngredientInput.tsx  # Multi-ingredient input
│   │   ├── RecipeCard.tsx       # Recipe card display
│   │   ├── RecipeModal.tsx      # Detailed recipe modal
│   │   ├── Loading.tsx          # Loading indicators
│   │   ├── Error.tsx            # Error components
│   │   └── ThemeToggle.tsx      # Dark/light mode toggle
│   ├── hooks/
│   │   ├── useRecipeSearch.ts   # Recipe search hook
│   │   └── useTheme.ts          # Theme management hook
│   ├── pages/
│   │   └── Home.tsx             # Main home page
│   ├── services/
│   │   └── recipeApi.ts         # Recipe API service
│   ├── types/
│   │   └── index.ts             # TypeScript definitions
│   ├── App.tsx                  # Root component
│   ├── main.tsx                 # Application entry point
│   └── index.css                # Global styles
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## 🔑 API Configuration (Optional)

The application works out of the box with mock data. To use real recipe data:

### Using Spoonacular API

1. **Get an API Key:**
   - Visit [Spoonacular API](https://spoonacular.com/food-api)
   - Sign up for a free account
   - Get your API key

2. **Add API Key:**
   
   **Option 1: Direct in code (not recommended for production)**
   - Open `src/services/recipeApi.ts`
   - Update the `API_KEY` constant:
   ```typescript
   const API_KEY = 'your-api-key-here';
   ```

   **Option 2: Environment Variable (Recommended)**
   - Create a `.env` file in the root directory:
   ```env
   VITE_SPOONACULAR_API_KEY=your-api-key-here
   ```
   - Update `src/services/recipeApi.ts`:
   ```typescript
   const API_KEY = import.meta.env.VITE_SPOONACULAR_API_KEY || '';
   ```

**Note:** Without an API key, the app uses high-quality mock data that demonstrates all features perfectly.

## 🎯 Key Components

### IngredientInput
- Tag-style ingredient input
- Add ingredients by pressing Enter or comma
- Remove ingredients with X button
- Auto-clear input after adding

### RecipeCard
- Displays recipe preview
- Shows image, title, cooking time, servings
- Hover effects for better UX
- Click to view full details

### RecipeModal
- Full recipe details in a modal
- Scrollable content with image header
- Ingredients list with measurements
- Step-by-step instructions
- Recipe tags (diets, dish types)
- External recipe link

### useRecipeSearch Hook
- Manages recipe search state
- Handles API calls
- Error handling
- Loading states

### useTheme Hook
- Dark/light mode management
- System preference detection
- localStorage persistence

## 🎨 Customization

### Changing Colors
Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom colors
      },
    },
  },
}
```

### Modifying Mock Data
Edit the `generateMockRecipes` function in `src/services/recipeApi.ts` to customize mock recipes.

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🌐 Deployment

### Deploy to Vercel

1. **Install Vercel CLI:**
```bash
npm i -g vercel
```

2. **Deploy:**
```bash
vercel
```

3. **Add Environment Variable (if using API):**
   - Go to Vercel project settings
   - Add `VITE_SPOONACULAR_API_KEY` environment variable
   - Redeploy

### Deploy to Netlify

1. **Build:**
```bash
npm run build
```

2. **Deploy the `dist` folder** to Netlify

3. **Add Environment Variable (if using API):**
   - Go to Netlify site settings
   - Add `VITE_SPOONACULAR_API_KEY` build environment variable

## 🐛 Troubleshooting

### No recipes showing
- Make sure you've entered at least one ingredient
- Check browser console for errors
- If using API, verify API key is correct

### Images not loading
- Recipe images use placeholder URLs
- Check internet connection
- Some images may fail to load (fallback is included)

## 📝 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

## 📚 Resources

- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Spoonacular API Documentation](https://spoonacular.com/food-api/docs)

---

Made with ❤️ using React, TypeScript, and Tailwind CSS

**Note:** This project includes high-quality mock data that works immediately without any API key, so you can start using it right away!

