import React from 'react';
import { View, Text, StyleSheet, Button, ScrollView } from 'react-native';

/**
 * DashboardScreen - Main Dashboard Screen
 * 
 * This screen shows:
 * - Welcome message
 * - Summary of meal plan (mocked data)
 * - Buttons to navigate to Meal Plan and Profile
 */
const DashboardScreen = ({ navigation }) => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* Welcome Message */}
        <Text style={styles.welcomeText}>Welcome, User!</Text>
        
        {/* Meal Plan Summary Section */}
        <View style={styles.summaryContainer}>
          <Text style={styles.summaryTitle}>Your Meal Plan Summary</Text>
          <Text style={styles.summaryText}>
            This week you have a balanced meal plan with 7 days of breakfast, 
            lunch, dinner, and snacks. All meals are designed to help you reach 
            your health goals.
          </Text>
        </View>
        
        {/* Navigation Buttons */}
        <View style={styles.buttonContainer}>
          <View style={styles.buttonWrapper}>
            <Button
              title="View Meal Plan"
              onPress={() => navigation.navigate('MealPlan')}
              color="#4CAF50"
            />
          </View>
          
          <View style={styles.buttonWrapper}>
            <Button
              title="Go to Profile"
              onPress={() => navigation.navigate('Profile')}
              color="#2196F3"
            />
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

// Styles for the Dashboard screen
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
  },
  summaryContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 8,
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  summaryText: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  buttonContainer: {
    marginTop: 20,
  },
  buttonWrapper: {
    marginBottom: 15,
  },
});

export default DashboardScreen;
