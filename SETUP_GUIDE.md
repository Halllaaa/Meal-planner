# Quick Setup Guide - Meal Planner App

## Step-by-Step Instructions for Beginners

### Step 1: Install Node.js
If you don't have Node.js installed:
- Download from: https://nodejs.org/
- Install the LTS version
- Verify installation: Open terminal/command prompt and type `node --version`

### Step 2: Install Expo CLI
```bash
npm install -g expo-cli
```

### Step 3: Install Project Dependencies
Open terminal/command prompt in the project folder and run:
```bash
npm install

npm install react-native-sqlite-storage 
```
This will install all required packages (React Native, Expo, React Navigation, etc.)

### Step 4: Install Expo Go on Your Phone
- **iOS**: Search "Expo Go" in App Store
- **Android**: Search "Expo Go" in Google Play Store

### Step 5: Start the App
```bash
npm start
```
or
```bash
expo start
```

### Step 6: Open on Your Phone
1. A QR code will appear in the terminal
2. **iOS**: Open Camera app → scan QR code → tap notification
3. **Android**: Open Expo Go app → tap "Scan QR code" → scan the code

### Step 7: Test the App
1. You'll see the **Accueil (Welcome)** screen
2. Tap "Get Started" → goes to **Login**
3. Enter any email/password → tap "Login" → goes to **Dashboard**
4. Use bottom tabs to navigate: **Dashboard**, **Meal Plan**, **Profile**

## Troubleshooting

### Problem: "npm: command not found"
**Solution**: Node.js is not installed. Install it from nodejs.org

### Problem: QR code not scanning
**Solution**: 
- Make sure phone and computer are on the same WiFi network
- Try typing the connection URL manually in Expo Go
- For iOS, you might need to be on the same network

### Problem: "Module not found" errors
**Solution**: 
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

### Problem: App crashes on startup
**Solution**: 
- Make sure you ran `npm install` first
- Check that all files are in the correct folders
- Try clearing Expo cache: `expo start -c`

## Project Structure Explanation

```
Meal-planner/
├── screens/              ← All your screen files (UI)
│   ├── AccueilScreen.js      (Welcome screen)
│   ├── LoginScreen.js        (Login form)
│   ├── DashboardScreen.js    (Main dashboard)
│   ├── ProfileScreen.js      (User form)
│   └── MealPlanScreen.js     (Weekly meals)
├── navigation/           ← Navigation setup
│   └── AppNavigator.js       (Routes between screens)
├── App.js                ← Entry point (starts the app)
├── package.json          ← List of dependencies
└── app.json              ← Expo configuration
```

## Key Concepts Explained

### Screens
- Each screen is a separate file in `/screens`
- They are React components (functions that return UI)

### Navigation
- **Stack Navigator**: Like a stack of papers - you can push/pop screens
  - Used for: Accueil → Login → Dashboard flow
- **Tab Navigator**: Bottom tabs for quick switching
  - Used for: Dashboard, Meal Plan, Profile tabs

### State (useState)
- Used only in LoginScreen and ProfileScreen for form inputs
- Example: `const [email, setEmail] = useState('')`
- `email` = current value, `setEmail` = function to change it

## Next Steps (For Learning)

1. **Modify styles**: Change colors, fonts, spacing in the `StyleSheet` sections
2. **Add more fields**: Add more inputs to ProfileScreen
3. **Change mock data**: Modify the meal plan data in MealPlanScreen.js
4. **Experiment**: Try changing button text, adding new buttons, etc.

## What Each Screen Does

1. **AccueilScreen**: Shows welcome message, button to go to Login
2. **LoginScreen**: Has email/password inputs, button navigates to Dashboard
3. **DashboardScreen**: Shows welcome text and summary, buttons to other screens
4. **ProfileScreen**: Form with 6 inputs (age, gender, weight, etc.), Save button
5. **MealPlanScreen**: Displays 7 days of meals (breakfast, lunch, dinner, snack)

---

**Remember**: This is UI-only code. No data is actually saved or sent anywhere. It's just the frontend interface!
