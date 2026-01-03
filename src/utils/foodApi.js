// Food API Service - Multiple sources including Filipino foods

// Open Food Facts API (No key needed, includes Filipino foods)
export const searchOpenFoodFacts = async (query) => {
  try {
    const response = await fetch(
      `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&action=process&json=1&page_size=20`
    );
    
    if (!response.ok) {
      throw new Error('Open Food Facts API error');
    }
    
    const data = await response.json();
    
    // Format the results
    return data.products.map(product => ({
      id: product.code || product._id,
      name: product.product_name || 'Unknown Product',
      brand: product.brands || '',
      calories: product.nutriments?.['energy-kcal'] || 0,
      protein: product.nutriments?.proteins || 0,
      carbs: product.nutriments?.carbohydrates || 0,
      fat: product.nutriments?.fat || 0,
      fiber: product.nutriments?.fiber || 0,
      servingSize: product.serving_size || '100g',
      servingUnit: 'g',
      source: 'Open Food Facts',
      imageUrl: product.image_url || null
    }));
  } catch (error) {
    console.error('Error searching Open Food Facts:', error);
    return [];
  }
};

// USDA FoodData Central API (Backup - requires API key)
export const searchUSDA = async (query) => {
  const apiKey = process.env.REACT_APP_USDA_API_KEY;
  
  if (!apiKey) {
    console.warn('USDA API key not found');
    return [];
  }
  
  try {
    const response = await fetch(
      `https://api.nal.usda.gov/fdc/v1/foods/search?api_key=${apiKey}&query=${encodeURIComponent(query)}&pageSize=20`
    );
    
    if (!response.ok) {
      throw new Error('USDA API error');
    }
    
    const data = await response.json();
    
    // Format the results
    return data.foods.map(food => {
      const nutrients = food.foodNutrients || [];
      
      const getNutrient = (nutrientName) => {
        const nutrient = nutrients.find(n => 
          n.nutrientName?.toLowerCase().includes(nutrientName.toLowerCase())
        );
        return nutrient ? nutrient.value : 0;
      };
      
      return {
        id: food.fdcId,
        name: food.description || 'Unknown Food',
        brand: food.brandOwner || '',
        calories: getNutrient('energy'),
        protein: getNutrient('protein'),
        carbs: getNutrient('carbohydrate'),
        fat: getNutrient('total lipid'),
        fiber: getNutrient('fiber'),
        servingSize: food.servingSize || 100,
        servingUnit: food.servingSizeUnit || 'g',
        source: 'USDA'
      };
    });
  } catch (error) {
    console.error('Error searching USDA:', error);
    return [];
  }
};

// Combined search - searches both APIs
export const searchFoods = async (query) => {
  if (!query || query.trim().length < 2) {
    return [];
  }
  
  try {
    // Search both APIs in parallel
    const [openFoodResults, usdaResults] = await Promise.all([
      searchOpenFoodFacts(query),
      searchUSDA(query)
    ]);
    
    // Combine results, Open Food Facts first (better for Filipino foods)
    const combined = [...openFoodResults, ...usdaResults];
    
    // Remove duplicates based on name similarity
    const unique = combined.filter((food, index, self) => 
      index === self.findIndex(f => 
        f.name.toLowerCase() === food.name.toLowerCase()
      )
    );
    
    return unique;
  } catch (error) {
    console.error('Error searching foods:', error);
    return [];
  }
};

