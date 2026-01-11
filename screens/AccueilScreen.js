import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

/**
 * AccueilScreen - Welcome/Home Screen
 * 
 * This is the first screen users see when they open the app.
 * It shows the app title, description, and a button to go to Login.
 */
const AccueilScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      {/* App Title */}
      <Text style={styles.title}>Meal Planner</Text>
      
      {/* App Description */}
      <Text style={styles.description}>
        Plan your meals and achieve your health goals with personalized meal plans.
      </Text>
      
      {/* Button to navigate to Login screen */}
      <View style={styles.buttonContainer}>
        <Button
          title="Get Started"
          onPress={() => navigation.navigate('Login')}
          color="#4CAF50"
        />
      </View>
    </View>
  );
};

// Styles for the Welcome screen
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 40,
    color: '#666',
    paddingHorizontal: 20,
  },
  buttonContainer: {
    width: '80%',
    marginTop: 20,
  },
});

export default AccueilScreen;
