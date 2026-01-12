import React, { useContext, useEffect } from "react";
import { View, Text, StyleSheet, Button, ScrollView } from "react-native";
import { UserContext } from "../context/UserContext";

/**
 * DashboardScreen - Main Dashboard Screen
 *
 * This screen shows:
 * - Welcome message with user's goal
 * - Summary of available recipes
 * - Buttons to navigate to Meal Plan and Profile
 */
const DashboardScreen = ({ navigation }) => {
  const { userInfo, recipes, fetchRecipes } = useContext(UserContext);
  const [stats, setStats] = React.useState({
    breakfastCount: 0,
    lunchCount: 0,
    dinnerCount: 0,
    totalCalories: 0,
  });

  useEffect(() => {
    const loadData = async () => {
      const goal = userInfo.goal || "weightLoss";
      const fetchedRecipes = await fetchRecipes(goal);

      // Calculate stats
      const breakfast = fetchedRecipes.filter(
        (r) => r.type === "Breakfast"
      ).length;
      const lunch = fetchedRecipes.filter((r) => r.type === "Lunch").length;
      const dinner = fetchedRecipes.filter((r) => r.type === "Dinner").length;
      const totalCal = fetchedRecipes.reduce(
        (sum, r) => sum + (r.calories || 0),
        0
      );

      setStats({
        breakfastCount: breakfast,
        lunchCount: lunch,
        dinnerCount: dinner,
        totalCalories: totalCal,
      });
    };

    loadData();
  }, [userInfo.goal]);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* Welcome Message */}
        <Text style={styles.welcomeText}>Welcome, User! 👋</Text>

        {/* Goal Summary */}
        <View style={styles.goalContainer}>
          <Text style={styles.goalLabel}>Your Goal:</Text>
          <Text style={styles.goalValue}>
            {userInfo.goal === "weightLoss"
              ? "💪 Weight Loss"
              : "📈 Weight Gain"}
          </Text>
        </View>

        {/* Meal Plan Summary Section */}
        <View style={styles.summaryContainer}>
          <Text style={styles.summaryTitle}>Your Meal Plan Summary</Text>

          <View style={styles.statsGrid}>
            {/* Breakfast Card */}
            <View style={styles.statCard}>
              <Text style={styles.statEmoji}>🌅</Text>
              <Text style={styles.statNumber}>{stats.breakfastCount}</Text>
              <Text style={styles.statLabel}>Breakfast</Text>
            </View>

            {/* Lunch Card */}
            <View style={styles.statCard}>
              <Text style={styles.statEmoji}>☀️</Text>
              <Text style={styles.statNumber}>{stats.lunchCount}</Text>
              <Text style={styles.statLabel}>Lunch</Text>
            </View>

            {/* Dinner Card */}
            <View style={styles.statCard}>
              <Text style={styles.statEmoji}>🌙</Text>
              <Text style={styles.statNumber}>{stats.dinnerCount}</Text>
              <Text style={styles.statLabel}>Dinner</Text>
            </View>

            {/* Total Calories Card */}
            <View style={styles.statCard}>
              <Text style={styles.statEmoji}>🔥</Text>
              <Text style={styles.statNumber}>{stats.totalCalories}</Text>
              <Text style={styles.statLabel}>Total Cal</Text>
            </View>
          </View>

          <Text style={styles.summaryText}>
            You have access to {recipes.length} nutritious recipes tailored for
            your{" "}
            {userInfo.goal === "weightLoss" ? "weight loss" : "weight gain"}{" "}
            goals.
          </Text>
        </View>

        {/* Navigation Buttons */}
        <View style={styles.buttonContainer}>
          <View style={styles.buttonWrapper}>
            <Button
              title="View Meal Plan"
              onPress={() => navigation.navigate("MealPlan")}
              color="#4CAF50"
            />
          </View>

          <View style={styles.buttonWrapper}>
            <Button
              title="Go to Profile"
              onPress={() => navigation.navigate("Profile")}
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
    backgroundColor: "#f5f5f5",
  },
  content: {
    padding: 20,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },
  goalContainer: {
    backgroundColor: "#e3f2fd",
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: "#2196F3",
  },
  goalLabel: {
    fontSize: 14,
    color: "#666",
    marginBottom: 5,
  },
  goalValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2196F3",
  },
  summaryContainer: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    marginBottom: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  statCard: {
    width: "48%",
    backgroundColor: "#f8f9fa",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  statEmoji: {
    fontSize: 24,
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#4CAF50",
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: "#7f8c8d",
    textAlign: "center",
  },
  summaryText: {
    fontSize: 14,
    color: "#666",
    lineHeight: 22,
    marginTop: 10,
  },
  buttonContainer: {
    marginTop: 20,
  },
  buttonWrapper: {
    marginBottom: 15,
  },
});

export default DashboardScreen;
