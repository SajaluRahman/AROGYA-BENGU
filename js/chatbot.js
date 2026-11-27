/* ============================================================
   chatbot.js – Demo AI Chatbot engine for Arogya
   Rule-based / keyword-matching with personalized responses
   NEVER diagnoses diseases or prescribes medicine
   ============================================================ */

const Chatbot = (() => {

  /* ---------- Emergency words ---------- */
  const emergencyWords = [
    'chest pain', 'heart attack', 'difficulty breathing', 'can\'t breathe',
    'suicidal', 'suicide', 'want to die', 'kill myself', 'severe bleeding',
    'fainting', 'fainted', 'unconscious', 'stroke', 'seizure', 'paralysis',
    'severe allergic', 'anaphylaxis', 'overdose'
  ];

  const isEmergency = (msg) => {
    const lower = msg.toLowerCase();
    return emergencyWords.some(w => lower.includes(w));
  };

  const emergencyResponse = () => ({
    isEmergency: true,
    text: `<div class="emergency-alert">
      <h4><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg> Emergency – Please seek immediate help</h4>
      <p>This sounds like a medical emergency. <strong>Please contact emergency services immediately:</strong></p>
      <ul style="margin:8px 0;padding-left:20px;list-style:disc">
        <li><strong>India Emergency: 112</strong></li>
        <li><strong>Ambulance: 108</strong></li>
        <li><strong>Poison Control: 1800-11-6117</strong></li>
      </ul>
      <p>Arogya is not a substitute for emergency medical care. If you or someone is in danger, please call for help or go to the nearest hospital right away.</p>
    </div>`
  });

  /* ---------- Extreme diet detection ---------- */
  const extremeDietWords = ['crash diet', 'starvation', 'eat nothing', '500 calories', '600 calories', '700 calories', 'fasting for days', 'lose 5 kg in a week', 'lose 10 kg in a month', 'extreme diet', 'water fast', 'only water'];

  const isExtremeDiet = (msg) => {
    const lower = msg.toLowerCase();
    return extremeDietWords.some(w => lower.includes(w));
  };

  /* ---------- Get profile data for personalization ---------- */
  const getProfileData = () => {
    const profile = Storage.getProfile();
    if (!profile) return null;
    const stats = HealthCalc.computeAll(profile);
    return { ...profile, ...stats };
  };

  /* ---------- Personalization helpers ---------- */
  const p = (data, field) => data ? data[field] : null;
  const goalText = (goal) => {
    if (goal === 'weight_loss') return 'weight loss';
    if (goal === 'muscle_gain') return 'muscle gain';
    return 'weight maintenance';
  };
  const foodText = (pref) => {
    if (pref === 'veg') return 'vegetarian';
    if (pref === 'eggetarian') return 'eggetarian';
    return 'non-vegetarian';
  };

  /* ---------- Intent matching ---------- */
  const matchIntent = (msg) => {
    const lower = msg.toLowerCase().trim();

    // Extreme diet check
    if (isExtremeDiet(lower)) return 'extreme_diet';

    // Greetings
    if (/^(hi|hello|hey|good morning|good evening|good afternoon|namaste|howdy)/i.test(lower)) return 'greeting';

    // BMI
    if (/\bbmi\b/.test(lower)) return 'bmi';

    // Tiredness / fatigue
    if (/tired|fatigue|exhausted|low energy|no energy|feeling weak|drowsy|sluggish/.test(lower)) return 'tiredness';

    // Sleep
    if (/sleep|insomnia|can'?t sleep|sleeping|rest well|sleep quality|sleepy/.test(lower)) return 'sleep';

    // Weight loss
    if (/weight loss|lose weight|reduce weight|slim|cut fat|belly fat|fat loss/.test(lower)) return 'weight_loss';

    // Muscle gain
    if (/muscle|bulk|gain weight|build muscle|strength|protein intake|mass gain/.test(lower)) return 'muscle_gain';

    // Diet / food
    if (/diet|food|eat|meal|nutrition|healthy food|what should i eat|breakfast|lunch|dinner|snack/.test(lower)) return 'diet';

    // Water
    if (/water|hydrat|drink|thirst|dehydrat/.test(lower)) return 'water';

    // Exercise
    if (/exercise|workout|gym|running|walk|yoga|physical activity|fitness|cardio|training/.test(lower)) return 'exercise';

    // Stress
    if (/stress|anxi|overwhelm|mental health|meditation|mindful|relax|calm|nervous|worry/.test(lower)) return 'stress';

    // Healthy lifestyle
    if (/healthy lifestyle|stay healthy|be healthy|health tips|wellness|self.?care|improve health|healthy habits/.test(lower)) return 'lifestyle';

    // Calories
    if (/calorie|tdee|bmr|how many calories|caloric/.test(lower)) return 'calories';

    // Immunity
    if (/immun|cold|flu|sick|fever|infection|prevent/.test(lower)) return 'immunity';

    // Thanks
    if (/thank|thanks|thx|appreciate/.test(lower)) return 'thanks';

    // Help
    if (/help|what can you do|features|capabilities/.test(lower)) return 'help';

    return 'fallback';
  };

  /* ---------- Response templates ---------- */
  const getResponse = (intent, data) => {
    const name = p(data, 'name') || 'there';
    const bmi = p(data, 'bmi');
    const bmiCat = data?.bmiCategory?.label || '';
    const goal = p(data, 'goal');
    const goalCal = p(data, 'goalCalories');
    const tdee = p(data, 'tdee');
    const waterGlasses = data?.waterIntake?.glasses || 8;
    const foodPref = p(data, 'foodPreference');
    const weight = p(data, 'weight');
    const bmr = p(data, 'bmr');

    const responses = {
      greeting: `Hello ${name}! 👋 I'm Arogya, your personal health assistant. How can I help you today?\n\nYou can ask me about:\n• Your BMI and what it means\n• Diet and meal suggestions\n• Exercise and fitness tips\n• Sleep and stress management\n• Healthy lifestyle advice\n\nRemember, I provide general health education, not medical advice.`,

      bmi: bmi
        ? `Great question, ${name}! Let me explain your BMI.\n\n**Your BMI is ${bmi}** – categorized as **${bmiCat}** (WHO standard).\n\nBMI (Body Mass Index) is calculated by dividing your weight in kilograms by your height in meters squared. It's a simple screening tool that gives a rough idea of whether your weight is in a healthy range.\n\n**Important things to know about BMI:**\n• BMI is only a screening indicator, not a diagnostic tool\n• It doesn't account for muscle mass, bone density, or body composition\n• Athletes or people with high muscle mass may have a high BMI but be perfectly healthy\n• For Asian adults, slightly lower cutoffs are sometimes used (overweight at 23+)\n\n${bmiCat === 'Normal' ? 'Your BMI is in the healthy range – keep up the good work!' : 'Based on your goal of ' + goalText(goal) + ', I\'d recommend focusing on balanced nutrition and regular physical activity.'}\n\nFor a personalized assessment, please consult a registered dietitian or doctor.`
        : `BMI (Body Mass Index) is calculated by dividing your weight (kg) by your height (m) squared.\n\n**WHO Categories:**\n• Underweight: below 18.5\n• Normal: 18.5 – 24.9\n• Overweight: 25.0 – 29.9\n• Obese: 30.0 and above\n\nPlease complete your health profile so I can calculate your personal BMI.`,

      tiredness: `I understand, ${name}. Feeling tired can have many causes. Here are some common reasons and what you can do:\n\n**Possible causes:**\n• Not getting enough quality sleep (aim for 7-9 hours)\n• Dehydration – try to drink at least ${waterGlasses} glasses of water daily\n• Poor nutrition or skipping meals\n• Low iron levels (consider iron-rich foods)\n• Lack of physical activity\n• Stress or mental fatigue\n\n**Tips to boost your energy:**\n• Maintain a consistent sleep schedule\n• Eat balanced meals with complex carbs, protein, and healthy fats\n${foodPref === 'veg' ? '• Include iron-rich foods: spinach, lentils (dal), beans, fortified cereals\n• Pair with vitamin C sources for better iron absorption' : '• Include iron-rich foods: eggs, lean meat, spinach, lentils (dal)\n• A good breakfast like eggs with whole wheat toast can energize your morning'}\n• Take short walks or do light stretching during the day\n• Limit caffeine, especially after 2 PM\n\nIf fatigue persists for more than 2 weeks, please consult a doctor – it could indicate an underlying condition.`,

      sleep: `Good sleep is essential for health, ${name}. Here are some evidence-based tips:\n\n**Sleep hygiene practices:**\n• Stick to a consistent sleep schedule (same bedtime and wake time)\n• Aim for **7-9 hours** of sleep per night\n• Keep your bedroom cool, dark, and quiet\n• Avoid screens (phone, TV) at least 30 minutes before bed\n• Limit caffeine after 2 PM and avoid heavy meals before bedtime\n\n**Foods that may help sleep:**\n${foodPref === 'veg' ? '• Warm milk with a pinch of turmeric\n• Almonds or walnuts (contain melatonin)\n• Chamomile tea\n• Bananas (rich in magnesium)' : '• Warm milk with turmeric\n• Almonds or walnuts\n• Chamomile tea\n• Turkey or chicken (contains tryptophan)'}\n\n**Relaxation techniques:**\n• Deep breathing exercises (4-7-8 technique)\n• Progressive muscle relaxation\n• Light stretching or gentle yoga\n• Reading a physical book\n\nIf you experience chronic insomnia or sleep issues for more than a month, please consult a healthcare professional.`,

      weight_loss: `Here's a healthy approach to weight loss, ${name}.\n\n${goalCal ? `**Your numbers:**\n• Daily calorie need (TDEE): ~${tdee} kcal\n• Target for weight loss: ~${goalCal} kcal/day\n• Safe rate: 0.25–0.5 kg per week\n\n` : ''}**Key principles for sustainable weight loss:**\n• Create a moderate calorie deficit (400-500 kcal less than your TDEE)\n• Never go below ${data?.gender === 'female' ? '1,200' : '1,500'} kcal/day\n• Focus on nutrient-dense foods, not just cutting calories\n• Include protein in every meal to stay full longer\n\n**Suggested balanced meals (Indian-friendly):**\n${foodPref === 'veg' ? '• **Breakfast:** Oats porridge with nuts and seeds, or idli with sambar\n• **Lunch:** Brown rice with dal, vegetables, and curd\n• **Snack:** Fruit or unsweetened yoghurt with seeds\n• **Dinner:** Chapati with mixed vegetables and paneer' : '• **Breakfast:** Idli with sambar and boiled eggs, or oats with nuts\n• **Lunch:** Rice with vegetables and grilled fish/chicken\n• **Snack:** Fruit or unsweetened yoghurt\n• **Dinner:** Chapati with vegetables and grilled protein'}\n\n**Important:** Avoid crash diets or extreme restrictions – they're unsustainable and can be harmful. Aim for gradual, steady progress.\n\nI recommend consulting a registered dietitian for a personalized meal plan.`,

      muscle_gain: `Here's a guide for healthy muscle gain, ${name}.\n\n${goalCal ? `**Your numbers:**\n• Daily calorie need (TDEE): ~${tdee} kcal\n• Target for muscle gain: ~${goalCal} kcal/day\n• Protein goal: ~${Math.round(weight * 1.6)}-${Math.round(weight * 2)} g/day\n\n` : ''}**Key principles:**\n• Eat in a moderate calorie surplus (250-300 kcal above TDEE)\n• Prioritize protein: 1.6-2g per kg of body weight\n• Combine with progressive resistance training\n• Get adequate sleep (7-9 hours) for recovery\n\n**High-protein meal ideas:**\n${foodPref === 'veg' ? '• Paneer bhurji with multigrain bread\n• Chana (chickpea) salad with vegetables\n• Dal with rice and a glass of milk\n• Sprouted moong chaat\n• Greek yoghurt (or hung curd) with fruits and nuts' : '• Egg bhurji (3-4 eggs) with whole wheat toast\n• Chicken breast with rice and vegetables\n• Fish curry with brown rice\n• Paneer and chicken tikka\n• Greek yoghurt with protein-rich nuts'}\n\n• Don't forget to stay hydrated (at least ${waterGlasses} glasses of water daily)\n\nConsider consulting a sports nutritionist for optimized results.`,

      diet: `Here are some healthy eating guidelines for you, ${name}.\n\n${goal ? `Since your goal is **${goalText(goal)}**, here\'s what I\'d suggest:\n\n` : ''}**Balanced plate method:**\n• Half your plate: vegetables and fruits\n• Quarter: whole grains (rice, chapati, oats)\n• Quarter: protein (dal, paneer, eggs, chicken, fish)\n\n**Healthy Indian meal ideas:**\n${foodPref === 'veg' ? '• **Breakfast:** Idli with sambar, or poha with vegetables\n• **Lunch:** Roti with dal, sabzi, and curd\n• **Snack:** Fruit or roasted makhana\n• **Dinner:** Khichdi with vegetables, or vegetable soup with bread' : foodPref === 'eggetarian' ? '• **Breakfast:** Egg omelette with toast, or idli with sambar and eggs\n• **Lunch:** Rice with dal, vegetables, and boiled eggs\n• **Snack:** Fruit or unsweetened yoghurt\n• **Dinner:** Egg curry with chapati and salad' : '• **Breakfast:** Idli with sambar and eggs, or oats with milk\n• **Lunch:** Rice with vegetables and grilled fish/chicken\n• **Snack:** Fruit or unsweetened yoghurt\n• **Dinner:** Chapati with vegetables and protein (chicken/fish/paneer)'}\n\n**General tips:**\n• Eat at regular intervals – don't skip meals\n• Minimize processed foods and sugary drinks\n• Cook at home as much as possible\n• Read nutrition labels\n\nFor a detailed, personalized meal plan, check out the **Meal Planner** page or consult a dietitian.`,

      water: `Staying hydrated is crucial for your health, ${name}!\n\n${weight ? `**Your recommended daily intake:** ~${data.waterIntake.liters} liters (about ${waterGlasses} glasses)\n\nThis is based on approximately 35 ml per kg of body weight.\n\n` : ''}**Why hydration matters:**\n• Supports digestion and nutrient absorption\n• Helps regulate body temperature\n• Improves energy levels and brain function\n• Supports healthy skin\n• Aids in weight management\n\n**Tips to drink more water:**\n• Keep a water bottle with you always\n• Set reminders on your phone\n• Drink a glass of water before each meal\n• Add lemon, cucumber, or mint for flavor\n\n**Hydrating food options:**\n• Coconut water (excellent for electrolytes)\n• Buttermilk (chaas)\n• Watermelon, cucumber, oranges\n• Soups and dal\n\n• Limit sugary drinks, excessive tea/coffee, and packaged juices`,

      exercise: `Regular exercise is one of the best things you can do for your health, ${name}!\n\n**Recommended activity levels:**\n• At least 150 minutes of moderate activity per week, OR\n• 75 minutes of vigorous activity per week\n• Plus strength training 2-3 times per week\n\n**${goal === 'weight_loss' ? 'For weight loss' : goal === 'muscle_gain' ? 'For muscle gain' : 'For overall health'}, try:**\n${goal === 'weight_loss' ? '• Brisk walking (30-45 min daily)\n• Cycling or swimming\n• HIIT workouts (2-3 times/week)\n• Yoga for flexibility and stress relief' : goal === 'muscle_gain' ? '• Progressive resistance training (4-5 days/week)\n• Compound exercises: squats, deadlifts, bench press\n• Adequate rest between workout days\n• Light cardio on rest days' : '• Mix of cardio and strength training\n• Brisk walking, cycling, or swimming\n• Yoga or stretching for flexibility\n• Sports or activities you enjoy'}\n\n**Indian-friendly home workout ideas:**\n• Surya Namaskar (Sun Salutations) – great full-body workout\n• Bodyweight exercises: squats, push-ups, planks\n• Stair climbing\n• Dance-based workouts\n\n**Important:** Start gradually if you're new to exercise. Warm up before and cool down after each session.`,

      stress: `Managing stress is vital for your overall well-being, ${name}.\n\n**Quick stress-relief techniques:**\n• **Deep breathing:** Try the 4-7-8 technique – inhale for 4 seconds, hold for 7, exhale for 8\n• **Progressive muscle relaxation:** Tense and release each muscle group\n• **Mindful walking:** A 10-minute walk focusing on your surroundings\n\n**Daily stress management habits:**\n• Regular physical activity (even 20-30 minutes helps)\n• Adequate sleep (7-9 hours)\n• Connect with friends and family\n• Limit screen time and social media\n• Practice gratitude – write 3 things you're thankful for\n\n**Indian wellness practices:**\n• Pranayama (breathing exercises)\n• Meditation (start with 5-10 minutes)\n• Yoga – especially poses like Shavasana, Balasana\n• Listening to calming music or nature sounds\n\n**Nutrition for stress:**\n• Magnesium-rich foods: nuts, seeds, dark leafy greens\n• Omega-3s: walnuts, flaxseeds${foodPref !== 'veg' ? ', fish' : ''}\n• Avoid excess caffeine and sugar\n\nIf stress is persistent and affecting your daily life, please consider speaking with a mental health professional. It's a sign of strength, not weakness.`,

      lifestyle: `Here are evidence-based tips for a healthier lifestyle, ${name}!\n\n**The 5 pillars of health:**\n\n1. **Nutrition** 🥗\n   • Eat a balanced diet with plenty of vegetables, fruits, whole grains, and protein\n   • Minimize processed foods, added sugars, and excess salt\n   ${goalCal ? `• Your target: ~${goalCal} kcal/day for ${goalText(goal)}` : ''}\n\n2. **Physical Activity** 💪\n   • Aim for 150+ minutes of moderate exercise per week\n   • Include both cardio and strength training\n   • Take breaks from sitting every 30-60 minutes\n\n3. **Sleep** 😴\n   • 7-9 hours of quality sleep each night\n   • Maintain a consistent sleep schedule\n   • Create a relaxing bedtime routine\n\n4. **Hydration** 💧\n   ${weight ? `• Drink at least ${waterGlasses} glasses of water daily` : '• Drink at least 8 glasses of water daily'}\n   • Start your day with a glass of water\n   • Monitor your urine color (pale yellow = well hydrated)\n\n5. **Mental Well-being** 🧘\n   • Practice stress management techniques\n   • Stay socially connected\n   • Take time for hobbies and relaxation`,

      calories: bmr
        ? `Here's a breakdown of your calorie numbers, ${name}:\n\n**BMR (Basal Metabolic Rate): ${bmr} kcal/day**\nThis is the energy your body needs at complete rest – just to keep your organs functioning, breathing, and maintaining body temperature.\n\n**TDEE (Total Daily Energy Expenditure): ${tdee} kcal/day**\nThis accounts for your activity level. It's your total daily calorie need.\n\n${goalCal ? `**Goal Calories: ${goalCal} kcal/day**\nBased on your goal of ${goalText(goal)}, this is your recommended daily intake.\n\n` : ''}**How these are calculated:**\n• BMR uses the Mifflin-St Jeor equation (the most accurate for most people)\n• TDEE = BMR × activity factor\n• Goal calories = TDEE adjusted for your specific goal\n\n**Remember:** These are estimates. Your actual needs may vary based on genetics, body composition, and other factors. Use them as a starting point and adjust based on your progress.`
        : `I'd love to help with your calorie information! Please complete your health profile first so I can calculate your personalized numbers.\n\n**What I can tell you:**\n• **BMR** (Basal Metabolic Rate) = calories needed at rest\n• **TDEE** (Total Daily Energy Expenditure) = BMR × activity factor\n• **Goal calories** = TDEE adjusted for weight loss/gain/maintenance`,

      immunity: `Here are some tips to support your immune system, ${name}:\n\n**Nutrition for immunity:**\n• **Vitamin C:** Citrus fruits, amla (Indian gooseberry), bell peppers, guava\n• **Vitamin D:** Sunlight exposure (15-20 min/day), fortified foods${foodPref !== 'veg' ? ', eggs, fatty fish' : ''}\n• **Zinc:** Pumpkin seeds, chickpeas, lentils${foodPref !== 'veg' ? ', meat' : ''}\n• **Probiotics:** Curd, buttermilk, fermented foods\n\n**Indian home remedies (supportive, not curative):**\n• Turmeric milk (haldi doodh)\n• Ginger and honey tea\n• Tulsi (holy basil) tea\n• Kadha (traditional herbal drink)\n\n**Lifestyle habits:**\n• Get adequate sleep (7-9 hours)\n• Exercise regularly\n• Manage stress levels\n• Wash hands frequently\n• Stay hydrated\n\n**Important:** If you have a fever lasting more than 3 days, persistent cough, or other concerning symptoms, please consult a doctor. Home remedies support but don't replace medical treatment.`,

      extreme_diet: `I appreciate your enthusiasm for reaching your goals, ${name}, but I can't recommend extreme or crash diets.\n\n**Why crash diets are harmful:**\n• They cause muscle loss along with fat loss\n• Your metabolism slows down significantly\n• Nutrient deficiencies can develop\n• They're unsustainable and often lead to rebound weight gain\n• They can affect your mental health and relationship with food\n\n**A safe approach:**\n• Aim for 0.25–0.5 kg per week (gradual, sustainable loss)\n• ${data?.gender === 'female' ? 'Never eat below 1,200 kcal/day' : 'Never eat below 1,500 kcal/day'}\n• Focus on nutritious, whole foods\n• Combine balanced eating with regular exercise\n\n${goalCal ? `Your recommended target is about ${goalCal} kcal/day – this creates a safe deficit while keeping you nourished.\n\n` : ''}I strongly recommend consulting a registered dietitian who can create a safe, personalized plan for you.`,

      thanks: `You're welcome, ${name}! 😊 I'm always here to help. Feel free to ask anything about health, nutrition, exercise, or wellness.\n\nRemember: Arogya provides general health education. For specific medical concerns, please consult a healthcare professional.`,

      help: `I'm Arogya, your personal health assistant! Here's what I can help you with:\n\n• **BMI & Health Metrics** – Understand your BMI, BMR, and calorie needs\n• **Nutrition & Diet** – Get meal suggestions based on your preferences\n• **Weight Management** – Tips for healthy weight loss or muscle gain\n• **Exercise & Fitness** – Workout ideas and activity recommendations\n• **Sleep** – Improve your sleep quality\n• **Stress Management** – Relaxation techniques and mental wellness\n• **Hydration** – Track and improve your water intake\n• **General Wellness** – Healthy lifestyle tips\n\nTry asking:\n• "What is my BMI?"\n• "What should I eat to lose weight?"\n• "How can I improve my sleep?"\n• "How can I maintain a healthy lifestyle?"\n\n⚠️ I'm not a doctor. For medical concerns, please consult a healthcare professional.`,

      fallback: `Thank you for your question, ${name}. While I might not have a specific answer for that, I'm here to help with general health topics like:\n\n• Diet and nutrition advice\n• Exercise and fitness tips\n• Sleep improvement\n• Stress management\n• Understanding health metrics (BMI, BMR, etc.)\n\nCould you rephrase your question or try asking about one of these topics?\n\n**Important:** If you have a specific medical concern, please consult a healthcare professional. Arogya provides general health education, not medical advice.`
    };

    return responses[intent] || responses.fallback;
  };

  /* ---------- Main process function ---------- */
  const processMessage = (userMsg) => {
    if (!userMsg || !userMsg.trim()) return null;

    // Check emergency first
    if (isEmergency(userMsg)) {
      return emergencyResponse();
    }

    // Get profile for personalization
    const data = getProfileData();

    // Match intent
    const intent = matchIntent(userMsg);

    // Get response
    const text = getResponse(intent, data);

    return { text, isEmergency: false };
  };

  /* ---------- Format response for display ---------- */
  const formatResponse = (text) => {
    // Convert markdown-like formatting to HTML
    let html = text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n\n/g, '</p><p>')
      .replace(/\n• /g, '<br>• ')
      .replace(/\n(\d+)\. /g, '<br>$1. ')
      .replace(/\n/g, '<br>');

    if (!html.startsWith('<div') && !html.startsWith('<p>')) {
      html = '<p>' + html + '</p>';
    }

    return html;
  };

  /* ---------- Public API ---------- */
  return {
    processMessage,
    formatResponse,
    isEmergency
  };
})();

