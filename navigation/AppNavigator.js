import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Import all screens
import AccueilScreen from '../screens/AccueilScreen';
import LoginScreen from '../screens/LoginScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import DashboardScreen from '../screens/DashboardScreen';
import ProfileScreen from '../screens/ProfileScreen';
import MealPlanScreen from '../screens/MealPlanScreen';

/**
 * AppNavigator - Main Navigation Configuration
 * 
 * This file sets up two types of navigation:
 * 1. Stack Navigator: For flow-based navigation (Accueil → Login → Dashboard)
 * 2. Bottom Tab Navigator: For quick access (Dashboard, Meal Plan, Profile)
 */

// Create Stack Navigator (for flow: Accueil → Login → Dashboard)
const Stack = createNativeStackNavigator();

// Create Bottom Tab Navigator (for tabs: Dashboard, Meal Plan, Profile)
const Tab = createBottomTabNavigator();

/**
 * MainTabs - Bottom Tab Navigator Component
 * 
 * This creates the bottom tabs that appear after login:
 * - Dashboard tab
 * - Meal Plan tab
 * - Profile tab
 */
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: true,
        tabBarActiveTintColor: '#4CAF50',
        tabBarInactiveTintColor: '#999',
      }}
    >
      <Tab.Screen 
        name="Dashboard" 
        component={DashboardScreen}
        options={{ title: 'Dashboard' }}
      />
      <Tab.Screen 
        name="MealPlan" 
        component={MealPlanScreen}
        options={{ title: 'Meal Plan' }}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{ title: 'Profile' }}
      />
    </Tab.Navigator>
  );
}

/**
 * AppNavigator - Main Navigation Component
 * 
 * This sets up the Stack Navigator flow:
 * 1. Accueil (Welcome) - first screen
 * 2. Login - user logs in
 * 3. MainTabs - after login, user sees bottom tabs
 */
function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Accueil"
        screenOptions={{
          headerShown: true,
        }}
      >
        {/* Welcome/Home Screen - First screen user sees */}
        <Stack.Screen 
          name="Accueil" 
          component={AccueilScreen}
          options={{ title: 'Welcome' }}
        />
        
        {/* Login Screen - User enters credentials */}
        <Stack.Screen 
          name="Login" 
          component={LoginScreen}
          options={{ title: 'Login' }}
        />
        
        {/* Onboarding Screen - User enters profile info after login */}
        <Stack.Screen 
          name="Onboarding" 
          component={OnboardingScreen}
          options={{ 
            title: 'Get Started',
            headerShown: false // Hide header for cleaner look
          }}
        />
        
        {/* Main Tabs - After onboarding, shows bottom tabs */}
        <Stack.Screen 
          name="MainTabs" 
          component={MainTabs}
          options={{ headerShown: false }} // Hide header because tabs have their own
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default AppNavigator;
