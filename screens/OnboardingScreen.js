import React, { useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { UserContext } from "../context/UserContext";
import { calculateCalories } from "../utils/calorieCalculator";

/**
 * OnboardingScreen - User Onboarding Form
 *
 * This screen appears right after login.
 * User enters their information: age, gender, weight, height, goal weight, goal type, duration
 * After submission, navigates to Meal Plan based on their goal
 */
/**
 * OnboardingScreen - User Onboarding Form
 *
 * Uses UserContext to store user info and calculated calories globally.
 * On submit, calculates calories and updates context, then navigates to Meal Plan.
 */
const OnboardingScreen = ({ navigation }) => {
  // State for form inputs
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [goalWeight, setGoalWeight] = useState("");
  const [goal, setGoal] = useState(""); // Database format: weightLoss, weightGain, maintain
  const [duration, setDuration] = useState("");

  // Access global state setters from UserContext
  const { setUserInfo } = useContext(UserContext);

  /**
   * Handle form submission
   * Validates inputs, calculates calories, updates global state, and navigates to Meal Plan
   */
  const handleSubmit = () => {
    // Validate all fields are filled
    if (
      !age ||
      !gender ||
      !weight ||
      !height ||
      !goalWeight ||
      !goal ||
      !duration
    ) {
      Alert.alert("Missing Information", "Please fill in all fields");
      return;
    }

    // Calculate daily calories using utility function
    const calories = calculateCalories({
      age: Number(age),
      gender: gender.toLowerCase(),
      weight: Number(weight),
      height: Number(height),
      goalWeight: Number(goalWeight),
      duration: Number(duration),
    });

    // Store user info and calories in global context
    setUserInfo({
      age,
      gender,
      weight,
      height,
      goalWeight,
      goal,
      duration,
      calories,
    });

    // Navigate to MainTabs (Meal Plan screen)
    navigation.replace("MainTabs");
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
    >
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.title}>Let's Get Started! 🎯</Text>
        <Text style={styles.subtitle}>
          Tell us about yourself so we can create your personalized meal plan
        </Text>
      </View>

      {/* Form Section */}
      <View style={styles.formContainer}>
        {/* Age Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Age</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your age"
            placeholderTextColor="#999"
            value={age}
            onChangeText={setAge}
            keyboardType="numeric"
          />
        </View>

        {/* Gender Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Gender</Text>
          <View style={styles.genderContainer}>
            {["Male", "Female", "Other"].map((option) => (
              <TouchableOpacity
                key={option}
                style={[
                  styles.genderButton,
                  gender === option && styles.genderButtonActive,
                ]}
                onPress={() => setGender(option)}
              >
                <Text
                  style={[
                    styles.genderButtonText,
                    gender === option && styles.genderButtonTextActive,
                  ]}
                >
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Weight Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Current Weight (kg)</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your current weight"
            placeholderTextColor="#999"
            value={weight}
            onChangeText={setWeight}
            keyboardType="numeric"
          />
        </View>

        {/* Height Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Height (cm)</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your height"
            placeholderTextColor="#999"
            value={height}
            onChangeText={setHeight}
            keyboardType="numeric"
          />
        </View>

        {/* Goal Weight Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Goal Weight (kg)</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your target weight"
            placeholderTextColor="#999"
            value={goalWeight}
            onChangeText={setGoalWeight}
            keyboardType="numeric"
          />
        </View>

        {/* Goal Type Selection */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Your Goal</Text>
          <View style={styles.goalContainer}>
            {[
              { value: "weightLoss", display: "Weight Loss", icon: "⬇️" },
              { value: "weightGain", display: "Weight Gain", icon: "⬆️" },
              { value: "maintain", display: "Maintain", icon: "➡️" },
            ].map((option) => (
              <TouchableOpacity
                key={option.value}
                style={[
                  styles.goalButton,
                  goal === option.value && styles.goalButtonActive,
                ]}
                onPress={() => setGoal(option.value)}
              >
                <Text style={styles.goalIcon}>{option.icon}</Text>
                <Text
                  style={[
                    styles.goalButtonText,
                    goal === option.value && styles.goalButtonTextActive,
                  ]}
                >
                  {option.display}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Duration Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Duration (weeks)</Text>
          <TextInput
            style={styles.input}
            placeholder="How many weeks to reach your goal?"
            placeholderTextColor="#999"
            value={duration}
            onChangeText={setDuration}
            keyboardType="numeric"
          />
        </View>

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Create My Meal Plan ✨</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

// Beautiful, modern styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  contentContainer: {
    paddingBottom: 40,
  },
  header: {
    backgroundColor: "#ffffff",
    padding: 30,
    paddingTop: 50,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#7f8c8d",
    lineHeight: 24,
  },
  formContainer: {
    padding: 20,
  },
  inputGroup: {
    marginBottom: 25,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2c3e50",
    marginBottom: 12,
  },
  input: {
    width: "100%",
    height: 56,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    paddingHorizontal: 20,
    fontSize: 16,
    color: "#2c3e50",
    borderWidth: 2,
    borderColor: "#e1e8ed",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  genderContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  genderButton: {
    flex: 1,
    height: 50,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#e1e8ed",
    justifyContent: "center",
    alignItems: "center",
  },
  genderButtonActive: {
    backgroundColor: "#4CAF50",
    borderColor: "#4CAF50",
  },
  genderButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#7f8c8d",
  },
  genderButtonTextActive: {
    color: "#ffffff",
  },
  goalContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
  goalButton: {
    flex: 1,
    minWidth: "30%",
    height: 100,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#e1e8ed",
    justifyContent: "center",
    alignItems: "center",
    padding: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  goalButtonActive: {
    backgroundColor: "#4CAF50",
    borderColor: "#4CAF50",
    transform: [{ scale: 1.05 }],
  },
  goalIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  goalButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#7f8c8d",
    textAlign: "center",
  },
  goalButtonTextActive: {
    color: "#ffffff",
  },
  submitButton: {
    backgroundColor: "#4CAF50",
    height: 60,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
    shadowColor: "#4CAF50",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  submitButtonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default OnboardingScreen;