// Common Filipino foods (fallback database)
export const filipinoFoods = [
  {
    id: 'fil-1',
    name: 'Adobo (Chicken)',
    calories: 195,
    protein: 26,
    carbs: 8,
    fat: 6,
    servingSize: '1 cup',
    servingUnit: 'cup',
    source: 'Filipino Database'
  },
  {
    id: 'fil-2',
    name: 'Sinigang (Pork)',
    calories: 220,
    protein: 18,
    carbs: 12,
    fat: 11,
    servingSize: '1 cup',
    servingUnit: 'cup',
    source: 'Filipino Database'
  },
  {
    id: 'fil-3',
    name: 'Pancit Canton',
    calories: 285,
    protein: 8,
    carbs: 45,
    fat: 8,
    servingSize: '1 cup',
    servingUnit: 'cup',
    source: 'Filipino Database'
  },
  {
    id: 'fil-4',
    name: 'Lechon Kawali',
    calories: 450,
    protein: 25,
    carbs: 2,
    fat: 38,
    servingSize: '100g',
    servingUnit: 'g',
    source: 'Filipino Database'
  },
  {
    id: 'fil-5',
    name: 'Lumpia (Fried)',
    calories: 150,
    protein: 5,
    carbs: 15,
    fat: 8,
    servingSize: '2 pieces',
    servingUnit: 'pieces',
    source: 'Filipino Database'
  },
  {
    id: 'fil-6',
    name: 'Kare-Kare',
    calories: 320,
    protein: 22,
    carbs: 18,
    fat: 18,
    servingSize: '1 cup',
    servingUnit: 'cup',
    source: 'Filipino Database'
  },
  {
    id: 'fil-7',
    name: 'Sisig',
    calories: 280,
    protein: 20,
    carbs: 6,
    fat: 19,
    servingSize: '1 cup',
    servingUnit: 'cup',
    source: 'Filipino Database'
  },
  {
    id: 'fil-8',
    name: 'Rice (Steamed White)',
    calories: 205,
    protein: 4,
    carbs: 45,
    fat: 0.4,
    servingSize: '1 cup',
    servingUnit: 'cup',
    source: 'Filipino Database'
  },
  {
    id: 'fil-9',
    name: 'Tinola (Chicken)',
    calories: 165,
    protein: 20,
    carbs: 8,
    fat: 6,
    servingSize: '1 cup',
    servingUnit: 'cup',
    source: 'Filipino Database'
  },
  {
    id: 'fil-10',
    name: 'Halo-Halo',
    calories: 285,
    protein: 6,
    carbs: 52,
    fat: 7,
    servingSize: '1 cup',
    servingUnit: 'cup',
    source: 'Filipino Database'
  },
  {
    id: 'fil-11',
    name: 'Tuyo (Dried Fish)',
    calories: 85,
    protein: 18,
    carbs: 0,
    fat: 1,
    servingSize: '1 piece',
    servingUnit: 'piece',
    source: 'Filipino Database'
  },
  {
    id: 'fil-12',
    name: 'Tocino (Pork)',
    calories: 320,
    protein: 15,
    carbs: 18,
    fat: 21,
    servingSize: '100g',
    servingUnit: 'g',
    source: 'Filipino Database'
  },
  {
    id: 'fil-13',
    name: 'Longganisa',
    calories: 340,
    protein: 16,
    carbs: 12,
    fat: 26,
    servingSize: '2 pieces',
    servingUnit: 'pieces',
    source: 'Filipino Database'
  },
  {
    id: 'fil-14',
    name: 'Bibingka',
    calories: 245,
    protein: 5,
    carbs: 38,
    fat: 8,
    servingSize: '1 piece',
    servingUnit: 'piece',
    source: 'Filipino Database'
  },
  {
    id: 'fil-15',
    name: 'Puto',
    calories: 120,
    protein: 3,
    carbs: 24,
    fat: 1.5,
    servingSize: '2 pieces',
    servingUnit: 'pieces',
    source: 'Filipino Database'
  }
];

// Search Filipino foods locally
export const searchFilipinoFoods = (query) => {
  if (!query || query.trim().length < 2) {
    return [];
  }
  
  const searchTerm = query.toLowerCase();
  return filipinoFoods.filter(food => 
    food.name.toLowerCase().includes(searchTerm)
  );
};

// Combined search including Filipino foods
export const searchAllFoods = async (query) => {
  if (!query || query.trim().length < 2) {
    return filipinoFoods.slice(0, 10); // Show some Filipino foods by default
  }
  
  // Search Filipino foods locally
  const filipinoResults = searchFilipinoFoods(query);
  
  // Search online APIs
  const onlineResults = await searchFoods(query);
  
  // Combine: Filipino foods first, then online results
  return [...filipinoResults, ...onlineResults];
};