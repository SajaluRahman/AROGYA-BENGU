/* ============================================================
   meals-data.js – Built-in meal dataset + plan generator for Arogya
   40+ Indian and common healthy meals
   ============================================================ */

const MealsData = (() => {

  /* ---------- Meal Database ---------- */
  const meals = [
    // --- BREAKFAST ---
    { id: 1,  name: 'Masala Oats', type: 'breakfast', category: 'veg', cal: 220, protein: 8, carbs: 35, fat: 6, desc: 'Rolled oats cooked with onions, tomatoes, and mixed vegetables with mild spices', allergens: [], tags: ['quick','fiber'] },
    { id: 2,  name: 'Idli with Sambar', type: 'breakfast', category: 'veg', cal: 250, protein: 9, carbs: 45, fat: 3, desc: 'Steamed rice cakes served with lentil vegetable stew', allergens: [], tags: ['south-indian','light'] },
    { id: 3,  name: 'Egg Bhurji with Toast', type: 'breakfast', category: 'eggetarian', cal: 320, protein: 18, carbs: 28, fat: 15, desc: 'Spiced scrambled eggs served with whole wheat toast', allergens: ['eggs'], tags: ['protein','quick'] },
    { id: 4,  name: 'Poha', type: 'breakfast', category: 'veg', cal: 200, protein: 5, carbs: 38, fat: 4, desc: 'Flattened rice with peanuts, onions, curry leaves and lemon', allergens: ['peanuts'], tags: ['light','quick'] },
    { id: 5,  name: 'Moong Dal Cheela', type: 'breakfast', category: 'veg', cal: 180, protein: 12, carbs: 25, fat: 4, desc: 'Savory lentil crepes with onions and green chutney', allergens: [], tags: ['protein','light'] },
    { id: 6,  name: 'Overnight Oats with Fruits', type: 'breakfast', category: 'veg', cal: 280, protein: 10, carbs: 42, fat: 8, desc: 'Oats soaked overnight in milk/curd with fresh fruits and nuts', allergens: ['dairy','nuts'], tags: ['meal-prep','fiber'] },
    { id: 7,  name: 'Dosa with Coconut Chutney', type: 'breakfast', category: 'veg', cal: 230, protein: 6, carbs: 40, fat: 5, desc: 'Crispy fermented rice and lentil crepe with coconut chutney', allergens: [], tags: ['south-indian'] },
    { id: 8,  name: 'Omelette with Multigrain Bread', type: 'breakfast', category: 'eggetarian', cal: 310, protein: 20, carbs: 25, fat: 14, desc: 'Vegetable omelette with two slices of multigrain bread', allergens: ['eggs','gluten'], tags: ['protein'] },
    { id: 9,  name: 'Upma', type: 'breakfast', category: 'veg', cal: 210, protein: 6, carbs: 36, fat: 5, desc: 'Semolina cooked with vegetables, mustard seeds and curry leaves', allergens: ['gluten'], tags: ['south-indian','quick'] },
    { id: 10, name: 'Ragi Porridge', type: 'breakfast', category: 'veg', cal: 190, protein: 7, carbs: 35, fat: 3, desc: 'Finger millet porridge with milk and jaggery', allergens: ['dairy'], tags: ['calcium','fiber'] },
    { id: 11, name: 'Sprouts Salad', type: 'breakfast', category: 'veg', cal: 160, protein: 11, carbs: 22, fat: 3, desc: 'Mixed sprouts with onion, tomato, lemon juice and chaat masala', allergens: [], tags: ['protein','light'] },

    // --- LUNCH ---
    { id: 12, name: 'Dal Chawal (Rice & Lentils)', type: 'lunch', category: 'veg', cal: 420, protein: 15, carbs: 68, fat: 8, desc: 'Comforting yellow dal with steamed rice and a side of vegetables', allergens: [], tags: ['staple','comfort'] },
    { id: 13, name: 'Chicken Curry with Rice', type: 'lunch', category: 'non-veg', cal: 520, protein: 32, carbs: 55, fat: 18, desc: 'Home-style chicken curry with basmati rice', allergens: [], tags: ['protein','comfort'] },
    { id: 14, name: 'Rajma Chawal', type: 'lunch', category: 'veg', cal: 440, protein: 18, carbs: 70, fat: 7, desc: 'Kidney bean curry with steamed rice – a North Indian classic', allergens: [], tags: ['protein','north-indian'] },
    { id: 15, name: 'Fish Curry with Brown Rice', type: 'lunch', category: 'non-veg', cal: 460, protein: 30, carbs: 50, fat: 14, desc: 'Flavorful fish curry served with brown rice', allergens: ['fish'], tags: ['omega-3','protein'] },
    { id: 16, name: 'Chapati with Paneer Bhurji', type: 'lunch', category: 'veg', cal: 450, protein: 22, carbs: 48, fat: 18, desc: 'Whole wheat chapati with scrambled paneer and vegetables', allergens: ['dairy','gluten'], tags: ['protein'] },
    { id: 17, name: 'Chole with Bhature', type: 'lunch', category: 'veg', cal: 550, protein: 16, carbs: 72, fat: 22, desc: 'Spiced chickpea curry with puffed bread – occasional treat', allergens: ['gluten'], tags: ['north-indian','occasional'] },
    { id: 18, name: 'Grilled Chicken Salad', type: 'lunch', category: 'non-veg', cal: 350, protein: 35, carbs: 20, fat: 15, desc: 'Grilled chicken breast with mixed greens, cucumber, tomato and olive oil dressing', allergens: [], tags: ['protein','low-carb'] },
    { id: 19, name: 'Vegetable Biryani', type: 'lunch', category: 'veg', cal: 400, protein: 10, carbs: 62, fat: 12, desc: 'Fragrant basmati rice cooked with mixed vegetables and spices', allergens: ['dairy'], tags: ['rice','flavorful'] },
    { id: 20, name: 'Egg Curry with Chapati', type: 'lunch', category: 'eggetarian', cal: 420, protein: 22, carbs: 45, fat: 16, desc: 'Boiled eggs in onion-tomato gravy with whole wheat chapati', allergens: ['eggs','gluten'], tags: ['protein'] },
    { id: 21, name: 'Sambar Rice with Papad', type: 'lunch', category: 'veg', cal: 380, protein: 14, carbs: 60, fat: 8, desc: 'Mixed lentil and vegetable sambar with rice', allergens: [], tags: ['south-indian','fiber'] },
    { id: 22, name: 'Chicken Tikka Wrap', type: 'lunch', category: 'non-veg', cal: 410, protein: 28, carbs: 40, fat: 14, desc: 'Grilled chicken tikka pieces in a whole wheat wrap with veggies', allergens: ['gluten','dairy'], tags: ['protein','portable'] },

    // --- SNACK ---
    { id: 23, name: 'Fruit & Yoghurt Bowl', type: 'snack', category: 'veg', cal: 150, protein: 6, carbs: 25, fat: 3, desc: 'Unsweetened yoghurt with seasonal fresh fruits', allergens: ['dairy'], tags: ['calcium','quick'] },
    { id: 24, name: 'Roasted Makhana', type: 'snack', category: 'veg', cal: 110, protein: 4, carbs: 18, fat: 2, desc: 'Fox nuts dry roasted with a pinch of salt and turmeric', allergens: [], tags: ['light','crunchy'] },
    { id: 25, name: 'Handful of Almonds & Walnuts', type: 'snack', category: 'veg', cal: 170, protein: 5, carbs: 6, fat: 15, desc: 'A small handful of mixed nuts for healthy fats', allergens: ['nuts'], tags: ['omega-3','quick'] },
    { id: 26, name: 'Boiled Egg Whites', type: 'snack', category: 'eggetarian', cal: 80, protein: 12, carbs: 1, fat: 0, desc: 'Two boiled egg whites – a pure protein snack', allergens: ['eggs'], tags: ['protein','low-cal'] },
    { id: 27, name: 'Peanut Butter Toast', type: 'snack', category: 'veg', cal: 200, protein: 8, carbs: 22, fat: 10, desc: 'Whole wheat toast with a tablespoon of natural peanut butter', allergens: ['peanuts','gluten'], tags: ['protein','energy'] },
    { id: 28, name: 'Coconut Water', type: 'snack', category: 'veg', cal: 50, protein: 1, carbs: 10, fat: 0, desc: 'Fresh coconut water – natural electrolyte drink', allergens: [], tags: ['hydrating','natural'] },
    { id: 29, name: 'Dhokla', type: 'snack', category: 'veg', cal: 160, protein: 6, carbs: 25, fat: 4, desc: 'Steamed fermented gram flour cake – light and tangy', allergens: [], tags: ['gujarati','light'] },
    { id: 30, name: 'Banana with Seeds', type: 'snack', category: 'veg', cal: 140, protein: 4, carbs: 28, fat: 3, desc: 'A banana topped with pumpkin and sunflower seeds', allergens: [], tags: ['energy','potassium'] },
    { id: 31, name: 'Sprouts Chaat', type: 'snack', category: 'veg', cal: 130, protein: 8, carbs: 18, fat: 2, desc: 'Mixed sprouted beans with onion, tomato, lime and chaat masala', allergens: [], tags: ['protein','fiber'] },

    // --- DINNER ---
    { id: 32, name: 'Chapati with Mixed Veg Sabzi', type: 'dinner', category: 'veg', cal: 360, protein: 12, carbs: 50, fat: 12, desc: 'Whole wheat chapati with seasonal mixed vegetable curry', allergens: ['gluten'], tags: ['balanced','homestyle'] },
    { id: 33, name: 'Grilled Fish with Steamed Vegetables', type: 'dinner', category: 'non-veg', cal: 320, protein: 32, carbs: 18, fat: 12, desc: 'Herb-grilled fish fillet with steamed broccoli, beans and carrots', allergens: ['fish'], tags: ['protein','low-carb'] },
    { id: 34, name: 'Palak Paneer with Roti', type: 'dinner', category: 'veg', cal: 420, protein: 20, carbs: 45, fat: 18, desc: 'Spinach and cottage cheese curry with whole wheat roti', allergens: ['dairy','gluten'], tags: ['iron','protein'] },
    { id: 35, name: 'Chicken Stir-Fry with Quinoa', type: 'dinner', category: 'non-veg', cal: 400, protein: 30, carbs: 40, fat: 12, desc: 'Stir-fried chicken with bell peppers and onions served with quinoa', allergens: [], tags: ['protein','low-fat'] },
    { id: 36, name: 'Khichdi with Curd', type: 'dinner', category: 'veg', cal: 320, protein: 12, carbs: 50, fat: 6, desc: 'Comforting rice and lentil porridge with a side of curd', allergens: ['dairy'], tags: ['comfort','easy-digest'] },
    { id: 37, name: 'Vegetable Soup with Multigrain Bread', type: 'dinner', category: 'veg', cal: 220, protein: 8, carbs: 35, fat: 5, desc: 'Hearty mixed vegetable soup with a slice of multigrain bread', allergens: ['gluten'], tags: ['light','low-cal'] },
    { id: 38, name: 'Tandoori Chicken with Salad', type: 'dinner', category: 'non-veg', cal: 350, protein: 35, carbs: 12, fat: 16, desc: 'Yoghurt-marinated tandoori chicken with fresh garden salad', allergens: ['dairy'], tags: ['protein','low-carb'] },
    { id: 39, name: 'Egg Fried Rice', type: 'dinner', category: 'eggetarian', cal: 380, protein: 16, carbs: 52, fat: 12, desc: 'Brown rice stir-fried with eggs and mixed vegetables', allergens: ['eggs'], tags: ['quick','balanced'] },
    { id: 40, name: 'Moong Dal Soup', type: 'dinner', category: 'veg', cal: 180, protein: 12, carbs: 28, fat: 2, desc: 'Light and nourishing yellow moong lentil soup with cumin', allergens: [], tags: ['light','protein'] },
    { id: 41, name: 'Mushroom Masala with Rice', type: 'dinner', category: 'veg', cal: 370, protein: 10, carbs: 55, fat: 12, desc: 'Creamy mushroom curry with steamed rice', allergens: [], tags: ['flavorful'] },
    { id: 42, name: 'Prawn Curry with Appam', type: 'dinner', category: 'non-veg', cal: 420, protein: 28, carbs: 45, fat: 14, desc: 'Kerala-style prawn curry with lacy rice pancakes', allergens: ['shellfish'], tags: ['south-indian','protein'] },
    { id: 43, name: 'Tofu Stir-Fry with Noodles', type: 'dinner', category: 'veg', cal: 340, protein: 18, carbs: 42, fat: 10, desc: 'Stir-fried tofu with vegetables and whole wheat noodles', allergens: ['soy','gluten'], tags: ['protein'] },
    { id: 44, name: 'Methi Chicken with Roti', type: 'dinner', category: 'non-veg', cal: 420, protein: 30, carbs: 40, fat: 15, desc: 'Fenugreek leaf chicken curry with whole wheat roti', allergens: ['gluten'], tags: ['iron','protein'] }
  ];

  /* ---------- Filter meals ---------- */
  const filterMeals = (type, options = {}) => {
    let filtered = meals.filter(m => m.type === type);

    // Food preference
    if (options.foodPreference) {
      if (options.foodPreference === 'veg') {
        filtered = filtered.filter(m => m.category === 'veg');
      } else if (options.foodPreference === 'eggetarian') {
        filtered = filtered.filter(m => m.category === 'veg' || m.category === 'eggetarian');
      }
      // non-veg can eat all
    }

    // Allergies
    if (options.allergies && options.allergies.length > 0) {
      const allergyLower = options.allergies.map(a => a.toLowerCase());
      filtered = filtered.filter(m => {
        return !m.allergens.some(a => allergyLower.includes(a.toLowerCase()));
      });
    }

    // Goal-based sorting: weight loss prefers lower cal, muscle gain prefers higher protein
    if (options.goal === 'weight_loss') {
      filtered.sort((a, b) => a.cal - b.cal);
    } else if (options.goal === 'muscle_gain') {
      filtered.sort((a, b) => b.protein - a.protein);
    }

    return filtered;
  };

  /* ---------- Generate daily meal plan ---------- */
  const generateDailyPlan = (options = {}) => {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

    const breakfast = filterMeals('breakfast', options);
    const lunch = filterMeals('lunch', options);
    const snack = filterMeals('snack', options);
    const dinner = filterMeals('dinner', options);

    return {
      breakfast: pick(breakfast) || breakfast[0],
      lunch:     pick(lunch)     || lunch[0],
      snack:     pick(snack)     || snack[0],
      dinner:    pick(dinner)    || dinner[0]
    };
  };

  /* ---------- Generate weekly meal plan ---------- */
  const generateWeeklyPlan = (options = {}) => {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const plan = {};

    // Try not to repeat meals
    const usedIds = { breakfast: new Set(), lunch: new Set(), snack: new Set(), dinner: new Set() };

    const pickUnique = (arr, type) => {
      const unused = arr.filter(m => !usedIds[type].has(m.id));
      const pool = unused.length > 0 ? unused : arr;
      const choice = pool[Math.floor(Math.random() * pool.length)];
      if (choice) usedIds[type].add(choice.id);
      return choice;
    };

    days.forEach(day => {
      const breakfast = filterMeals('breakfast', options);
      const lunch = filterMeals('lunch', options);
      const snack = filterMeals('snack', options);
      const dinner = filterMeals('dinner', options);

      plan[day] = {
        breakfast: pickUnique(breakfast, 'breakfast'),
        lunch:     pickUnique(lunch, 'lunch'),
        snack:     pickUnique(snack, 'snack'),
        dinner:    pickUnique(dinner, 'dinner')
      };
    });

    return plan;
  };

  /* ---------- Get total macros for a day plan ---------- */
  const getDayMacros = (dayPlan) => {
    const vals = Object.values(dayPlan).filter(Boolean);
    return {
      cal:     vals.reduce((s, m) => s + (m.cal || 0), 0),
      protein: vals.reduce((s, m) => s + (m.protein || 0), 0),
      carbs:   vals.reduce((s, m) => s + (m.carbs || 0), 0),
      fat:     vals.reduce((s, m) => s + (m.fat || 0), 0)
    };
  };

  /* ---------- Public API ---------- */
  return {
    meals,
    filterMeals,
    generateDailyPlan,
    generateWeeklyPlan,
    getDayMacros
  };
})();

