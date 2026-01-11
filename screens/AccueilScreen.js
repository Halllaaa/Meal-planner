import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

/**
 * AccueilScreen - Welcome/Home Screen
 * 
 * This is the first screen users see when they open the app.
 * It shows the app title, description, and a button to go to Login.
 */
const AccueilScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      {/* Main Content */}
      <View style={styles.content}>
        {/* App Icon/Emoji */}
        <Text style={styles.icon}>🍽️</Text>
        
        {/* App Title */}
        <Text style={styles.title}>Meal Planner</Text>
        
        {/* App Description */}
        <Text style={styles.description}>
          Plan your meals and achieve your health goals with personalized meal plans tailored just for you.
        </Text>
      </View>

      {/* Button Section */}
      <View style={styles.buttonSection}>
        <TouchableOpacity 
          style={styles.getStartedButton}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.getStartedButtonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// Beautiful, modern styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    justifyContent: 'space-between',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  icon: {
    fontSize: 80,
    marginBottom: 30,
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 20,
    textAlign: 'center',
  },
  description: {
    fontSize: 18,
    textAlign: 'center',
    color: '#7f8c8d',
    lineHeight: 28,
    paddingHorizontal: 20,
  },
  buttonSection: {
    padding: 30,
    paddingBottom: 50,
  },
  getStartedButton: {
    backgroundColor: '#4CAF50',
    height: 60,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  getStartedButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default AccueilScreen;
