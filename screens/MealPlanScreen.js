import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

/**
 * MealPlanScreen - Weekly Meal Plan Screen
 * 
 * This screen displays a weekly meal plan with:
 * - Days of the week (Monday to Sunday)
 * - For each day: Breakfast, Lunch, Dinner, Snack
 * 
 * Uses simple mocked meal names (no real API yet)
 */

// Mock data for the meal plan
// In a real app, this would come from an API or database
const mockMealPlan = {
  Monday: {
    breakfast: 'Oatmeal with fruits',
    lunch: 'Grilled chicken salad',
    dinner: 'Salmon with vegetables',
    snack: 'Apple with almonds',
  },
  Tuesday: {
    breakfast: 'Greek yogurt with berries',
    lunch: 'Quinoa bowl with vegetables',
    dinner: 'Turkey stir-fry',
    snack: 'Protein shake',
  },
  Wednesday: {
    breakfast: 'Scrambled eggs with toast',
    lunch: 'Lentil soup',
    dinner: 'Grilled fish with rice',
    snack: 'Banana',
  },
  Thursday: {
    breakfast: 'Smoothie bowl',
    lunch: 'Chicken wrap',
    dinner: 'Vegetable pasta',
    snack: 'Mixed nuts',
  },
  Friday: {
    breakfast: 'Avocado toast',
    lunch: 'Tuna salad',
    dinner: 'Beef with potatoes',
    snack: 'Orange',
  },
  Saturday: {
    breakfast: 'Pancakes with honey',
    lunch: 'Chicken sandwich',
    dinner: 'Pizza (healthy version)',
    snack: 'Dark chocolate',
  },
  Sunday: {
    breakfast: 'French toast',
    lunch: 'Salmon salad',
    dinner: 'Roasted vegetables',
    snack: 'Yogurt',
  },
};

const MealPlanScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Weekly Meal Plan</Text>
        
        {/* Loop through each day and display meals */}
        {Object.keys(mockMealPlan).map((day) => (
          <View key={day} style={styles.dayContainer}>
            {/* Day Header */}
            <Text style={styles.dayTitle}>{day}</Text>
            
            {/* Breakfast */}
            <View style={styles.mealItem}>
              <Text style={styles.mealLabel}>Breakfast:</Text>
              <Text style={styles.mealText}>{mockMealPlan[day].breakfast}</Text>
            </View>
            
            {/* Lunch */}
            <View style={styles.mealItem}>
              <Text style={styles.mealLabel}>Lunch:</Text>
              <Text style={styles.mealText}>{mockMealPlan[day].lunch}</Text>
            </View>
            
            {/* Dinner */}
            <View style={styles.mealItem}>
              <Text style={styles.mealLabel}>Dinner:</Text>
              <Text style={styles.mealText}>{mockMealPlan[day].dinner}</Text>
            </View>
            
            {/* Snack */}
            <View style={styles.mealItem}>
              <Text style={styles.mealLabel}>Snack:</Text>
              <Text style={styles.mealText}>{mockMealPlan[day].snack}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

// Styles for the Meal Plan screen
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
  },
  dayContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 8,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  dayTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#4CAF50',
    borderBottomWidth: 2,
    borderBottomColor: '#4CAF50',
    paddingBottom: 8,
  },
  mealItem: {
    marginBottom: 15,
  },
  mealLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  mealText: {
    fontSize: 15,
    color: '#666',
    marginLeft: 10,
  },
});

export default MealPlanScreen;
