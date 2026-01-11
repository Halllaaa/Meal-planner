# Meal Planner App - Frontend (Person 1)

A simple React Native meal planner app built with Expo Go, focusing on UI/UX implementation.

## 📱 Features

- **Accueil (Welcome Screen)**: App introduction and get started button
- **Login Screen**: Simple login form (UI only, no real authentication)
- **Dashboard Screen**: Welcome message and meal plan summary
- **Profile Screen**: User information form (age, gender, weight, height, goal weight, duration)
- **Meal Plan Screen**: Weekly meal plan display with breakfast, lunch, dinner, and snacks

## 🛠 Technologies Used

- React Native
- Expo Go (Managed Workflow)
- React Navigation (Stack Navigator + Bottom Tab Navigator)

## 📋 Prerequisites

Before you begin, make sure you have:

- Node.js installed (v14 or higher)
- npm or yarn package manager
- Expo CLI installed globally: `npm install -g expo-cli`
- Expo Go app installed on your mobile device:
  - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
  - [Android Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)

## 🚀 Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the Development Server

```bash
npm start
```

or

```bash
expo start
```

### 3. Run on Your Device

1. **For iOS:**
   - Open the Expo Go app on your iPhone
   - Scan the QR code displayed in the terminal or browser

2. **For Android:**
   - Open the Expo Go app on your Android device
   - Scan the QR code displayed in the terminal or browser
   - Or press 'a' in the terminal to open on Android emulator

3. **Alternative (Web):**
   - Press 'w' in the terminal to open in web browser

## 📁 Project Structure

```
Meal-planner/
├── screens/           # All screen components
│   ├── AccueilScreen.js      # Welcome screen
│   ├── LoginScreen.js        # Login screen
│   ├── DashboardScreen.js    # Dashboard screen
│   ├── ProfileScreen.js      # Profile form screen
│   └── MealPlanScreen.js     # Meal plan display screen
├── navigation/        # Navigation configuration
│   └── AppNavigator.js       # Stack + Tab navigators
├── App.js            # Root component
├── package.json      # Dependencies
├── app.json          # Expo configuration
└── README.md         # This file
```

## 🧭 Navigation Flow

```
Accueil (Welcome)
    ↓
Login
    ↓
MainTabs (Bottom Tabs)
    ├── Dashboard
    ├── Meal Plan
    └── Profile
```

## 📝 Notes for Teachers

- **Simple Code**: All code is written with beginners in mind, using basic React Native concepts
- **Clear Comments**: Every important part is explained with comments
- **No Backend**: This is UI-only - no authentication, API calls, or database
- **Mock Data**: Meal plans use simple hardcoded data
- **State Management**: Only `useState` is used for form inputs (no Redux/Context)
- **Expo Go Compatible**: Works perfectly with Expo Go (no custom native code)

## 🎯 What's Included

✅ 5 complete screens (Accueil, Login, Dashboard, Profile, Meal Plan)  
✅ Stack Navigator (flow navigation)  
✅ Bottom Tab Navigator (quick access)  
✅ Form inputs with state management  
✅ Mock meal plan data  
✅ Clean, readable styling  
✅ Comprehensive comments  

## ❌ What's NOT Included (As Per Requirements)

❌ Backend/API integration  
❌ Real authentication  
❌ Calorie calculations  
❌ Firebase/SQLite database  
❌ Redux or Context API (global state)  
❌ Complex logic  

## 👨‍💻 Code Style

- Functional components only
- Simple `useState` for form inputs
- Basic React Native components (View, Text, TextInput, Button, ScrollView)
- Flexbox for layout
- Simple, clean styling

## 📱 Testing

To test the app:

1. Start the app with `npm start`
2. Scan QR code with Expo Go
3. Navigate through all screens:
   - Start at Accueil → Click "Get Started"
   - Enter any email/password → Click "Login"
   - Explore Dashboard, Meal Plan, and Profile tabs
   - Fill in the Profile form (it won't save, just shows alert)

## 🤝 Team Role

This implementation covers **Person 1: Frontend (UI/UX)** tasks only, as specified in the project requirements.

## 📄 License

This is a student project.
