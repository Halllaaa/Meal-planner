import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Button, ScrollView, Alert } from 'react-native';

/**
 * ProfileScreen - User Profile Screen
 * 
 * This screen contains a form with user information inputs:
 * - Age
 * - Gender
 * - Weight
 * - Height
 * - Goal weight
 * - Duration
 * 
 * The Save button is UI only - it just shows an alert for now.
 */
const ProfileScreen = () => {
  // State for each form input (using useState for form inputs only)
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [goalWeight, setGoalWeight] = useState('');
  const [duration, setDuration] = useState('');

  /**
   * Handle Save button press
   * For now, just shows an alert (UI only - no backend logic)
   */
  const handleSave = () => {
    Alert.alert(
      'Profile Saved',
      'Your profile information has been saved! (This is just UI - no real saving yet)'
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Profile</Text>
        <Text style={styles.subtitle}>Enter your information</Text>
        
        {/* Age Input */}
        <Text style={styles.label}>Age</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your age"
          value={age}
          onChangeText={setAge}
          keyboardType="numeric"
        />
        
        {/* Gender Input */}
        <Text style={styles.label}>Gender</Text>
        <TextInput
          style={styles.input}
          placeholder="Male / Female / Other"
          value={gender}
          onChangeText={setGender}
        />
        
        {/* Weight Input */}
        <Text style={styles.label}>Weight (kg)</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your weight"
          value={weight}
          onChangeText={setWeight}
          keyboardType="numeric"
        />
        
        {/* Height Input */}
        <Text style={styles.label}>Height (cm)</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your height"
          value={height}
          onChangeText={setHeight}
          keyboardType="numeric"
        />
        
        {/* Goal Weight Input */}
        <Text style={styles.label}>Goal Weight (kg)</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your goal weight"
          value={goalWeight}
          onChangeText={setGoalWeight}
          keyboardType="numeric"
        />
        
        {/* Duration Input */}
        <Text style={styles.label}>Duration (weeks)</Text>
        <TextInput
          style={styles.input}
          placeholder="How many weeks?"
          value={duration}
          onChangeText={setDuration}
          keyboardType="numeric"
        />
        
        {/* Save Button */}
        <View style={styles.buttonContainer}>
          <Button
            title="Save Profile"
            onPress={handleSave}
            color="#4CAF50"
          />
        </View>
      </View>
    </ScrollView>
  );
};

// Styles for the Profile screen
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
    marginBottom: 5,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
    marginTop: 15,
  },
  input: {
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 10,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  buttonContainer: {
    marginTop: 30,
    marginBottom: 20,
  },
});

export default ProfileScreen;
