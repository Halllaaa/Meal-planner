// services/DatabaseService.js
// SQLite database service for meal planning app
// Handles database initialization, recipe management, and meal plan retrieval

import * as SQLite from "expo-sqlite";

let db;

/**
 * Open or create the database connection
 */
export const openDB = async () => {
  db = await SQLite.openDatabaseAsync("MealPlanner.db");
  return db;
};

/**
 * Initialize database tables (recipes and meal_plans)
 * Creates tables if they don't exist
 */
export async function initDatabase() {
  if (!db) {
    await openDB();
  }

  try {
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS recipes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        type TEXT,
        calories INTEGER,
        protein INTEGER,
        carbs INTEGER,
        fat INTEGER,
        ingredients TEXT,
        instructions TEXT,
        goal TEXT
      );
      
      CREATE TABLE IF NOT EXISTS meal_plans (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        day INTEGER,
        meal_type TEXT,
        recipe_id INTEGER,
        goal TEXT
      );
    `);
  } catch (error) {
    console.error("Error initializing database:", error);
  }
}

/**
 * Fetch recipes for a specific goal
 * @param {string} goal - 'weightLoss' or 'weightGain'
 * @returns {array} Array of recipe objects
 */
export async function getRecipes(goal) {
  if (!db) {
    await openDB();
  }

  try {
    const rows = await db.getAllAsync(`SELECT * FROM recipes WHERE goal = ?;`, [
      goal,
    ]);
    return rows || [];
  } catch (error) {
    console.error("Error fetching recipes:", error);
    return [];
  }
}

/**
 * Fetch complete weekly meal plan with recipe details
 * Joins meal_plans with recipes to get full meal information
 * @param {string} goal - 'weightLoss' or 'weightGain'
 * @returns {array} Array of meal objects with recipe details
 */
export async function getMealPlanForWeek(goal) {
  if (!db) {
    await openDB();
  }

  try {
    const rows = await db.getAllAsync(
      `
      SELECT 
        mp.day,
        mp.meal_type,
        r.id,
        r.name,
        r.type,
        r.calories,
        r.protein,
        r.carbs,
        r.fat,
        r.ingredients,
        r.instructions
      FROM meal_plans mp
      JOIN recipes r ON mp.recipe_id = r.id
      WHERE mp.goal = ?
      ORDER BY mp.day, CASE mp.meal_type WHEN 'Breakfast' THEN 1 WHEN 'Lunch' THEN 2 WHEN 'Dinner' THEN 3 WHEN 'Snack' THEN 4 END;
    `,
      [goal]
    );

    return rows || [];
  } catch (error) {
    console.error("Error fetching meal plan for week:", error);
    return [];
  }
}

/**
 * Seed database with initial recipes and meal plans
 * Only runs once - subsequent calls check if recipes exist and skip
 */
export async function seedDatabase() {
  if (!db) {
    await openDB();
  }

  try {
    // Check if recipes already exist to avoid duplicates
    const existingRecipes = await db.getAllAsync(
      `SELECT COUNT(*) as count FROM recipes;`
    );
    if (existingRecipes[0].count > 0) {
      return;
    }

    // Insert all recipes
    await db.runAsync(
      `INSERT INTO recipes (name, type, calories, protein, carbs, fat, ingredients, instructions, goal) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);`,
      [
        "Oatmeal with Berries",
        "Breakfast",
        250,
        8,
        45,
        4,
        JSON.stringify(["Oats", "Berries", "Almond milk"]),
        "Mix oats with almond milk, top with berries.",
        "weightLoss",
      ]
    );

    await db.runAsync(
      `INSERT INTO recipes (name, type, calories, protein, carbs, fat, ingredients, instructions, goal) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);`,
      [
        "Scrambled Eggs with Toast",
        "Breakfast",
        280,
        12,
        35,
        8,
        JSON.stringify(["Eggs", "Whole grain bread", "Butter"]),
        "Scramble 2 eggs, serve with toast.",
        "weightLoss",
      ]
    );

    await db.runAsync(
      `INSERT INTO recipes (name, type, calories, protein, carbs, fat, ingredients, instructions, goal) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);`,
      [
        "Grilled Chicken Salad",
        "Lunch",
        350,
        30,
        20,
        10,
        JSON.stringify(["Chicken breast", "Lettuce", "Tomato", "Cucumber"]),
        "Grill chicken, mix with veggies.",
        "weightLoss",
      ]
    );

    await db.runAsync(
      `INSERT INTO recipes (name, type, calories, protein, carbs, fat, ingredients, instructions, goal) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);`,
      [
        "Lentil Soup",
        "Lunch",
        320,
        15,
        45,
        5,
        JSON.stringify(["Lentils", "Carrot", "Onion", "Broth"]),
        "Cook lentils with vegetables.",
        "weightLoss",
      ]
    );

    await db.runAsync(
      `INSERT INTO recipes (name, type, calories, protein, carbs, fat, ingredients, instructions, goal) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);`,
      [
        "Baked Salmon with Vegetables",
        "Dinner",
        400,
        35,
        25,
        15,
        JSON.stringify(["Salmon", "Broccoli", "Carrot", "Olive oil"]),
        "Bake salmon at 200°C for 20 mins, serve with steamed veggies.",
        "weightLoss",
      ]
    );

    await db.runAsync(
      `INSERT INTO recipes (name, type, calories, protein, carbs, fat, ingredients, instructions, goal) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);`,
      [
        "Turkey Stir-fry",
        "Dinner",
        380,
        32,
        30,
        12,
        JSON.stringify([
          "Turkey breast",
          "Bell peppers",
          "Broccoli",
          "Soy sauce",
        ]),
        "Stir-fry turkey with vegetables.",
        "weightLoss",
      ]
    );

    // Weight gain recipes
    await db.runAsync(
      `INSERT INTO recipes (name, type, calories, protein, carbs, fat, ingredients, instructions, goal) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);`,
      [
        "Peanut Butter Banana Toast",
        "Breakfast",
        400,
        12,
        55,
        15,
        JSON.stringify(["Whole grain bread", "Peanut butter", "Banana"]),
        "Spread peanut butter on toast, add banana slices.",
        "weightGain",
      ]
    );

    await db.runAsync(
      `INSERT INTO recipes (name, type, calories, protein, carbs, fat, ingredients, instructions, goal) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);`,
      [
        "Pancakes with Honey",
        "Breakfast",
        450,
        10,
        65,
        18,
        JSON.stringify(["Flour", "Eggs", "Milk", "Honey", "Butter"]),
        "Make pancakes, drizzle with honey.",
        "weightGain",
      ]
    );

    await db.runAsync(
      `INSERT INTO recipes (name, type, calories, protein, carbs, fat, ingredients, instructions, goal) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);`,
      [
        "Steak and Rice Bowl",
        "Lunch",
        600,
        40,
        60,
        20,
        JSON.stringify(["Steak", "Rice", "Broccoli"]),
        "Cook steak, serve with rice and broccoli.",
        "weightGain",
      ]
    );

    await db.runAsync(
      `INSERT INTO recipes (name, type, calories, protein, carbs, fat, ingredients, instructions, goal) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);`,
      [
        "Chicken Wrap",
        "Lunch",
        550,
        35,
        55,
        18,
        JSON.stringify(["Tortilla", "Chicken", "Cheese", "Mayo", "Veggies"]),
        "Wrap chicken with cheese and veggies.",
        "weightGain",
      ]
    );

    await db.runAsync(
      `INSERT INTO recipes (name, type, calories, protein, carbs, fat, ingredients, instructions, goal) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);`,
      [
        "Beef with Potatoes",
        "Dinner",
        620,
        42,
        65,
        22,
        JSON.stringify(["Beef", "Potatoes", "Carrot", "Olive oil"]),
        "Roast beef and potatoes together.",
        "weightGain",
      ]
    );

    await db.runAsync(
      `INSERT INTO recipes (name, type, calories, protein, carbs, fat, ingredients, instructions, goal) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);`,
      [
        "Pasta with Meat Sauce",
        "Dinner",
        580,
        38,
        70,
        16,
        JSON.stringify(["Pasta", "Ground beef", "Tomato sauce", "Parmesan"]),
        "Cook pasta, brown beef, mix with sauce.",
        "weightGain",
      ]
    );

    // Fetch all recipes with their auto-generated IDs
    const allRecipes = await db.getAllAsync(
      `SELECT id, name, goal FROM recipes ORDER BY rowid;`
    );

    // Create a map of recipe IDs by name and goal for easy reference
    const recipeMap = {};
    allRecipes.forEach((recipe) => {
      const key = `${recipe.goal}_${recipe.name}`;
      recipeMap[key] = recipe.id;
    });

    // Create 7-day meal plans for weight loss
    const daysOfWeek = [1, 2, 3, 4, 5, 6, 7];
    const wlBreakfasts = [
      recipeMap["weightLoss_Oatmeal with Berries"],
      recipeMap["weightLoss_Scrambled Eggs with Toast"],
    ];
    const wlLunches = [
      recipeMap["weightLoss_Grilled Chicken Salad"],
      recipeMap["weightLoss_Lentil Soup"],
    ];
    const wlDinners = [
      recipeMap["weightLoss_Baked Salmon with Vegetables"],
      recipeMap["weightLoss_Turkey Stir-fry"],
    ];

    for (let day of daysOfWeek) {
      const breakfastIdx = day % 2;
      const lunchIdx = day % 2;
      const dinnerIdx = day % 2;

      await db.runAsync(
        `INSERT INTO meal_plans (day, meal_type, recipe_id, goal) VALUES (?, ?, ?, ?);`,
        [day, "Breakfast", wlBreakfasts[breakfastIdx], "weightLoss"]
      );
      await db.runAsync(
        `INSERT INTO meal_plans (day, meal_type, recipe_id, goal) VALUES (?, ?, ?, ?);`,
        [day, "Lunch", wlLunches[lunchIdx], "weightLoss"]
      );
      await db.runAsync(
        `INSERT INTO meal_plans (day, meal_type, recipe_id, goal) VALUES (?, ?, ?, ?);`,
        [day, "Dinner", wlDinners[dinnerIdx], "weightLoss"]
      );
    }

    // Create 7-day meal plans for weight gain
    const wgBreakfasts = [
      recipeMap["weightGain_Peanut Butter Banana Toast"],
      recipeMap["weightGain_Pancakes with Honey"],
    ];
    const wgLunches = [
      recipeMap["weightGain_Steak and Rice Bowl"],
      recipeMap["weightGain_Chicken Wrap"],
    ];
    const wgDinners = [
      recipeMap["weightGain_Beef with Potatoes"],
      recipeMap["weightGain_Pasta with Meat Sauce"],
    ];

    for (let day of daysOfWeek) {
      const breakfastIdx = day % 2;
      const lunchIdx = day % 2;
      const dinnerIdx = day % 2;

      await db.runAsync(
        `INSERT INTO meal_plans (day, meal_type, recipe_id, goal) VALUES (?, ?, ?, ?);`,
        [day, "Breakfast", wgBreakfasts[breakfastIdx], "weightGain"]
      );
      await db.runAsync(
        `INSERT INTO meal_plans (day, meal_type, recipe_id, goal) VALUES (?, ?, ?, ?);`,
        [day, "Lunch", wgLunches[lunchIdx], "weightGain"]
      );
      await db.runAsync(
        `INSERT INTO meal_plans (day, meal_type, recipe_id, goal) VALUES (?, ?, ?, ?);`,
        [day, "Dinner", wgDinners[dinnerIdx], "weightGain"]
      );
    }
  } catch (error) {
    console.error("Error seeding database:", error);
  }
}

/**
 * Clear all data and reseed the database with fresh data
 * Used on app startup to ensure clean state
 */
export async function clearAndReseedDatabase() {
  if (!db) {
    await openDB();
  }

  try {
    // Delete existing data
    await db.runAsync(`DELETE FROM meal_plans;`);
    await db.runAsync(`DELETE FROM recipes;`);

    // Reseed with fresh data
    await seedDatabase();
  } catch (error) {
    console.error("Error clearing and reseeding database:", error);
  }
}
