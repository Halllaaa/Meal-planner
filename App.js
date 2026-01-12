import React, { useEffect, useState } from "react";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import AppNavigator from "./navigation/AppNavigator";
import {
  initDatabase,
  clearAndReseedDatabase,
} from "./services/DatabaseService";
import { UserProvider } from "./context/UserContext";

/**
 * App.js - Main Entry Point
 *
 * Wraps the app in UserProvider to provide global state (user info, meal plan)
 * - StatusBar: Shows battery, time, etc. at the top
 * - AppNavigator: Handles all navigation (Stack + Tabs)
 * - UserProvider: Makes userInfo and mealPlan available to all screens
 */
export default function App() {
  const [isReady, setIsReady] = useState(false);

  // Initialize and seed the database when the app loads
  useEffect(() => {
    const setupDatabase = async () => {
      try {
        await initDatabase();
        // Small delay to ensure database is ready
        await new Promise((resolve) => setTimeout(resolve, 500));
        await clearAndReseedDatabase();
        setIsReady(true);
      } catch (error) {
        console.error("Error setting up database:", error);
        setIsReady(true); // Show app anyway
      }
    };

    setupDatabase();
  }, []);

  if (!isReady) {
    return <View style={{ flex: 1 }} />;
  }

  return (
    <UserProvider>
      {/* Status Bar - Shows battery, time, etc. at the top */}
      <StatusBar style="auto" />
      {/* Navigation - Handles all screen navigation */}
      <AppNavigator />
    </UserProvider>
  );
}
