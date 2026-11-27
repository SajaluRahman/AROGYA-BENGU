/* ============================================================
   calculations.js – Health calculations module for Arogya
   Independent of chatbot – pure functions only
   ============================================================ */

const HealthCalc = (() => {

  /* ---------- BMI ---------- */
  const calcBMI = (weightKg, heightCm) => {
    if (!weightKg || !heightCm || heightCm <= 0) return null;
    const heightM = heightCm / 100;
    return +(weightKg / (heightM * heightM)).toFixed(1);
  };

  const getBMICategory = (bmi) => {
    if (bmi === null || bmi === undefined) return { label: 'Unknown', class: '' };
    if (bmi < 18.5) return { label: 'Underweight', class: 'underweight' };
    if (bmi < 25)   return { label: 'Normal', class: 'normal' };
    if (bmi < 30)   return { label: 'Overweight', class: 'overweight' };
    return { label: 'Obese', class: 'obese' };
  };

  /* Asian cutoffs */
  const getBMICategoryAsian = (bmi) => {
    if (bmi === null || bmi === undefined) return { label: 'Unknown', class: '' };
    if (bmi < 18.5) return { label: 'Underweight', class: 'underweight' };
    if (bmi < 23)   return { label: 'Normal', class: 'normal' };
    if (bmi < 27.5) return { label: 'Overweight', class: 'overweight' };
    return { label: 'Obese', class: 'obese' };
  };

  /* BMI gauge position (0-100%) – clamp bmi between 12 and 42 */
  const getBMIGaugePos = (bmi) => {
    if (!bmi) return 0;
    const clamped = Math.max(12, Math.min(42, bmi));
    return ((clamped - 12) / 30) * 100;
  };

  /* ---------- BMR (Mifflin-St Jeor) ---------- */
  const calcBMR = (weightKg, heightCm, age, gender) => {
    if (!weightKg || !heightCm || !age) return null;
    const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
    return gender === 'female' ? Math.round(base - 161) : Math.round(base + 5);
  };

  /* ---------- TDEE ---------- */
  const activityFactors = {
    sedentary:  { factor: 1.2,   label: 'Sedentary (little/no exercise)' },
    light:      { factor: 1.375, label: 'Lightly active (1-3 days/week)' },
    moderate:   { factor: 1.55,  label: 'Moderately active (3-5 days/week)' },
    active:     { factor: 1.725, label: 'Very active (6-7 days/week)' },
    very_active:{ factor: 1.9,   label: 'Extra active (athlete/physical job)' }
  };

  const calcTDEE = (bmr, activityLevel) => {
    if (!bmr) return null;
    const af = activityFactors[activityLevel] || activityFactors.sedentary;
    return Math.round(bmr * af.factor);
  };

  /* ---------- Goal Calories ---------- */
  const calcGoalCalories = (tdee, goal, gender) => {
    if (!tdee) return null;
    const minCal = gender === 'female' ? 1200 : 1500;
    let target;

    switch (goal) {
      case 'weight_loss':
        target = tdee - 450; // ~400-500 deficit
        return Math.max(target, minCal);
      case 'muscle_gain':
        target = tdee + 275; // ~250-300 surplus
        return target;
      default: // maintenance
        return tdee;
    }
  };

  /* ---------- Healthy Weight Range ---------- */
  const calcHealthyWeightRange = (heightCm) => {
    if (!heightCm) return null;
    const hm = heightCm / 100;
    return {
      min: +(18.5 * hm * hm).toFixed(1),
      max: +(24.9 * hm * hm).toFixed(1)
    };
  };

  /* ---------- Water Intake ---------- */
  const calcWaterIntake = (weightKg) => {
    if (!weightKg) return null;
    const ml = Math.round(35 * weightKg);
    const liters = +(ml / 1000).toFixed(1);
    const glasses = Math.round(ml / 250); // ~250ml per glass
    return { ml, liters, glasses };
  };

  /* ---------- Compute all from profile ---------- */
  const computeAll = (profile) => {
    if (!profile) return null;
    const { weight, height, age, gender, activityLevel, goal } = profile;

    const bmi = calcBMI(weight, height);
    const bmiCategory = getBMICategory(bmi);
    const bmiCategoryAsian = getBMICategoryAsian(bmi);
    const bmr = calcBMR(weight, height, age, gender);
    const tdee = calcTDEE(bmr, activityLevel);
    const goalCalories = calcGoalCalories(tdee, goal, gender);
    const healthyWeight = calcHealthyWeightRange(height);
    const waterIntake = calcWaterIntake(weight);

    return {
      bmi, bmiCategory, bmiCategoryAsian,
      bmr, tdee, goalCalories,
      healthyWeight, waterIntake,
      bmiGaugePos: getBMIGaugePos(bmi)
    };
  };

  /* ---------- Public API ---------- */
  return {
    calcBMI, getBMICategory, getBMICategoryAsian, getBMIGaugePos,
    calcBMR, activityFactors,
    calcTDEE,
    calcGoalCalories,
    calcHealthyWeightRange,
    calcWaterIntake,
    computeAll
  };
})();

