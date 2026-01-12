// utils/calorieCalculator.js
// Calculates daily calorie needs based on user info and goal

export function calculateCalories({
  age,
  gender,
  weight,
  height,
  goalWeight,
  duration,
}) {
  // Mifflin-St Jeor Equation
  let bmr = 10 * weight + 6.25 * height - 5 * age;
  bmr += gender === "male" ? 5 : -161;

  // Assume sedentary activity for simplicity
  let dailyCalories = bmr * 1.2;

  // Calculate total weight change
  const weightChange = goalWeight - weight;
  // 7700 kcal = 1kg fat
  const totalCalorieChange = weightChange * 7700;
  const dailyAdjustment = totalCalorieChange / duration / 7; // duration in weeks

  return Math.round(dailyCalories + dailyAdjustment);
}
