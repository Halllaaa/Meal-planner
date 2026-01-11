import React from 'react';
import { StatusBar } from 'expo-status-bar';
import AppNavigator from './navigation/AppNavigator';

/**
 * App.js - Main Entry Point
 * 
 * This is the root component of the app.
 * It renders the AppNavigator which handles all screen navigation.
 * 
 * Simple structure:
 * - StatusBar: Shows the status bar at the top
 * - AppNavigator: Handles all navigation (Stack + Tabs)
 */
export default function App() {
  return (
    <>
      {/* Status Bar - Shows battery, time, etc. at the top */}
      <StatusBar style="auto" />
      
      {/* Navigation - Handles all screen navigation */}
      <AppNavigator />
    </>
  );
}
