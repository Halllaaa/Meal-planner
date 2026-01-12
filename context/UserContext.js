// context/UserContext.js
import React, { createContext, useState } from "react";
import { getRecipes } from "../services/DatabaseService";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [userInfo, setUserInfo] = useState({
    age: "",
    gender: "",
    weight: "",
    height: "",
    goalWeight: "",
    duration: "",
    calories: "",
    goal: "", // Default goal
  });
  const [mealPlan, setMealPlan] = useState([]);
  const [recipes, setRecipes] = useState([]);

  const fetchRecipes = async (goal) => {
    try {
      const data = await getRecipes(goal);
      // Parse ingredients if they're stored as JSON
      const parsedData = data.map((recipe) => ({
        ...recipe,
        ingredients:
          typeof recipe.ingredients === "string"
            ? JSON.parse(recipe.ingredients)
            : recipe.ingredients,
      }));
      setRecipes(parsedData);
      return parsedData;
    } catch (error) {
      console.error("Error fetching recipes:", error);
      return [];
    }
  };

  return (
    <UserContext.Provider
      value={{
        userInfo,
        setUserInfo,
        mealPlan,
        setMealPlan,
        recipes,
        setRecipes,
        fetchRecipes,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
