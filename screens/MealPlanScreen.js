import React, { useEffect, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { UserContext } from "../context/UserContext";
import { getMealPlanForWeek } from "../services/DatabaseService";

/**
 * MealPlanScreen - Weekly Meal Plan Screen
 *
 * This screen displays a weekly meal plan (Monday-Sunday) from the database
 * - Each day shows breakfast, lunch, and dinner meals
 * - Shows meal details including calories and macros
 */

// Meal type icons
const mealIcons = {
  Breakfast: "🌅",
  Lunch: "☀️",
  Dinner: "🌙",
  Snack: "🍎",
};

const daysOfWeek = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const MealPlanScreen = () => {
  const { userInfo } = useContext(UserContext);
  const [mealPlan, setMealPlan] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  useEffect(() => {
    const loadMealPlan = async () => {
      setLoading(true);
      try {
        const goal = userInfo.goal || "weightLoss";
        const planData = await getMealPlanForWeek(goal);
        setMealPlan(planData);
      } catch (error) {
        console.error("Error loading meal plan:", error);
      }
      setLoading(false);
    };
    loadMealPlan();
  }, [userInfo.goal]);

  if (loading) {
    return (
      <View
        style={[
          styles.container,
          { justifyContent: "center", alignItems: "center" },
        ]}
      >
        <ActivityIndicator size="large" color="#4CAF50" />
        <Text style={styles.loadingText}>Loading your meal plan...</Text>
      </View>
    );
  }

  // Group meals by day
  const mealsByDay = {};
  daysOfWeek.forEach((day, index) => {
    mealsByDay[index + 1] = { day, meals: [] };
  });

  mealPlan.forEach((meal) => {
    if (mealsByDay[meal.day]) {
      mealsByDay[meal.day].meals.push(meal);
    }
  });

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Your Weekly Meal Plan 📅</Text>
        <Text style={styles.subtitle}>
          {userInfo.goal === "weightLoss" ? "Weight Loss" : "Weight Gain"} Plan
        </Text>
      </View>

      {/* Display each day */}
      {Object.keys(mealsByDay).map((dayNumber) => {
        const dayData = mealsByDay[dayNumber];
        return (
          <View key={dayNumber} style={styles.dayContainer}>
            {/* Day Header */}
            <View style={styles.dayHeader}>
              <Text style={styles.dayTitle}>{dayData.day}</Text>
            </View>

            {/* Meals for this day */}
            <View style={styles.mealsContainer}>
              {dayData.meals.length === 0 ? (
                <Text style={styles.noMealText}>No meals planned</Text>
              ) : (
                dayData.meals.map((meal, index) => (
                  <View key={index} style={styles.mealCard}>
                    <View style={styles.mealHeader}>
                      <Text style={styles.mealIcon}>
                        {mealIcons[meal.meal_type] || "🍽️"}
                      </Text>
                      <Text style={styles.mealLabel}>{meal.meal_type}</Text>
                      <Text style={styles.calories}>{meal.calories} cal</Text>
                    </View>

                    <Text style={styles.mealName}>{meal.name}</Text>

                    {/* Macros */}
                    <View style={styles.macrosRow}>
                      <View style={styles.macroItem}>
                        <Text style={styles.macroLabel}>Protein</Text>
                        <Text style={styles.macroValue}>{meal.protein}g</Text>
                      </View>
                      <View style={styles.macroItem}>
                        <Text style={styles.macroLabel}>Carbs</Text>
                        <Text style={styles.macroValue}>{meal.carbs}g</Text>
                      </View>
                      <View style={styles.macroItem}>
                        <Text style={styles.macroLabel}>Fat</Text>
                        <Text style={styles.macroValue}>{meal.fat}g</Text>
                      </View>
                    </View>
                  </View>
                ))
              )}
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
};

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  contentContainer: {
    paddingBottom: 30,
  },
  header: {
    backgroundColor: "#ffffff",
    padding: 25,
    paddingTop: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#7f8c8d",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#7f8c8d",
  },
  dayContainer: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  dayHeader: {
    borderBottomWidth: 2,
    borderBottomColor: "#4CAF50",
    paddingBottom: 12,
    marginBottom: 15,
  },
  dayTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#4CAF50",
  },
  mealsContainer: {
    gap: 12,
  },
  noMealText: {
    fontSize: 14,
    color: "#7f8c8d",
    fontStyle: "italic",
  },
  mealCard: {
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    padding: 15,
    borderLeftWidth: 4,
    borderLeftColor: "#4CAF50",
  },
  mealHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  mealIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  mealLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2c3e50",
    flex: 1,
  },
  calories: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#4CAF50",
    backgroundColor: "#e8f5e9",
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
  },
  mealName: {
    fontSize: 15,
    fontWeight: "500",
    color: "#555",
    marginBottom: 8,
    marginLeft: 30,
  },
  macrosRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginLeft: 30,
    marginTop: 8,
  },
  macroItem: {
    alignItems: "center",
  },
  macroLabel: {
    fontSize: 11,
    color: "#7f8c8d",
    marginBottom: 3,
  },
  macroValue: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#2c3e50",
  },
});

export default MealPlanScreen;
