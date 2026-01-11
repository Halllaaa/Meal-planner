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

// Meal type icons
const mealIcons = {
  breakfast: '🌅',
  lunch: '☀️',
  dinner: '🌙',
  snack: '🍎',
};

const MealPlanScreen = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.title}>Your Weekly Meal Plan 📅</Text>
        <Text style={styles.subtitle}>7 days of delicious, balanced meals</Text>
      </View>
      
      {/* Loop through each day and display meals */}
      {Object.keys(mockMealPlan).map((day) => (
        <View key={day} style={styles.dayContainer}>
          {/* Day Header */}
          <View style={styles.dayHeader}>
            <Text style={styles.dayTitle}>{day}</Text>
          </View>
          
          {/* Meals */}
          <View style={styles.mealsContainer}>
            {/* Breakfast */}
            <View style={styles.mealCard}>
              <View style={styles.mealHeader}>
                <Text style={styles.mealIcon}>{mealIcons.breakfast}</Text>
                <Text style={styles.mealLabel}>Breakfast</Text>
              </View>
              <Text style={styles.mealText}>{mockMealPlan[day].breakfast}</Text>
            </View>
            
            {/* Lunch */}
            <View style={styles.mealCard}>
              <View style={styles.mealHeader}>
                <Text style={styles.mealIcon}>{mealIcons.lunch}</Text>
                <Text style={styles.mealLabel}>Lunch</Text>
              </View>
              <Text style={styles.mealText}>{mockMealPlan[day].lunch}</Text>
            </View>
            
            {/* Dinner */}
            <View style={styles.mealCard}>
              <View style={styles.mealHeader}>
                <Text style={styles.mealIcon}>{mealIcons.dinner}</Text>
                <Text style={styles.mealLabel}>Dinner</Text>
              </View>
              <Text style={styles.mealText}>{mockMealPlan[day].dinner}</Text>
            </View>
            
            {/* Snack */}
            <View style={styles.mealCard}>
              <View style={styles.mealHeader}>
                <Text style={styles.mealIcon}>{mealIcons.snack}</Text>
                <Text style={styles.mealLabel}>Snack</Text>
              </View>
              <Text style={styles.mealText}>{mockMealPlan[day].snack}</Text>
            </View>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

// Beautiful, modern styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  contentContainer: {
    paddingBottom: 30,
  },
  header: {
    backgroundColor: '#ffffff',
    padding: 25,
    paddingTop: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
  },
  dayContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  dayHeader: {
    borderBottomWidth: 2,
    borderBottomColor: '#4CAF50',
    paddingBottom: 12,
    marginBottom: 20,
  },
  dayTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  mealsContainer: {
    gap: 12,
  },
  mealCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  mealHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  mealIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  mealLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
  },
  mealText: {
    fontSize: 15,
    color: '#7f8c8d',
    marginLeft: 30,
    lineHeight: 22,
  },
});

export default MealPlanScreen;
