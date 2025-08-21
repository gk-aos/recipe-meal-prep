import React, { useState, useMemo } from 'react';
import { Search, Plus, X, Calendar, ShoppingCart, Clock, Users, Edit2, Trash2, ChevronDown, ChevronUp, Filter, Download, Link2, Loader2, Sparkles, ChefHat, Lightbulb } from 'lucide-react';

const RecipeMealPrepApp = () => {
  const [recipes, setRecipes] = useState([
    {
      id: 1,
      name: "Chicken Stir Fry",
      category: "Dinner",
      prepTime: 15,
      cookTime: 20,
      servings: 4,
      ingredients: [
        { item: "Chicken breast", amount: "500g" },
        { item: "Bell peppers", amount: "2" },
        { item: "Soy sauce", amount: "3 tbsp" },
        { item: "Garlic", amount: "3 cloves" },
        { item: "Ginger", amount: "1 tbsp" },
        { item: "Rice", amount: "2 cups" }
      ],
      instructions: "1. Cut chicken into cubes\n2. Slice vegetables\n3. Heat oil in wok\n4. Stir fry chicken until cooked\n5. Add vegetables and sauce\n6. Serve over rice",
      tags: ["quick", "healthy", "protein"]
    },
    {
      id: 2,
      name: "Overnight Oats",
      category: "Breakfast",
      prepTime: 5,
      cookTime: 0,
      servings: 2,
      ingredients: [
        { item: "Rolled oats", amount: "1 cup" },
        { item: "Milk", amount: "1 cup" },
        { item: "Honey", amount: "2 tbsp" },
        { item: "Berries", amount: "1/2 cup" },
        { item: "Chia seeds", amount: "1 tbsp" }
      ],
      instructions: "1. Mix oats with milk\n2. Add honey and chia seeds\n3. Refrigerate overnight\n4. Top with berries before serving",
      tags: ["no-cook", "healthy", "meal-prep"]
    }
  ]);

  const [mealPlan, setMealPlan] = useState({
    Monday: { breakfast: null, lunch: null, dinner: null },
    Tuesday: { breakfast: null, lunch: null, dinner: null },
    Wednesday: { breakfast: null, lunch: null, dinner: null },
    Thursday: { breakfast: null, lunch: null, dinner: null },
    Friday: { breakfast: null, lunch: null, dinner: null },
    Saturday: { breakfast: null, lunch: null, dinner: null },
    Sunday: { breakfast: null, lunch: null, dinner: null }
  });

  const [activeView, setActiveView] = useState('recipes');
  const [showAddRecipe, setShowAddRecipe] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [showAiAssistant, setShowAiAssistant] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [importUrl, setImportUrl] = useState('');
  const [isImporting, setIsImporting] = useState(false);
  const [importError, setImportError] = useState('');
  const [editingRecipe, setEditingRecipe] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [expandedRecipe, setExpandedRecipe] = useState(null);
  const [showQuickAdd, setShowQuickAdd] = useState(null);

  const [newRecipe, setNewRecipe] = useState({
    name: '',
    category: 'Breakfast',
    prepTime: '',
    cookTime: '',
    servings: '',
    ingredients: [{ item: '', amount: '' }],
    instructions: '',
    tags: []
  });

  const categories = ['Breakfast', 'Lunch', 'Dinner', 'Snack', 'Dessert'];
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const mealTypes = ['breakfast', 'lunch', 'dinner'];

  const filteredRecipes = useMemo(() => {
    return recipes.filter(recipe => {
      const matchesSearch = recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           recipe.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = filterCategory === 'all' || recipe.category === filterCategory;
      return matchesSearch && matchesCategory;
    });
  }, [recipes, searchTerm, filterCategory]);

  const handleAddIngredient = () => {
    setNewRecipe({
      ...newRecipe,
      ingredients: [...newRecipe.ingredients, { item: '', amount: '' }]
    });
  };

  const handleRemoveIngredient = (index) => {
    setNewRecipe({
      ...newRecipe,
      ingredients: newRecipe.ingredients.filter((_, i) => i !== index)
    });
  };

  const handleIngredientChange = (index, field, value) => {
    const updatedIngredients = [...newRecipe.ingredients];
    updatedIngredients[index][field] = value;
    setNewRecipe({ ...newRecipe, ingredients: updatedIngredients });
  };

  const handleImportFromPinterest = async () => {
    if (!importUrl.trim()) {
      setImportError('Please enter a Pinterest URL');
      return;
    }

    setIsImporting(true);
    setImportError('');

    try {
      // For demonstration purposes, we'll simulate the import with a mock recipe
      // In a real implementation, this would need a backend service to fetch Pinterest content
      // due to CORS restrictions in the browser
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock recipe data based on common Pinterest recipe format
      // In production, this would come from actual web scraping
      const mockRecipeData = {
        name: "Creamy Garlic Parmesan Chicken",
        category: "Dinner",
        prepTime: 15,
        cookTime: 25,
        servings: 4,
        ingredients: [
          { item: "Chicken breasts", amount: "4 pieces" },
          { item: "Heavy cream", amount: "1 cup" },
          { item: "Parmesan cheese", amount: "1/2 cup" },
          { item: "Garlic", amount: "4 cloves" },
          { item: "Butter", amount: "2 tbsp" },
          { item: "Italian seasoning", amount: "1 tsp" },
          { item: "Salt and pepper", amount: "to taste" },
          { item: "Fresh parsley", amount: "for garnish" }
        ],
        instructions: "1. Season chicken breasts with salt, pepper, and Italian seasoning\n2. Heat butter in a large skillet over medium-high heat\n3. Cook chicken for 6-7 minutes per side until golden brown\n4. Remove chicken and set aside\n5. In the same pan, sauté minced garlic for 1 minute\n6. Add heavy cream and bring to a gentle simmer\n7. Stir in Parmesan cheese until melted and smooth\n8. Return chicken to the pan and simmer for 5 minutes\n9. Garnish with fresh parsley and serve",
        tags: ["comfort food", "easy", "creamy", "dinner"]
      };

      // Note for users
      if (importUrl.includes('pinterest.com')) {
        console.log('Note: This is a demonstration. In production, you would need a backend service to fetch Pinterest content due to browser CORS restrictions.');
      }

      // Set the new recipe with imported data
      setNewRecipe({
        name: mockRecipeData.name || '',
        category: mockRecipeData.category || 'Dinner',
        prepTime: mockRecipeData.prepTime || '',
        cookTime: mockRecipeData.cookTime || '',
        servings: mockRecipeData.servings || '',
        ingredients: mockRecipeData.ingredients || [{ item: '', amount: '' }],
        instructions: mockRecipeData.instructions || '',
        tags: mockRecipeData.tags || []
      });

      // Close import modal and open add recipe modal
      setShowImportModal(false);
      setShowAddRecipe(true);
      setImportUrl('');
      
    } catch (error) {
      setImportError('Failed to import recipe. Please try again.');
    } finally {
      setIsImporting(false);
    }
  };

  const handleSaveRecipe = () => {
    if (!newRecipe.name || !newRecipe.servings) return;
    
    const recipeToSave = {
      ...newRecipe,
      id: editingRecipe ? editingRecipe.id : Date.now(),
      prepTime: parseInt(newRecipe.prepTime) || 0,
      cookTime: parseInt(newRecipe.cookTime) || 0,
      servings: parseInt(newRecipe.servings) || 1,
      ingredients: newRecipe.ingredients.filter(ing => ing.item && ing.amount),
      tags: newRecipe.tags.length > 0 ? newRecipe.tags : []
    };

    if (editingRecipe) {
      setRecipes(recipes.map(r => r.id === editingRecipe.id ? recipeToSave : r));
    } else {
      setRecipes([...recipes, recipeToSave]);
    }

    setNewRecipe({
      name: '',
      category: 'Breakfast',
      prepTime: '',
      cookTime: '',
      servings: '',
      ingredients: [{ item: '', amount: '' }],
      instructions: '',
      tags: []
    });
    setShowAddRecipe(false);
    setEditingRecipe(null);
  };

  const handleEditRecipe = (recipe) => {
    setNewRecipe({
      ...recipe,
      tags: recipe.tags || []
    });
    setEditingRecipe(recipe);
    setShowAddRecipe(true);
  };

  const handleDeleteRecipe = (id) => {
    setRecipes(recipes.filter(r => r.id !== id));
    // Remove from meal plan
    const updatedMealPlan = { ...mealPlan };
    days.forEach(day => {
      mealTypes.forEach(meal => {
        if (updatedMealPlan[day][meal] === id) {
          updatedMealPlan[day][meal] = null;
        }
      });
    });
    setMealPlan(updatedMealPlan);
  };

  const handleAddToMealPlan = (day, mealType, recipeId) => {
    setMealPlan({
      ...mealPlan,
      [day]: {
        ...mealPlan[day],
        [mealType]: recipeId
      }
    });
  };

  const generateShoppingList = () => {
    const ingredientMap = {};
    
    days.forEach(day => {
      mealTypes.forEach(mealType => {
        const recipeId = mealPlan[day][mealType];
        if (recipeId) {
          const recipe = recipes.find(r => r.id === recipeId);
          if (recipe) {
            recipe.ingredients.forEach(ing => {
              if (ingredientMap[ing.item]) {
                ingredientMap[ing.item] += ` + ${ing.amount}`;
              } else {
                ingredientMap[ing.item] = ing.amount;
              }
            });
          }
        }
      });
    });

    return Object.entries(ingredientMap).map(([item, amount]) => ({
      item,
      amount
    }));
  };

  const handleQuickAddToMealPlan = (recipeId, day, mealType) => {
    setMealPlan({
      ...mealPlan,
      [day]: {
        ...mealPlan[day],
        [mealType]: recipeId
      }
    });
    setShowQuickAdd(null);
  };

  const handleAiSuggestion = async (type) => {
    setAiLoading(true);
    
    try {
      // Simulate AI processing
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      if (type === 'suggest') {
        // Generate a recipe suggestion based on what's in the fridge
        const suggestion = {
          name: "Quick Veggie Stir-Fry",
          category: "Dinner",
          prepTime: 10,
          cookTime: 15,
          servings: 4,
          ingredients: [
            { item: "Mixed vegetables", amount: "2 cups" },
            { item: "Soy sauce", amount: "3 tbsp" },
            { item: "Sesame oil", amount: "1 tbsp" },
            { item: "Garlic", amount: "2 cloves" },
            { item: "Ginger", amount: "1 tsp" },
            { item: "Rice", amount: "2 cups" }
          ],
          instructions: "1. Cook rice according to package directions\n2. Heat sesame oil in a wok or large pan\n3. Add minced garlic and ginger, stir for 30 seconds\n4. Add mixed vegetables and stir-fry for 5-7 minutes\n5. Add soy sauce and toss everything together\n6. Serve hot over rice",
          tags: ["quick", "healthy", "vegetarian", "easy"]
        };
        
        setNewRecipe(suggestion);
        setShowAiAssistant(false);
        setShowAddRecipe(true);
        
      } else if (type === 'plan') {
        // Auto-fill meal plan with balanced meals
        const smartPlan = {
          Monday: { breakfast: 2, lunch: 1, dinner: 1 },
          Tuesday: { breakfast: 2, lunch: 1, dinner: 1 },
          Wednesday: { breakfast: 2, lunch: 1, dinner: 1 },
          Thursday: { breakfast: 2, lunch: 1, dinner: 1 },
          Friday: { breakfast: 2, lunch: 1, dinner: 1 },
          Saturday: { breakfast: 2, lunch: 1, dinner: 1 },
          Sunday: { breakfast: 2, lunch: 1, dinner: 1 }
        };
        
        setMealPlan(smartPlan);
        setShowAiAssistant(false);
        setActiveView('mealPlan');
        
      } else if (type === 'optimize') {
        // Generate a recipe based on the prompt
        const optimizedRecipe = {
          name: aiPrompt.includes('protein') ? "High-Protein Power Bowl" : "Balanced Nutrition Bowl",
          category: "Lunch",
          prepTime: 15,
          cookTime: 20,
          servings: 2,
          ingredients: [
            { item: aiPrompt.includes('protein') ? "Grilled chicken" : "Quinoa", amount: "200g" },
            { item: "Spinach", amount: "2 cups" },
            { item: "Avocado", amount: "1" },
            { item: "Cherry tomatoes", amount: "1 cup" },
            { item: "Feta cheese", amount: "50g" },
            { item: "Olive oil", amount: "2 tbsp" },
            { item: "Lemon", amount: "1" }
          ],
          instructions: "1. Cook your base (chicken or quinoa)\n2. Arrange spinach in bowls\n3. Top with cooked base\n4. Add sliced avocado, tomatoes, and feta\n5. Drizzle with olive oil and lemon juice\n6. Season with salt and pepper",
          tags: aiPrompt.toLowerCase().split(' ').filter(word => ['healthy', 'protein', 'quick', 'easy', 'vegetarian'].includes(word))
        };
        
        setNewRecipe(optimizedRecipe);
        setShowAiAssistant(false);
        setShowAddRecipe(true);
      }
      
    } catch (error) {
      console.error('AI suggestion failed:', error);
    } finally {
      setAiLoading(false);
      setAiPrompt('');
    }
  };

  const shoppingList = useMemo(() => generateShoppingList(), [mealPlan, recipes]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <div className="max-w-7xl mx-auto">
        <header className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">
            Recipe & Meal Prep Hub
          </h1>
          <div className="flex gap-4 mt-4">
            <button
              onClick={() => setActiveView('recipes')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                activeView === 'recipes' 
                  ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white shadow-md' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Recipes
            </button>
            <button
              onClick={() => setActiveView('mealPlan')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                activeView === 'mealPlan' 
                  ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white shadow-md' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Meal Plan
            </button>
            <button
              onClick={() => setActiveView('shoppingList')}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                activeView === 'shoppingList' 
                  ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white shadow-md' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Shopping List
            </button>
          </div>
        </header>

        {activeView === 'recipes' && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <div className="flex gap-4 flex-1">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Search recipes or tags..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Categories</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowAiAssistant(true)}
                  className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:shadow-lg transition-shadow"
                >
                  <Sparkles size={20} />
                  AI Chef
                </button>
                <button
                  onClick={() => setShowImportModal(true)}
                  className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:shadow-lg transition-shadow"
                >
                  <Download size={20} />
                  Pinterest
                </button>
                <button
                  onClick={() => setShowAddRecipe(true)}
                  className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:shadow-lg transition-shadow"
                >
                  <Plus size={20} />
                  Recipe
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredRecipes.map(recipe => (
                <div key={recipe.id} className="border rounded-xl p-4 hover:shadow-lg transition-all relative">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-800">{recipe.name}</h3>
                    <div className="flex gap-1">
                      <button
                        onClick={() => setShowQuickAdd(showQuickAdd === recipe.id ? null : recipe.id)}
                        className="p-1 hover:bg-green-100 rounded relative"
                        title="Add to meal plan"
                      >
                        <Calendar size={16} className="text-green-600" />
                      </button>
                      <button
                        onClick={() => handleEditRecipe(recipe)}
                        className="p-1 hover:bg-gray-100 rounded"
                      >
                        <Edit2 size={16} className="text-gray-600" />
                      </button>
                      <button
                        onClick={() => handleDeleteRecipe(recipe.id)}
                        className="p-1 hover:bg-red-100 rounded"
                      >
                        <Trash2 size={16} className="text-red-600" />
                      </button>
                    </div>
                  </div>
                  
                  {showQuickAdd === recipe.id && (
                    <div className="absolute top-12 right-0 bg-white border-2 border-green-200 rounded-lg shadow-xl p-3 z-10 w-64">
                      <div className="mb-2 font-semibold text-sm text-gray-700">Add to Meal Plan:</div>
                      <div className="space-y-2 max-h-64 overflow-y-auto">
                        {days.map(day => (
                          <div key={day} className="text-sm">
                            <div className="font-medium text-gray-600 mb-1">{day}</div>
                            <div className="flex gap-1">
                              {mealTypes.map(meal => (
                                <button
                                  key={meal}
                                  onClick={() => handleQuickAddToMealPlan(recipe.id, day, meal)}
                                  className={`px-2 py-1 rounded text-xs capitalize ${
                                    mealPlan[day][meal] === recipe.id 
                                      ? 'bg-green-500 text-white' 
                                      : 'bg-gray-100 hover:bg-green-100 text-gray-700'
                                  }`}
                                >
                                  {meal}
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                      <button
                        onClick={() => setShowQuickAdd(null)}
                        className="mt-2 w-full text-xs text-gray-500 hover:text-gray-700"
                      >
                        Close
                      </button>
                    </div>
                  )}
                  
                  <div className="flex gap-4 text-sm text-gray-600 mb-3">
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {recipe.prepTime + recipe.cookTime} min
                    </span>
                    <span className="flex items-center gap-1">
                      <Users size={14} />
                      {recipe.servings} servings
                    </span>
                  </div>

                  <div className="mb-3">
                    <span className="inline-block px-2 py-1 bg-blue-100 text-blue-700 rounded text-sm font-medium">
                      {recipe.category}
                    </span>
                    {recipe.tags && recipe.tags.map(tag => (
                      <span key={tag} className="inline-block ml-2 px-2 py-1 bg-gray-100 text-gray-600 rounded text-sm">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => setExpandedRecipe(expandedRecipe === recipe.id ? null : recipe.id)}
                    className="w-full text-left text-sm text-blue-600 hover:text-blue-800 flex items-center justify-between"
                  >
                    View Details
                    {expandedRecipe === recipe.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>

                  {expandedRecipe === recipe.id && (
                    <div className="mt-3 pt-3 border-t">
                      <h4 className="font-semibold mb-2">Ingredients:</h4>
                      <ul className="text-sm text-gray-600 mb-3">
                        {recipe.ingredients.map((ing, idx) => (
                          <li key={idx}>• {ing.amount} {ing.item}</li>
                        ))}
                      </ul>
                      <h4 className="font-semibold mb-2">Instructions:</h4>
                      <p className="text-sm text-gray-600 whitespace-pre-line">{recipe.instructions}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeView === 'mealPlan' && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6">Weekly Meal Plan</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <th className="text-left p-2">Day</th>
                    <th className="text-left p-2">Breakfast</th>
                    <th className="text-left p-2">Lunch</th>
                    <th className="text-left p-2">Dinner</th>
                  </tr>
                </thead>
                <tbody>
                  {days.map(day => (
                    <tr key={day} className="border-t">
                      <td className="p-2 font-semibold">{day}</td>
                      {mealTypes.map(mealType => (
                        <td key={mealType} className="p-2">
                          <select
                            value={mealPlan[day][mealType] || ''}
                            onChange={(e) => handleAddToMealPlan(day, mealType, e.target.value ? parseInt(e.target.value) : null)}
                            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="">Select meal...</option>
                            {recipes
                              .filter(r => {
                                if (mealType === 'breakfast') return r.category === 'Breakfast';
                                if (mealType === 'lunch') return r.category === 'Lunch' || r.category === 'Snack';
                                if (mealType === 'dinner') return r.category === 'Dinner';
                                return true;
                              })
                              .map(recipe => (
                                <option key={recipe.id} value={recipe.id}>
                                  {recipe.name}
                                </option>
                              ))}
                          </select>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeView === 'shoppingList' && (
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <ShoppingCart size={28} />
              Shopping List
            </h2>
            {shoppingList.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {shoppingList.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <input type="checkbox" className="w-5 h-5" />
                    <span className="flex-1">
                      <strong>{item.item}</strong> - {item.amount}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">Add recipes to your meal plan to generate a shopping list.</p>
            )}
          </div>
        )}

        {showAiAssistant && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 max-w-md w-full">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <Sparkles className="text-purple-500" size={24} />
                  AI Chef Assistant
                </h2>
                <button
                  onClick={() => {
                    setShowAiAssistant(false);
                    setAiPrompt('');
                  }}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid gap-3">
                  <button
                    onClick={() => handleAiSuggestion('suggest')}
                    disabled={aiLoading}
                    className="p-4 border-2 border-purple-200 rounded-xl hover:bg-purple-50 transition-colors text-left disabled:opacity-50"
                  >
                    <div className="flex items-center gap-3">
                      <ChefHat className="text-purple-500" size={24} />
                      <div>
                        <div className="font-semibold">What can I make?</div>
                        <div className="text-sm text-gray-600">Get a recipe based on common ingredients</div>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleAiSuggestion('plan')}
                    disabled={aiLoading}
                    className="p-4 border-2 border-indigo-200 rounded-xl hover:bg-indigo-50 transition-colors text-left disabled:opacity-50"
                  >
                    <div className="flex items-center gap-3">
                      <Calendar className="text-indigo-500" size={24} />
                      <div>
                        <div className="font-semibold">Plan my week</div>
                        <div className="text-sm text-gray-600">Auto-fill meal plan with balanced meals</div>
                      </div>
                    </div>
                  </button>

                  <div className="p-4 border-2 border-blue-200 rounded-xl">
                    <div className="flex items-center gap-3 mb-3">
                      <Lightbulb className="text-blue-500" size={24} />
                      <div>
                        <div className="font-semibold">Create custom recipe</div>
                        <div className="text-sm text-gray-600">Describe what you want</div>
                      </div>
                    </div>
                    <input
                      type="text"
                      value={aiPrompt}
                      onChange={(e) => setAiPrompt(e.target.value)}
                      placeholder="e.g., healthy high-protein lunch"
                      className="w-full p-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      disabled={aiLoading}
                    />
                    <button
                      onClick={() => aiPrompt && handleAiSuggestion('optimize')}
                      disabled={aiLoading || !aiPrompt.trim()}
                      className="mt-2 w-full py-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
                    >
                      Generate Recipe
                    </button>
                  </div>
                </div>

                {aiLoading && (
                  <div className="flex items-center justify-center py-4">
                    <Loader2 className="animate-spin text-purple-500" size={32} />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {showImportModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 max-w-md w-full">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <Download className="text-pink-500" size={24} />
                  Import from Pinterest
                </h2>
                <button
                  onClick={() => {
                    setShowImportModal(false);
                    setImportUrl('');
                    setImportError('');
                  }}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Pinterest Recipe URL
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Link2 className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                      <input
                        type="text"
                        value={importUrl}
                        onChange={(e) => {
                          setImportUrl(e.target.value);
                          setImportError('');
                        }}
                        placeholder="https://pinterest.com/pin/..."
                        className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                        disabled={isImporting}
                      />
                    </div>
                  </div>
                  {importError && (
                    <p className="text-red-500 text-sm mt-2">{importError}</p>
                  )}
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>Demo Mode:</strong> This will load a sample recipe to demonstrate the import feature. In production, you would need a backend service to fetch real Pinterest recipes due to browser security restrictions (CORS).
                  </p>
                  <p className="text-sm text-blue-700 mt-2">
                    For a fully functional version, you would need:
                    • A backend API endpoint to fetch Pinterest pages
                    • Web scraping to extract recipe data
                    • Or use Pinterest's official API (requires approval)
                  </p>
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => {
                      setShowImportModal(false);
                      setImportUrl('');
                      setImportError('');
                    }}
                    className="px-4 py-2 border rounded-lg hover:bg-gray-50"
                    disabled={isImporting}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleImportFromPinterest}
                    disabled={isImporting || !importUrl.trim()}
                    className="px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-lg hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {isImporting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Importing...
                      </>
                    ) : (
                      <>
                        <Download size={16} />
                        Import Recipe
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {showAddRecipe && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">
                  {editingRecipe ? 'Edit Recipe' : 'Add New Recipe'}
                </h2>
                <button
                  onClick={() => {
                    setShowAddRecipe(false);
                    setEditingRecipe(null);
                    setNewRecipe({
                      name: '',
                      category: 'Breakfast',
                      prepTime: '',
                      cookTime: '',
                      servings: '',
                      ingredients: [{ item: '', amount: '' }],
                      instructions: '',
                      tags: []
                    });
                  }}
                  className="p-1 hover:bg-gray-100 rounded"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Recipe Name</label>
                  <input
                    type="text"
                    value={newRecipe.name}
                    onChange={(e) => setNewRecipe({ ...newRecipe, name: e.target.value })}
                    className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter recipe name"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Category</label>
                    <select
                      value={newRecipe.category}
                      onChange={(e) => setNewRecipe({ ...newRecipe, category: e.target.value })}
                      className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Servings</label>
                    <input
                      type="number"
                      value={newRecipe.servings}
                      onChange={(e) => setNewRecipe({ ...newRecipe, servings: e.target.value })}
                      className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="4"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Prep Time (minutes)</label>
                    <input
                      type="number"
                      value={newRecipe.prepTime}
                      onChange={(e) => setNewRecipe({ ...newRecipe, prepTime: e.target.value })}
                      className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="15"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Cook Time (minutes)</label>
                    <input
                      type="number"
                      value={newRecipe.cookTime}
                      onChange={(e) => setNewRecipe({ ...newRecipe, cookTime: e.target.value })}
                      className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="30"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Ingredients</label>
                  {newRecipe.ingredients.map((ing, idx) => (
                    <div key={idx} className="flex gap-2 mb-2">
                      <input
                        type="text"
                        value={ing.amount}
                        onChange={(e) => handleIngredientChange(idx, 'amount', e.target.value)}
                        className="w-1/3 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Amount"
                      />
                      <input
                        type="text"
                        value={ing.item}
                        onChange={(e) => handleIngredientChange(idx, 'item', e.target.value)}
                        className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Ingredient"
                      />
                      {newRecipe.ingredients.length > 1 && (
                        <button
                          onClick={() => handleRemoveIngredient(idx)}
                          className="p-2 text-red-600 hover:bg-red-100 rounded"
                        >
                          <X size={20} />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    onClick={handleAddIngredient}
                    className="text-blue-600 hover:text-blue-800 text-sm flex items-center gap-1"
                  >
                    <Plus size={16} />
                    Add Ingredient
                  </button>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Instructions</label>
                  <textarea
                    value={newRecipe.instructions}
                    onChange={(e) => setNewRecipe({ ...newRecipe, instructions: e.target.value })}
                    className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-32"
                    placeholder="Enter cooking instructions..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Tags (comma-separated)</label>
                  <input
                    type="text"
                    value={newRecipe.tags.join(', ')}
                    onChange={(e) => setNewRecipe({ 
                      ...newRecipe, 
                      tags: e.target.value.split(',').map(t => t.trim()).filter(t => t)
                    })}
                    className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="quick, healthy, vegetarian"
                  />
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => {
                      setShowAddRecipe(false);
                      setEditingRecipe(null);
                      setNewRecipe({
                        name: '',
                        category: 'Breakfast',
                        prepTime: '',
                        cookTime: '',
                        servings: '',
                        ingredients: [{ item: '', amount: '' }],
                        instructions: '',
                        tags: []
                      });
                    }}
                    className="px-4 py-2 border rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSaveRecipe}
                    className="px-4 py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg hover:shadow-lg"
                  >
                    {editingRecipe ? 'Update Recipe' : 'Save Recipe'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeMealPrepApp;
