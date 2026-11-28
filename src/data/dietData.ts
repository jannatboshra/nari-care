import { FoodItem, BudgetTier, CyclePhase } from '../types';

export interface BudgetTierInfo {
  tier: BudgetTier;
  labelEn: string;
  labelBn: string;
  dailyRangeEn: string;
  dailyRangeBn: string;
  minBdt: number;
  maxBdt: number;
  descriptionEn: string;
  descriptionBn: string;
  color: string;
  badgeColor: string;
}

export const BUDGET_TIERS: Record<BudgetTier, BudgetTierInfo> = {
  low: {
    tier: 'low',
    labelEn: 'Low Budget',
    labelBn: 'স্বল্প বাজেট',
    dailyRangeEn: '৳100 – ৳150 / day',
    dailyRangeBn: '৳১০০ – ৳১৫০ / দিন',
    minBdt: 100,
    maxBdt: 150,
    descriptionEn: 'Affordable, locally grown staples like Kachu Shak, Lentils (Daal), Eggs, Bananas, and seasonal fish.',
    descriptionBn: 'দেশীয় সহজলভ্য পুষ্টিকর খাবার যেমন কচু শাক, মসুর ডাল, ডিম, দেশি কলা এবং সাধারণ দেশী মাছ।',
    color: 'from-emerald-500/10 to-teal-500/10 border-emerald-200 text-emerald-800',
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  medium: {
    tier: 'medium',
    labelEn: 'Medium Budget',
    labelBn: 'মাঝারি বাজেট',
    dailyRangeEn: '৳200 – ৳350 / day',
    dailyRangeBn: '৳২০০ – ৳৩৫০ / দিন',
    minBdt: 200,
    maxBdt: 350,
    descriptionEn: 'Balanced variety with Deshi Chicken, Pabda/Rui fish, Tok Doi (Curd), fresh salads, and seeds.',
    descriptionBn: 'সুষম পুষ্টি যেমন দেশি মুরগি, রুই বা পাবদা মাছ, টক দই, টাটকা সালাদ এবং কুমড়ার বীজ।',
    color: 'from-teal-500/10 to-cyan-500/10 border-teal-200 text-teal-800',
    badgeColor: 'bg-teal-50 text-teal-700 border-teal-200',
  },
  flexible: {
    tier: 'flexible',
    labelEn: 'Flexible Budget',
    labelBn: 'উদার বাজেট',
    dailyRangeEn: '৳400+ / day',
    dailyRangeBn: '৳৪০০+ / দিন',
    minBdt: 400,
    maxBdt: 600,
    descriptionEn: 'Premium variety with Marine/Freshwater fish (Ilish, Bhetki), Nuts, Chia seeds, Berries, and Dark Chocolate.',
    descriptionBn: 'ইলিশ ও ভেটকি মাছ, ড্রাই ফ্রুটস ও কাজুবাদাম, চিয়া সিড এবং উন্নত মানের ডার্ক চকলেট সমৃদ্ধ পুষ্টিকর ডায়েট।',
    color: 'from-purple-500/10 to-rose-500/10 border-purple-200 text-purple-800',
    badgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
  },
};

export const CYCLE_PHASE_NUTRITION_TIPS: Record<
  CyclePhase,
  {
    titleEn: string;
    titleBn: string;
    focusNutrientsEn: string[];
    focusNutrientsBn: string[];
    whyNeededEn: string;
    whyNeededBn: string;
    bestFoodsEn: string[];
    bestFoodsBn: string[];
    avoidEn: string[];
    avoidBn: string[];
  }
> = {
  menstrual: {
    titleEn: 'Menstrual Phase Nutrition (Days 1–5)',
    titleBn: 'মাসিক পর্বের পুষ্টি (দিন ১–৫)',
    focusNutrientsEn: ['Iron (লৌহ)', 'Vitamin C', 'Magnesium', 'Warm Fluids'],
    focusNutrientsBn: ['লৌহ (Iron)', 'ভিটামিন সি', 'ম্যাগনেসিয়াম', 'উষ্ণ তরল'],
    whyNeededEn: 'Blood loss depletes iron and red blood cells. Prostaglandins cause cramping that magnesium helps relax.',
    whyNeededBn: 'রক্তক্ষরণের ফলে শরীরে আয়রনের ঘাটতি দেখা দেয় এবং জরায়ুর সংকোচন শিথিল করতে ম্যাগনেসিয়াম অপরিহার্য।',
    bestFoodsEn: ['Kachu Shak (Taro greens)', 'Boiled eggs', 'Kalije (Liver)', 'Warm Lentil Soup (Daal)', 'Fresh Ginger tea'],
    bestFoodsBn: ['কচু শাক', 'সিদ্ধ ডিম', 'মুরগি বা খাসির কলিজা', 'ঘন মসুর ডাল', 'আদা চা'],
    avoidEn: ['Excess caffeine', 'Salty potato chips (worsens water retention)', 'Cold ice drinks'],
    avoidBn: ['অতিরিক্ত চা-কফি', 'অতিরিক্ত লবণাক্ত চিপস বা ফাস্টফুড', 'বরফ মেশানো ঠান্ডা পানীয়'],
  },
  follicular: {
    titleEn: 'Follicular Phase Nutrition (Days 6–13)',
    titleBn: 'ফলিকুলার পর্বের পুষ্টি (দিন ৬–১৩)',
    focusNutrientsEn: ['Lean Protein', 'Phytoestrogens', 'Zinc', 'B-Vitamins'],
    focusNutrientsBn: ['প্রোটিন', 'ফাইটোইস্ট্রোজেন', 'জিঙ্ক', 'ভিটামিন বি'],
    whyNeededEn: 'Estrogen rises as follicles develop in the ovaries. Protein and healthy gut flora support cellular vitality.',
    whyNeededBn: 'ওভারিতে ফলিকল বৃদ্ধির সাথে ইস্ট্রোজেন বাড়তে থাকে। শারীরিক শক্তি পুনরুদ্ধার ও হরমোন তৈরিতে প্রোটিন দরকার।',
    bestFoodsEn: ['Sprouted chickpeas (Chola)', 'Tok Doi (Yogurt)', 'Fresh seasonal fruits (Peype, Peyara)', 'Eggs', 'Fresh greens'],
    bestFoodsBn: ['অঙ্কুরিত বা সিদ্ধ ছোলা', 'টক দই', 'টাটকা পেঁপে বা পেয়ারা', 'ডিম', 'টাটকা মৌসুমি শাকসবজি'],
    avoidEn: ['High refined sugars that trigger insulin spikes', 'Heavy greasiness'],
    avoidBn: ['অতিরিক্ত মিষ্টি খাবার', 'ভারী তেল-চর্বিযুক্ত ভাজাপোড়া'],
  },
  ovulation: {
    titleEn: 'Ovulation Phase Nutrition (Days 14–17)',
    titleBn: 'ওভুলেশন বা উর্বর পর্বের পুষ্টি (দিন ১৪–১৭)',
    focusNutrientsEn: ['Antioxidants', 'Glutathione', 'Dietary Fiber', 'Omega-3'],
    focusNutrientsBn: ['অ্যান্টিঅক্সিডেন্ট', 'গ্লুটাথিয়ন', 'ডায়েটারি ফাইবার', 'ওমেগা-৩'],
    whyNeededEn: 'Estrogen peaks right before the egg releases. Dietary fiber helps the liver metabolize and excrete excess hormones smoothly.',
    whyNeededBn: 'ইস্ট্রোজেনের মাত্রা চূড়ায় পৌঁছায়। লিভার যেন অতিরিক্ত হরমোন সহজেই শরীর থেকে বের করতে পারে সেজন্য পর্যাপ্ত আঁশ দরকার।',
    bestFoodsEn: ['Cucumber & carrot salad with lemon', 'Seasonal amra/guava', 'Pumpkin seeds', 'Freshwater fish', 'Tomatoes'],
    bestFoodsBn: ['শসা-গাজর-লেবুর তাজা সালাদ', 'আমড়া বা পেয়ারা', 'মিষ্টি কুমড়ার বীজ', 'ছোট দেশি মাছ', 'টমেটো'],
    avoidEn: ['Constipating low-fiber processed flours', 'Alcoholic / artificial beverages'],
    avoidBn: ['আঁশহীন ময়দার খাবার', 'কৃত্রিম কোমল পানীয় ও সোডা'],
  },
  luteal: {
    titleEn: 'Luteal Phase Nutrition (Days 18–28)',
    titleBn: 'লুটিয়াল পর্বের পুষ্টি (দিন ১৮–২৮)',
    focusNutrientsEn: ['Magnesium', 'Vitamin B6', 'Complex Carbohydrates', 'Serotonin precursors'],
    focusNutrientsBn: ['ম্যাগনেসিয়াম', 'ভিটামিন বি৬', 'ধীরগতির কার্বোহাইড্রেট', 'সেরোটোনিন'],
    whyNeededEn: 'Progesterone rises then drops if pregnancy does not occur, often triggering PMS mood swings, bloating, and sweet cravings.',
    whyNeededBn: 'প্রজেস্টেরন হরমোনের পরিবর্তনের কারণে মেজাজ খিটখিটে হওয়া, মিষ্টির প্রতি তীব্র আকর্ষণ ও পেট ফোলা ভাব দেখা দেয়।',
    bestFoodsEn: ['Misti Aloo (Sweet potato)', 'Ripe Bananas (Sagar/Sabri)', 'Peanuts / Badam', 'Lal Chal (Brown rice)', 'Gur with warm milk'],
    bestFoodsBn: ['মিষ্টি আলু', 'পাকা সাগর বা সবরি কলা', 'চিনাবাদাম', 'লাল চালের ভাত', 'কুসুম গরম দুধে সামান্য খাঁটি গুড়'],
    avoidEn: ['Refined white sugar (worsens emotional crashes)', 'Excessive salt (causes swollen fingers & bloating)'],
    avoidBn: ['সাদা চিনিযুক্ত মিষ্টি (মেজাজের ওঠানামা বাড়ায়)', 'অতিরিক্ত কাঁচা লবণ (পানি জমিয়ে শরীর ভারি করে)'],
  },
};

export const BANGLADESHI_FOODS: FoodItem[] = [
  // --- BREAKFAST ---
  {
    id: 'bf-low-1',
    nameEn: 'Attar Roti with Egg Bhaji & Thick Daal',
    nameBn: 'লাল আটার রুটি, ডিম ভাজি ও ঘন ডাল',
    category: 'breakfast',
    cyclePhases: ['menstrual', 'follicular', 'luteal'],
    budgetTier: 'low',
    estimatedPriceBdt: 30,
    emoji: '🍳',
    caloriesApprox: 320,
    nutritionHighlights: {
      en: '14g Protein, Iron, B-complex, Complex Carbs',
      bn: '১৪ গ্রাম প্রোটিন, আয়রন ও ভিটামিন বি-কমপ্লেক্স',
    },
    preparationTip: {
      en: 'Use whole wheat flour (লাল আটা) without oil for rotis, and sauté eggs with green chili and onions.',
      bn: 'লাল আটার শুকনো রুটি বানান এবং কাঁচামরিচ-পেঁয়াজ দিয়ে সামান্য তেলে ডিম ভেজে নিন।',
    },
    benefits: {
      en: 'Keeps morning blood sugar stable while providing heme-iron and choline from the egg.',
      bn: 'রক্তে চিনির মাত্রা ঠিক রাখে এবং ডিম থেকে প্রয়োজনীয় কোলিন ও আয়রন যোগায়।',
    },
  },
  {
    id: 'bf-low-2',
    nameEn: 'Panta Bhat with Boiled Egg, Lemon & Green Chili',
    nameBn: 'পান্তা ভাত, সিদ্ধ ডিম, লেবু ও কাঁচামরিচ',
    category: 'breakfast',
    cyclePhases: ['follicular', 'ovulation'],
    budgetTier: 'low',
    estimatedPriceBdt: 25,
    emoji: '🍚',
    caloriesApprox: 290,
    nutritionHighlights: {
      en: 'Probiotics, Bioavailable Iron, Vitamin C, Electrolytes',
      bn: 'প্রোবায়োটিক, সহজে শোষণযোগ্য আয়রন ও ভিটামিন সি',
    },
    preparationTip: {
      en: 'Fermented cooked rice overnight with filtered water. Squeeze fresh lemon juice before eating.',
      bn: 'পরিষ্কার পানিতে সারারাত ভাত ভিজিয়ে রাখুন। খাওয়ার সময় প্রচুর লেবুর রস ও কাঁচামরিচ নিন।',
    },
    benefits: {
      en: 'Traditional fermented panta bhat increases bioavailable iron by over 300% and nourishes the gut microbiome.',
      bn: 'গবেষণায় দেখা গেছে পান্তা ভাতে আয়রনের কার্যকারিতা বহুগুণ বৃদ্ধি পায় এবং পেটের স্বাস্থ্য ভালো রাখে।',
    },
  },
  {
    id: 'bf-med-1',
    nameEn: 'Sprouted Chickpeas (Chola), Boiled Egg & Banana',
    nameBn: 'সিদ্ধ বা অঙ্কুরিত ছোলা, সিদ্ধ ডিম ও সবরি কলা',
    category: 'breakfast',
    cyclePhases: ['follicular', 'ovulation', 'luteal'],
    budgetTier: 'medium',
    estimatedPriceBdt: 55,
    emoji: '🥗',
    caloriesApprox: 380,
    nutritionHighlights: {
      en: '18g Protein, High Fiber, Potassium, Folate',
      bn: '১৮ গ্রাম প্রোটিন, উচ্চ আঁশ, পটাশিয়াম ও ফোলেট',
    },
    preparationTip: {
      en: 'Toss boiled chickpeas with diced tomato, cucumber, cilantro, lemon juice, and a pinch of rock salt.',
      bn: 'সিদ্ধ ছোলার সাথে শসা, টমেটো, ধনেপাতা, লেবুর রস ও সামান্য বিট লবণ মিশিয়ে পুষ্টিকর চাট তৈরি করুন।',
    },
    benefits: {
      en: 'Slow-burning carbs eliminate mid-morning brain fog and cravings while banana potassium eases fluid retention.',
      bn: 'দীর্ঘক্ষণ শরীরে শক্তি যোগায় এবং কলার পটাশিয়াম শরীর ফোলা ভাব রোধ করে।',
    },
  },
  {
    id: 'bf-med-2',
    nameEn: 'Vegetable Mixed Khichuri with Omelette',
    nameBn: 'সবজি মিশ্রিত পাতলা খিচুড়ি ও ডিমের ওমলেট',
    category: 'breakfast',
    cyclePhases: ['menstrual', 'luteal'],
    budgetTier: 'medium',
    estimatedPriceBdt: 65,
    emoji: '🍲',
    caloriesApprox: 420,
    nutritionHighlights: {
      en: 'Complete Amino Acids, Vitamin A, Iron, Zinc',
      bn: 'সম্পূর্ণ অ্যামিনো এসিড, ভিটামিন এ, আয়রন ও জিঙ্ক',
    },
    preparationTip: {
      en: 'Combine Moong/Masoor daal with rice, pumpkin (মিষ্টি কুমড়া), spinach, and mild turmeric-ginger paste.',
      bn: 'মুগ বা মসুর ডাল, মিষ্টি কুমড়া ও শাক দিয়ে আদা-হলুদ বাটায় নরম খিচুড়ি রান্না করুন।',
    },
    benefits: {
      en: 'Extremely easy to digest on heavy bleed days, warming the digestive tract and soothing pelvic cramps.',
      bn: 'মাসিকের দিনে সহজে হজম হয় এবং পেটকে আরামদায়ক উষ্ণতা প্রদান করে।',
    },
  },
  {
    id: 'bf-flex-1',
    nameEn: 'Oats & Tok Doi Bowl with Chia Seeds & Honey',
    nameBn: 'ওটস, টক দই, চিয়া সিড, মধু ও পাকা পেঁপের বোল',
    category: 'breakfast',
    cyclePhases: ['follicular', 'ovulation', 'luteal'],
    budgetTier: 'flexible',
    estimatedPriceBdt: 110,
    emoji: '🥣',
    caloriesApprox: 390,
    nutritionHighlights: {
      en: 'Omega-3, Active Probiotics, Beta-glucan Fiber, Calcium',
      bn: 'ওমেগা-৩, প্রোবায়োটিক, বিটা-গ্লুকান আঁশ ও ক্যালসিয়াম',
    },
    preparationTip: {
      en: 'Soak rolled oats with creamy unsweetened Tok Doi, chia seeds, pure honey, and fresh diced papaya or bananas.',
      bn: 'টক দইয়ের সাথে ওটস ও চিয়া সিড ভিজিয়ে রাখুন। ওপরে খাঁটি মধু ও টুকরো পেঁপে ছড়িয়ে দিন।',
    },
    benefits: {
      en: 'Rich in omega-3 and prebiotics to reduce systemic inflammation and support smooth ovulation.',
      bn: 'দেহের অভ্যন্তরীণ প্রদাহ কমায় এবং হরমোনের স্বাভাবিক প্রবাহ বজায় রাখতে চমৎকার কাজ করে।',
    },
  },
  {
    id: 'bf-flex-2',
    nameEn: 'Attar Parata with Chicken Liver (কলিজা ভুনা)',
    nameBn: 'লাল আটার পরোটা ও দেশি মুরগির কলিজা ভুনা',
    category: 'breakfast',
    cyclePhases: ['menstrual'],
    budgetTier: 'flexible',
    estimatedPriceBdt: 125,
    emoji: '🥘',
    caloriesApprox: 450,
    nutritionHighlights: {
      en: 'High Heme-Iron, Vitamin B12, Vitamin A, Protein',
      bn: 'উচ্চ মাত্রার হিম-আয়রন, ভিটামিন বি১২ ও ভিটামিন এ',
    },
    preparationTip: {
      en: 'Cook fresh liver with mild spices, garlic, ginger, and extra onions. Squeeze fresh lemon over liver before serving.',
      bn: 'টাটকা কলিজা আদা-রসুন ও বেশি পেঁয়াজে রান্না করুন। খাওয়ার আগে লেবুর রস দিয়ে নিন যাতে আয়রন দ্রুত শোষিত হয়।',
    },
    benefits: {
      en: 'Chicken liver is the ultimate iron superfood, rapidly replenishing hemoglobin lost during heavy menstrual flow.',
      bn: 'কলিজা রক্তের হিমোগ্লোবিন পুনরুদ্ধারে সবচেয়ে দ্রুত ও কার্যকর দেশীয় খাদ্য।',
    },
  },

  // --- LUNCH ---
  {
    id: 'lu-low-1',
    nameEn: 'Bhaat with Kachu Shak Bhaji, Thick Daal & Tilapia',
    nameBn: 'ভাত, কচু শাক ভাজি, ঘন মসুর ডাল ও তেলাপিয়া মাছ',
    category: 'lunch',
    cyclePhases: ['menstrual', 'luteal'],
    budgetTier: 'low',
    estimatedPriceBdt: 55,
    emoji: '🐟',
    caloriesApprox: 520,
    nutritionHighlights: {
      en: 'Natural Iron, Calcium, Lean Fish Protein, Vitamin A',
      bn: 'প্রাকৃতিক আয়রন, ক্যালসিয়াম, মাছের প্রোটিন ও ভিটামিন এ',
    },
    preparationTip: {
      en: 'Sauté Kachu Shak with garlic, green chilies, and a squeeze of lemon or tetul to prevent throat tickle and maximize iron uptake.',
      bn: 'কচু শাকে রসুন ও কাঁচামরিচ ফোড়ন দিন। গলা চুলকানো রোধে ও আয়রন শোষণে সামান্য লেবু দিন।',
    },
    benefits: {
      en: 'Kachu Shak has more iron than spinach at a fraction of the cost, reversing fatigue and dizziness.',
      bn: 'কচু শাকে প্রচুর আয়রন থাকে যা অত্যন্ত কম খরচে ক্লান্তি ও দুর্বলতা দূর করে।',
    },
  },
  {
    id: 'lu-low-2',
    nameEn: 'Lal Bhaat with Palong Shak & Dim Bhuna',
    nameBn: 'লাল চালের ভাত, পালং শাক ভাজি ও ডিম ভুনা',
    category: 'lunch',
    cyclePhases: ['follicular', 'menstrual'],
    budgetTier: 'low',
    estimatedPriceBdt: 50,
    emoji: '🥚',
    caloriesApprox: 480,
    nutritionHighlights: {
      en: 'Folate, Magnesium, Bioavailable Zinc, Lutein',
      bn: 'ফোলেট, ম্যাগনেসিয়াম, জিঙ্ক ও লুটেইন',
    },
    preparationTip: {
      en: 'Lightly steam Palong Shak to preserve heat-sensitive folate and vitamins.',
      bn: 'পালং শাক অতিরিক্ত সেদ্ধ না করে হালকা ভাপে রান্না করুন যাতে পুষ্টিগুণ অটুট থাকে।',
    },
    benefits: {
      en: 'Folate supports cell regeneration and egg development during the early follicular window.',
      bn: 'শরীরের নতুন কোষ গঠনে ও ফলিকল বিকাশে সহায়তা করে।',
    },
  },
  {
    id: 'lu-med-1',
    nameEn: 'Bhaat with Rui Macher Jhol, Lal Shak & Salad',
    nameBn: 'ভাত, তাজা রুই মাছের পাতলা ঝোল, লাল শাক ও শসার সালাদ',
    category: 'lunch',
    cyclePhases: ['follicular', 'ovulation', 'luteal'],
    budgetTier: 'medium',
    estimatedPriceBdt: 110,
    emoji: '🍲',
    caloriesApprox: 540,
    nutritionHighlights: {
      en: 'Omega-3 Fatty Acids, High Iron, Vitamin C, Hydration',
      bn: 'ওমেগা-৩ ফ্যাটি এসিড, আয়রন, ভিটামিন সি ও আঁশ',
    },
    preparationTip: {
      en: 'Cook fresh Rui fish with raw papaya, potatoes, and mild cumin-coriander broth.',
      bn: 'কাঁচা পেঁপে ও আলু দিয়ে রুই মাছের হালকা জিরার ঝোল রান্না করুন। সাথে তাজা লাল শাক রাখুন।',
    },
    benefits: {
      en: 'Omega-3 fatty acids lower ovarian inflammation, while cucumber salad hydrates the pelvic floor.',
      bn: 'মাছের তেল জরায়ুর প্রদাহ রোধ করে এবং সালাদ শরীর আর্দ্র রাখে।',
    },
  },
  {
    id: 'lu-med-2',
    nameEn: 'Pabda Fish with Mixed Vegetable Charchari & Daal',
    nameBn: 'পাবদা মাছের ঝোল, পাঁচমিশালি সবজি চর্চরি ও মুগ ডাল',
    category: 'lunch',
    cyclePhases: ['ovulation', 'menstrual'],
    budgetTier: 'medium',
    estimatedPriceBdt: 120,
    emoji: '🍛',
    caloriesApprox: 510,
    nutritionHighlights: {
      en: 'High Zinc, Phosphorus, Soluble Fiber, Lean Protein',
      bn: 'উচ্চমাত্রার জিঙ্ক, ফসফরাস, দ্রবণীয় আঁশ ও প্রোটিন',
    },
    preparationTip: {
      en: 'Use colorful local vegetables: potol, shim, carrot, and eggplant for maximum antioxidant variety.',
      bn: 'পটল, শিম, গাজর ও বেগুন দিয়ে পাঁচমিশালি তরকারি রান্না করুন।',
    },
    benefits: {
      en: 'Zinc supports optimal hormonal synthesis and progesterone receptor sensitivity.',
      bn: 'জিঙ্ক শরীরের হরমোন তৈরিতে এবং প্রজনন স্বাস্থ্য অটুট রাখতে জরুরি।',
    },
  },
  {
    id: 'lu-flex-1',
    nameEn: 'Lal Bhaat with Shorshe Ilish & Steamed Vegetables',
    nameBn: 'লাল চালের ভাত, ইলিশ মাছের সর্ষে ঝোল ও ভাপা সবজি',
    category: 'lunch',
    cyclePhases: ['menstrual', 'luteal'],
    budgetTier: 'flexible',
    estimatedPriceBdt: 220,
    emoji: '🐟',
    caloriesApprox: 580,
    nutritionHighlights: {
      en: 'Supreme Omega-3 (EPA/DHA), Magnesium, Vitamin D, Selenium',
      bn: 'সর্বোচ্চ ওমেগা-৩ (ইপিএ/ডিএইচএ), ম্যাগনেসিয়াম ও ভিটামিন ডি',
    },
    preparationTip: {
      en: 'Lightly steam Hilsa fish in mustard paste (সরিষা বাটা) without over-frying to preserve delicate omega oils.',
      bn: 'ইলিশ মাছ কড়া করে না ভেজে হালকা সরিষা বাটায় ভাপে রান্না করুন যাতে তেল নষ্ট না হয়।',
    },
    benefits: {
      en: 'The rich omega-3 content in Hilsa dramatically curtails prostaglandin-mediated menstrual cramps.',
      bn: 'ইলিশের প্রাকৃতিক ওমেগা-৩ মাসিকের ব্যথাসৃষ্টিকারী প্রোস্টাগ্ল্যান্ডিন কার্যকরভাবে নিয়ন্ত্রণ করে।',
    },
  },
  {
    id: 'lu-flex-2',
    nameEn: 'Deshi Murgir Jhol with Brown Rice, Daal & Avocado Salad',
    nameBn: 'দেশি মুরগির পাতলা ঝোল, লাল চালের ভাত, ঘন ডাল ও সালাদ',
    category: 'lunch',
    cyclePhases: ['follicular', 'ovulation', 'luteal'],
    budgetTier: 'flexible',
    estimatedPriceBdt: 190,
    emoji: '🍗',
    caloriesApprox: 560,
    nutritionHighlights: {
      en: 'Clean Protein, Healthy Monounsaturated Fats, Iron, B6',
      bn: 'উন্নত মানের প্রোটিন, ভালো ফ্যাট, আয়রন ও ভিটামিন বি৬',
    },
    preparationTip: {
      en: 'Simmer country chicken with ginger, cardamom, and cinnamon for a light, restorative broth.',
      bn: 'আদা ও গরম মশলা দিয়ে দেশি মুরগির পাতলা সুস্বাদু ঝোল রান্না করুন।',
    },
    benefits: {
      en: 'Provides complete collagen and amino acids to support uterine wall rebuilding after bleeding.',
      bn: 'রক্তক্ষরণের পর জরায়ুর টিস্যু পুনর্গঠনে সম্পূর্ণ অ্যামিনো এসিড ও কোলাজেন সরবরাহ করে।',
    },
  },

  // --- AFTERNOON SNACK ---
  {
    id: 'sn-low-1',
    nameEn: 'Roasted Peanuts (চিনাবাদাম) & 1 Sabri Banana',
    nameBn: 'মুচমুচে ভাজা চিনাবাদাম ও ১টি পাকা সবরি কলা',
    category: 'snacks',
    cyclePhases: ['luteal', 'menstrual'],
    budgetTier: 'low',
    estimatedPriceBdt: 20,
    emoji: '🥜',
    caloriesApprox: 210,
    nutritionHighlights: {
      en: 'Magnesium, Tryptophan, Potassium, Vitamin B6',
      bn: 'ম্যাগনেসিয়াম, ট্রিপটোফ্যান, পটাশিয়াম ও ভিটামিন বি৬',
    },
    preparationTip: {
      en: 'Choose unsalted dry roasted peanuts and pair with a naturally sweet ripe banana.',
      bn: 'লবণ ছাড়া শুকনো ভাজা দেশি চিনাবাদাম খান। সাথে একটি টাটকা মিষ্টি সবরি কলা নিন।',
    },
    benefits: {
      en: 'Natural mood stabilizer: Tryptophan from peanuts converts to serotonin, halting afternoon PMS mood dips.',
      bn: 'চিনাবাদামের ট্রিপটোফ্যান মেজাজ ভালো রাখে এবং মিষ্টি খাওয়ার তীব্র ইচ্ছা দমন করে।',
    },
  },
  {
    id: 'sn-low-2',
    nameEn: 'Boiled Chola Chaat with Cucumber, Lemon & Chili',
    nameBn: 'সিদ্ধ ছোলা চাট, শসা, লেবু ও কাঁচামরিচ',
    category: 'snacks',
    cyclePhases: ['follicular', 'ovulation'],
    budgetTier: 'low',
    estimatedPriceBdt: 15,
    emoji: '🥗',
    caloriesApprox: 180,
    nutritionHighlights: {
      en: 'Dietary Fiber, Plant Protein, Vitamin C, Low Glycemic',
      bn: 'ডায়েটারি ফাইবার, উদ্ভিজ্জ প্রোটিন ও ভিটামিন সি',
    },
    preparationTip: {
      en: 'Keep boiled chickpeas stored in the fridge. Toss with lemon, cucumber, and cilantro whenever hungry.',
      bn: 'ছোলা সিদ্ধ করে ফ্রিজে রাখুন। খাওয়ার সময় লেবুর রস ও শসা কুচি মিশিয়ে নিন।',
    },
    benefits: {
      en: 'High fiber binds to intestinal toxins and promotes smooth digestion.',
      bn: 'উচ্চমাত্রার আঁশ অন্ত্রের ক্ষতিকর উপাদান দূর করে ও পেট পরিষ্কার রাখে।',
    },
  },
  {
    id: 'sn-med-1',
    nameEn: 'Tok Doi (Curd) with Pure Khejur Gur (Date Jaggery)',
    nameBn: 'টক দই ও খাঁটি খেজুরের গুড়',
    category: 'snacks',
    cyclePhases: ['follicular', 'luteal', 'menstrual'],
    budgetTier: 'medium',
    estimatedPriceBdt: 45,
    emoji: '🥣',
    caloriesApprox: 220,
    nutritionHighlights: {
      en: 'Live Probiotics, Calcium, Natural Iron, Digestive Enzymes',
      bn: 'জীবন্ত প্রোবায়োটিক, ক্যালসিয়াম, প্রাকৃতিক আয়রন',
    },
    preparationTip: {
      en: 'Take half a cup of fresh unflavored curd and stir in 1 teaspoon of natural date molasses (নলেন গুড়).',
      bn: 'আধা কাপ টাটকা টক দইয়ে এক চা-চামচ খাঁটি খেজুরের গুড় ভালোভাবে ফেটিয়ে নিন।',
    },
    benefits: {
      en: 'Rebalances vaginal and gut microflora, preventing yeast infections often triggered before menstruation.',
      bn: 'মাসিকের আগে মেয়েদের যোনিপথ ও অন্ত্রের উপকারী ব্যাকটেরিয়ার ভারসাম্য রক্ষা করে।',
    },
  },
  {
    id: 'sn-med-2',
    nameEn: 'Fresh Daab (Green Coconut Water) & Guava (পেয়ারা)',
    nameBn: 'তাজা ডাবের পানি ও দেশি পেয়ারা',
    category: 'snacks',
    cyclePhases: ['ovulation', 'menstrual'],
    budgetTier: 'medium',
    estimatedPriceBdt: 55,
    emoji: '🥥',
    caloriesApprox: 160,
    nutritionHighlights: {
      en: 'Potassium, Natural Electrolytes, 200mg Vitamin C',
      bn: 'পটাশিয়াম, প্রাকৃতিক ইলেকট্রোলাইট ও প্রচুর ভিটামিন সি',
    },
    preparationTip: {
      en: 'Drink the pure coconut water and eat seasonal fresh guava with skin intact.',
      bn: 'টাটকা ডাবের পানি পান করুন এবং খোসাসহ পেয়ারা খান।',
    },
    benefits: {
      en: 'Guava has 4 times more vitamin C than oranges, supercharging dietary iron absorption.',
      bn: 'পেয়ারায় কমলার চেয়ে ৪ গুণ বেশি ভিটামিন সি থাকে যা রক্তের আয়রন দ্রুত শোষণ করায়।',
    },
  },
  {
    id: 'sn-flex-1',
    nameEn: 'Mixed Nuts (Almonds, Walnuts) with 70% Dark Chocolate',
    nameBn: 'কাঠবাদাম, আখরোট ও ডার্ক চকলেটের টুকরো',
    category: 'snacks',
    cyclePhases: ['luteal', 'menstrual'],
    budgetTier: 'flexible',
    estimatedPriceBdt: 95,
    emoji: '🍫',
    caloriesApprox: 260,
    nutritionHighlights: {
      en: 'Magnesium, Polyphenols, Omega-3, Endorphins',
      bn: 'ম্যাগনেসিয়াম, পলিফেনল, ওমেগা-৩ ও এন্ডোরফিন',
    },
    preparationTip: {
      en: 'Pair 8–10 soaked almonds with 1-2 small squares of 70%+ dark cocoa chocolate.',
      bn: '৮-১০টি ভিজিয়ে খোসা ছাড়ানো কাঠবাদামের সাথে এক টুকরো ডার্ক চকলেট খান।',
    },
    benefits: {
      en: 'Clinically proven to elevate endorphins, blunt pain perception, and eliminate chocolate PMS binges.',
      bn: 'মস্তিষ্কে আনন্দের হরমোন বৃদ্ধি করে এবং মাসিকের তীব্র ব্যথা সহ্য করার অনুভূতি যোগায়।',
    },
  },
  {
    id: 'sn-flex-2',
    nameEn: 'Fresh Papaya & Banana Milk Smoothie with Chia Seeds',
    nameBn: 'পাকা পেঁপে, কলা ও চিয়া সিডের দুধ স্মুদি',
    category: 'snacks',
    cyclePhases: ['follicular', 'ovulation'],
    budgetTier: 'flexible',
    estimatedPriceBdt: 85,
    emoji: '🥤',
    caloriesApprox: 240,
    nutritionHighlights: {
      en: 'Papain Digestive Enzyme, Soluble Fiber, Calcium, Vitamin A',
      bn: 'প্যাপাইন এনজাইম, দ্রবণীয় আঁশ, ক্যালসিয়াম ও ভিটামিন এ',
    },
    preparationTip: {
      en: 'Blend fresh ripe papaya with 1 small banana, milk (or almond milk), and pre-soaked chia seeds.',
      bn: 'পাকা পেঁপে, ছোট কলা ও দুধ একসাথে ব্লেন্ড করে ওপর দিয়ে ভেজানো চিয়া সিড দিন।',
    },
    benefits: {
      en: 'Papain enzyme soothes gastrointestinal distress and bloating while fueling sustained afternoon energy.',
      bn: 'হজমের অস্বস্তি ও গ্যাস কমায় এবং কর্মক্ষমতা বজায় রাখে।',
    },
  },

  // --- DINNER ---
  {
    id: 'dn-low-1',
    nameEn: 'Attar Roti with Boiled Egg & Lau-Shak (Bottle Gourd)',
    nameBn: 'লাল আটার রুটি, সিদ্ধ ডিম ও লাউ শাকের চচ্চড়ি',
    category: 'dinner',
    cyclePhases: ['menstrual', 'luteal'],
    budgetTier: 'low',
    estimatedPriceBdt: 35,
    emoji: '🫓',
    caloriesApprox: 340,
    nutritionHighlights: {
      en: 'High Fiber, Bioavailable Protein, Low Sodium, Hydrating',
      bn: 'উচ্চ আঁশ, সহজে হজমযোগ্য প্রোটিন ও কম সোডিয়াম',
    },
    preparationTip: {
      en: 'Cook fresh Lau Shak with mild green chilies and garlic for a light dinner.',
      bn: 'রসুন ও সামান্য কাঁচামরিচ দিয়ে হালকা করে লাউ শাক রান্না করুন। রাতের জন্য খুবই হালকা খাবার।',
    },
    benefits: {
      en: 'Very light on the stomach before sleep, avoiding reflux while supplying continuous overnight protein.',
      bn: 'ঘুমানোর আগে পেট ভারি করে না এবং রাতে এসিডিটির সমস্যা হতে দেয় না।',
    },
  },
  {
    id: 'dn-low-2',
    nameEn: 'Light Khichuri with Begun Bhaji & Lemon',
    nameBn: 'পাতলা ডাল-চাল খিচুড়ি, বেগুন ভাজা ও লেবু',
    category: 'dinner',
    cyclePhases: ['menstrual', 'follicular'],
    budgetTier: 'low',
    estimatedPriceBdt: 35,
    emoji: '🍲',
    caloriesApprox: 370,
    nutritionHighlights: {
      en: 'Easily Assimilated Plant Protein, Complex Carbs, Zinc',
      bn: 'সহজপাচ্য উদ্ভিজ্জ প্রোটিন, শর্করা ও জিঙ্ক',
    },
    preparationTip: {
      en: 'Cook yellow Moong daal with rice in a soft porridge-like consistency with a pinch of turmeric and ginger.',
      bn: 'মুগ ডাল ও আতপ/ভাতের চাল দিয়ে সামান্য আদা-হলুদে নরম জাউ বা পাতলা খিচুড়ি রাঁধুন।',
    },
    benefits: {
      en: 'Comforting bedtime meal that prevents nighttime hunger pangs and cramps.',
      bn: 'রাতে ঘুমের মধ্যে ব্যথায় ঘুম ভেঙে যাওয়া বা পেট ফাঁপার অস্বস্তি রোধ করে।',
    },
  },
  {
    id: 'dn-med-1',
    nameEn: 'Roti with Deshi Murgir Patla Jhol & Shobji',
    nameBn: 'হাতে গড়া রুটি, দেশি মুরগির পাতলা ঝোল ও সবজি',
    category: 'dinner',
    cyclePhases: ['follicular', 'ovulation', 'luteal'],
    budgetTier: 'medium',
    estimatedPriceBdt: 85,
    emoji: '🥘',
    caloriesApprox: 410,
    nutritionHighlights: {
      en: 'Lean Protein, Amino Acid Recovery, B6, Potassium',
      bn: 'লিন প্রোটিন, ভিটামিন বি৬, পটাশিয়াম ও অ্যামিনো এসিড',
    },
    preparationTip: {
      en: 'Make a ginger-based light chicken soup with whole spices and serve with 2 warm rotis.',
      bn: 'আদা ও গোটা গরম মশলা দিয়ে দেশি মুরগির হালকা স্যুপের মতো ঝোল রান্না করুন।',
    },
    benefits: {
      en: 'Promotes deep restorative sleep and muscle recovery without causing heavy indigestion.',
      bn: 'পেশির জড়তা কাটিয়ে রাতে গভীর ও প্রশান্তিময় ঘুমে সাহায্য করে।',
    },
  },
  {
    id: 'dn-med-2',
    nameEn: 'Lal Bhaat with Choto Macher Charchari (মলা-ঢেলা) & Daal',
    nameBn: 'লাল চালের ভাত, ছোট মাছের (মলা/ঢেলা) চচ্চড়ি ও মসুর ডাল',
    category: 'dinner',
    cyclePhases: ['menstrual', 'luteal'],
    budgetTier: 'medium',
    estimatedPriceBdt: 90,
    emoji: '🐟',
    caloriesApprox: 440,
    nutritionHighlights: {
      en: 'High Calcium, Natural Vitamin D, Phosphorus, Eye Health',
      bn: 'প্রচুর ক্যালসিয়াম, ভিটামিন ডি, ফসফরাস ও দৃষ্টিশক্তির পুষ্টি',
    },
    preparationTip: {
      en: 'Cook small freshwater fish whole (with bones) with tomatoes, green chilies, and onions.',
      bn: 'মলা বা ঢেলা মাছ কাঁটাসহ টমেটো ও পেঁয়াজে হালকা মাখা মাখা করে চচ্চড়ি করুন।',
    },
    benefits: {
      en: 'Eating small fish with bones provides massive amounts of absorbable calcium to stop muscle spasms.',
      bn: 'কাঁটাসহ ছোট মাছ প্রচুর ক্যালসিয়াম যোগায় যা জরায়ুর খিঁচুনি দূর করতে জাদুকরী ভূমিকা রাখে।',
    },
  },
  {
    id: 'dn-flex-1',
    nameEn: 'Grilled Bhetki/Salmon Fillet with Stir-Fried Greens',
    nameBn: 'ভেটকি মাছের হালকা ফ্রাই, ভাজা রঙিন শাকসবজি ও রুটি',
    category: 'dinner',
    cyclePhases: ['menstrual', 'ovulation', 'luteal'],
    budgetTier: 'flexible',
    estimatedPriceBdt: 160,
    emoji: '🍽️',
    caloriesApprox: 460,
    nutritionHighlights: {
      en: 'Premium Marine Omega-3, Clean Protein, Zero Heavy Starches',
      bn: 'উন্নত ওমেগা-৩, বিশুদ্ধ প্রোটিন ও পুষ্টিকর অ্যান্টিঅক্সিডেন্ট',
    },
    preparationTip: {
      en: 'Pan-sear fresh Bhetki fish with black pepper, garlic, and extra virgin mustard or olive oil.',
      bn: 'রসুন ও গোলমরিচ মাখিয়ে সামান্য অলিভ অয়েল বা খাঁটি সরিষার তেলে মাছের ফিলে সেঁকে নিন।',
    },
    benefits: {
      en: 'Virtually zero bloat and maximum cell-membrane renewal during nocturnal recovery.',
      bn: 'রাতের বেলা পেট ফাঁপার আশঙ্কা থাকে না এবং কোষগুলো দ্রুত সুস্থ হয়।',
    },
  },
  {
    id: 'dn-flex-2',
    nameEn: 'Deshi Chicken Breast with Steamed Sweet Potato & Daal',
    nameBn: 'চিকেন ব্রেস্ট স্যুপ, সিদ্ধ মিষ্টি আলু ও ঘন ডাল',
    category: 'dinner',
    cyclePhases: ['follicular', 'luteal'],
    budgetTier: 'flexible',
    estimatedPriceBdt: 150,
    emoji: '🍠',
    caloriesApprox: 430,
    nutritionHighlights: {
      en: 'Beta-carotene, Complex Fiber, Lean Protein, Potassium',
      bn: 'বিটা-ক্যারোটিন, জটিল আঁশ, লিন প্রোটিন ও পটাশিয়াম',
    },
    preparationTip: {
      en: 'Boil or bake sweet potato (মিষ্টি আলু) instead of white potatoes and serve with mild chicken broth.',
      bn: 'সাধারণ আলুর বদলে পুষ্টিকর মিষ্টি আলু সেদ্ধ করুন এবং হালকা চিকেন স্যুপের সাথে খান।',
    },
    benefits: {
      en: 'Sweet potatoes stabilize evening blood glucose and boost progesterone synthesizing enzymes.',
      bn: 'রক্তের গ্লুকোজ স্বাভাবিক রাখে এবং লুটিয়াল পর্বে প্রজেস্টেরন হরমোন নিয়ন্ত্রণে সাহায্য করে।',
    },
  },
];

export interface PantryIngredient {
  id: string;
  labelEn: string;
  labelBn: string;
  emoji: string;
  role: 'carb' | 'protein' | 'iron_veg' | 'fruit_snack' | 'dairy_fat';
}

export const PANTRY_INGREDIENTS: PantryIngredient[] = [
  { id: 'rice', labelEn: 'Rice', labelBn: 'চাল / ভাত', emoji: '🍚', role: 'carb' },
  { id: 'atta', labelEn: 'Atta (Wheat)', labelBn: 'লাল আটা', emoji: '🫓', role: 'carb' },
  { id: 'daal', labelEn: 'Lentils (Daal)', labelBn: 'মসুর ডাল', emoji: '🥣', role: 'protein' },
  { id: 'egg', labelEn: 'Eggs', labelBn: 'ডিম', emoji: '🥚', role: 'protein' },
  { id: 'fish', labelEn: 'Fish', labelBn: 'মাছ', emoji: '🐟', role: 'protein' },
  { id: 'chicken', labelEn: 'Chicken', labelBn: 'মুরগি', emoji: '🍗', role: 'protein' },
  { id: 'shak', labelEn: 'Leafy Greens (Shak)', labelBn: 'কচু / লাল / পালং শাক', emoji: '🥬', role: 'iron_veg' },
  { id: 'potato', labelEn: 'Potato / Sweet Potato', labelBn: 'আলু / মিষ্টি আলু', emoji: '🥔', role: 'carb' },
  { id: 'banana', labelEn: 'Banana', labelBn: 'কলা', emoji: '🍌', role: 'fruit_snack' },
  { id: 'peanuts', labelEn: 'Peanuts / Nuts', labelBn: 'বাদাম', emoji: '🥜', role: 'fruit_snack' },
  { id: 'milk_doi', labelEn: 'Milk / Tok Doi', labelBn: 'দুধ / টক দই', emoji: '🥛', role: 'dairy_fat' },
  { id: 'chola', labelEn: 'Chickpeas (Chola)', labelBn: 'ছোলা / বুট', emoji: '🫘', role: 'protein' },
  { id: 'lemon', labelEn: 'Lemon', labelBn: 'লেবু', emoji: '🍋', role: 'iron_veg' },
  { id: 'ginger', labelEn: 'Ginger', labelBn: 'আদা', emoji: '🫚', role: 'iron_veg' },
];

export type BangladeshAreaId =
  | 'dhaka_metro'
  | 'chattogram'
  | 'sylhet'
  | 'rajshahi'
  | 'khulna'
  | 'barishal'
  | 'rangpur_mymensingh'
  | 'rural_upazila';

export interface AreaFoodProfile {
  id: BangladeshAreaId;
  labelEn: string;
  labelBn: string;
  localSpecialsByTier: Record<
    BudgetTier,
    {
      proteinEn: string;
      proteinBn: string;
      proteinPriceBdt: number;
      greensEn: string;
      greensBn: string;
      greensPriceBdt: number;
      snackEn: string;
      snackBn: string;
      snackPriceBdt: number;
    }
  >;
}

export const AREA_FOOD_PROFILES: AreaFoodProfile[] = [
  {
    id: 'dhaka_metro',
    labelEn: 'Dhaka / Metro City',
    labelBn: 'ঢাকা / মেট্রো শহর',
    localSpecialsByTier: {
      low: {
        proteinEn: 'Farm Eggs (4 pcs) + Red Lentils (250g)',
        proteinBn: 'ফার্মের ডিম (৪টি) + মসুর ডাল (২৫০ গ্রাম)',
        proteinPriceBdt: 85,
        greensEn: 'Palong / Lal Shak + 2 Lemons',
        greensBn: 'পালং বা লাল শাক + ২টি লেবু',
        greensPriceBdt: 35,
        snackEn: 'Sagar Banana (4 pcs) + Roasted Peanuts',
        snackBn: 'সাগর কলা (৪টি) + ভাজা চিনাবাদাম',
        snackPriceBdt: 40,
      },
      medium: {
        proteinEn: 'Deshi Chicken (250g) or Rui Fish (2 pcs)',
        proteinBn: 'দেশি মুরগি (২৫০ গ্রাম) বা রুই মাছ (২ পিস)',
        proteinPriceBdt: 150,
        greensEn: 'Kachu Shak + Broccoli / Cucumber',
        greensBn: 'কচু শাক + শসা / গাজর',
        greensPriceBdt: 50,
        snackEn: 'Tok Doi (200g) + Oats / Pumpkin Seeds',
        snackBn: 'টক দই (২০০ গ্রাম) + ওটস / কুমড়ার বীজ',
        snackPriceBdt: 75,
      },
      flexible: {
        proteinEn: 'Bhetki / Ilish Fillet or Chicken Breast',
        proteinBn: 'ভেটকি / ইলিশ বা চিকেন ব্রেস্ট',
        proteinPriceBdt: 240,
        greensEn: 'Baby Spinach + Avocado / Bell Pepper',
        greensBn: 'পালং শাক + ক্যাপসিকাম / ব্রকলি',
        greensPriceBdt: 90,
        snackEn: 'Almonds, Chia Seeds & Dark Chocolate',
        snackBn: 'কাঠবাদাম, চিয়া সিড ও ডার্ক চকলেট',
        snackPriceBdt: 120,
      },
    },
  },
  {
    id: 'chattogram',
    labelEn: 'Chattogram / Coastal',
    labelBn: 'চট্টগ্রাম / উপকূলীয় এলাকা',
    localSpecialsByTier: {
      low: {
        proteinEn: 'Fresh Small Sea Fish (Loitta/Kachki) + Daal',
        proteinBn: 'তাজা ছোট সামুদ্রিক মাছ (লইট্টা/কাঁচকি) + ডাল',
        proteinPriceBdt: 80,
        greensEn: 'Kachu Shak + Green Papaya',
        greensBn: 'কচু শাক + কাঁচা পেঁপে',
        greensPriceBdt: 30,
        snackEn: 'Bangla Banana + Peanuts',
        snackBn: 'বাংলা কলা + চিনাবাদাম',
        snackPriceBdt: 35,
      },
      medium: {
        proteinEn: 'Fresh Koral / Rupchanda (small) or Eggs',
        proteinBn: 'তাজা কোরাল / ছোট রূপচাঁদা বা ডিম',
        proteinPriceBdt: 160,
        greensEn: 'Lal Shak + Bottle Gourd (Lau)',
        greensBn: 'লাল শাক + লাউ',
        greensPriceBdt: 45,
        snackEn: 'Curd (Doi) + Guava',
        snackBn: 'টক দই + পেয়ারা',
        snackPriceBdt: 65,
      },
      flexible: {
        proteinEn: 'Sea Rupchanda / Shrimp + Chicken',
        proteinBn: 'রূপচাঁদা মাছ / চিংড়ি + মুরগি',
        proteinPriceBdt: 250,
        greensEn: 'Fresh Spinach + Lemon + Broccoli',
        greensBn: 'পালং শাক + লেবু + ব্রকলি',
        greensPriceBdt: 85,
        snackEn: 'Cashews, Dates & Herbal Tea',
        snackBn: 'কাজুবাদাম, খেজুর ও হার্বাল চা',
        snackPriceBdt: 110,
      },
    },
  },
  {
    id: 'sylhet',
    labelEn: 'Sylhet / Haor Region',
    labelBn: 'সিলেট / হাওর অঞ্চল',
    localSpecialsByTier: {
      low: {
        proteinEn: 'Haor Small Fish (Puti/Mola) + Daal',
        proteinBn: 'হাওরের ছোট মাছ (পুঁটি/মলা) + ডাল',
        proteinPriceBdt: 75,
        greensEn: 'Dheki Shak / Kachu Shak + Shatkora Lemon',
        greensBn: 'ঢেঁকি শাক / কচু শাক + সাতকরা/লেবু',
        greensPriceBdt: 30,
        snackEn: 'Ripe Banana + Puffed Rice (Muri) & Peanuts',
        snackBn: 'পাকা কলা + মুড়ি ও বাদাম',
        snackPriceBdt: 35,
      },
      medium: {
        proteinEn: 'Boal / Pabda Fish + Deshi Eggs',
        proteinBn: 'বোয়াল / পাবদা মাছ + দেশি ডিম',
        proteinPriceBdt: 155,
        greensEn: 'Pui Shak + Tomato + Ginger',
        greensBn: 'পুঁই শাক + টমেটো + আদা',
        greensPriceBdt: 45,
        snackEn: 'Sweet Yogurt + Seasonal Citrus',
        snackBn: 'দই + কমলা / জাম্বুরা',
        snackPriceBdt: 60,
      },
      flexible: {
        proteinEn: 'Fresh Pabda / Chitol + Deshi Chicken',
        proteinBn: 'পাবদা / চিতল মাছ + দেশি মুরগি',
        proteinPriceBdt: 240,
        greensEn: 'Organic Haor Greens + Herbs',
        greensBn: 'তাজা শাকসবজি + ভেষজ মসলা',
        greensPriceBdt: 80,
        snackEn: 'Dates, Almonds & Green Tea',
        snackBn: 'খেজুর, কাঠবাদাম ও গ্রিন টি',
        snackPriceBdt: 110,
      },
    },
  },
  {
    id: 'rajshahi',
    labelEn: 'Rajshahi / North',
    labelBn: 'রাজশাহী / উত্তরাঞ্চল',
    localSpecialsByTier: {
      low: {
        proteinEn: 'Moshur / Kheshari Daal + Boiled Eggs',
        proteinBn: 'মসুর / খেসারি ডাল + ডিম',
        proteinPriceBdt: 75,
        greensEn: 'Bathua / Kachu Shak + Potato',
        greensBn: 'বথুয়া / কচু শাক + আলু',
        greensPriceBdt: 25,
        snackEn: 'Seasonal Guava / Mango + Peanuts',
        snackBn: 'পেয়ারা / আম + চিনাবাদাম',
        snackPriceBdt: 35,
      },
      medium: {
        proteinEn: 'Padma Rui / Katla + Chickpeas',
        proteinBn: 'পদ্মার রুই / কাতলা + ছোলা',
        proteinPriceBdt: 150,
        greensEn: 'Palong Shak + Sweet Potato',
        greensBn: 'পালং শাক + মিষ্টি আলু',
        greensPriceBdt: 40,
        snackEn: 'Bogra-style Curd + Banana',
        snackBn: 'দই + সবরি কলা',
        snackPriceBdt: 60,
      },
      flexible: {
        proteinEn: 'Padma Hilsa / Rui + Deshi Chicken',
        proteinBn: 'পদ্মার ইলিশ / রুই + দেশি মুরগি',
        proteinPriceBdt: 230,
        greensEn: 'Fresh Spinach + Carrots + Lemon',
        greensBn: 'পালং শাক + গাজর + লেবু',
        greensPriceBdt: 75,
        snackEn: 'Mixed Nuts, Dates & Molasses Milk',
        snackBn: 'মিক্সড বাদাম, খেজুর ও গুড়-দুধ',
        snackPriceBdt: 100,
      },
    },
  },
  {
    id: 'khulna',
    labelEn: 'Khulna / South-West',
    labelBn: 'খুলনা / দক্ষিণ-পশ্চিম',
    localSpecialsByTier: {
      low: {
        proteinEn: 'Tengra / Small Shrimp + Daal',
        proteinBn: 'টেংরা / ছোট চিংড়ি + ডাল',
        proteinPriceBdt: 80,
        greensEn: 'Kachu Shak + Pumpkin (Misti Kumra)',
        greensBn: 'কচু শাক + মিষ্টি কুমড়া',
        greensPriceBdt: 30,
        snackEn: 'Banana + Roasted Chola',
        snackBn: 'কলা + ভাজা ছোলা',
        snackPriceBdt: 35,
      },
      medium: {
        proteinEn: 'Bagda Shrimp / Vetki + Eggs',
        proteinBn: 'বাগদা চিংড়ি / ভেটকি + ডিম',
        proteinPriceBdt: 160,
        greensEn: 'Pui Shak + Cucumber + Lemon',
        greensBn: 'পুঁই শাক + শসা + লেবু',
        greensPriceBdt: 45,
        snackEn: 'Tok Doi + Coconut / Peanuts',
        snackBn: 'টক দই + নারকেল / বাদাম',
        snackPriceBdt: 60,
      },
      flexible: {
        proteinEn: 'Fresh Bhetki / Golda + Chicken',
        proteinBn: 'ভেটকি / গলদা চিংড়ি + মুরগি',
        proteinPriceBdt: 245,
        greensEn: 'Fresh Spinach + Beetroot',
        greensBn: 'পালং শাক + বিটরুট',
        greensPriceBdt: 85,
        snackEn: 'Nuts, Seeds & Dark Chocolate',
        snackBn: 'বাদাম, বীজ ও ডার্ক চকলেট',
        snackPriceBdt: 110,
      },
    },
  },
  {
    id: 'barishal',
    labelEn: 'Barishal / Riverine',
    labelBn: 'বরিশাল / নদীমাতৃক',
    localSpecialsByTier: {
      low: {
        proteinEn: 'Fresh River Small Fish + Moshur Daal',
        proteinBn: 'নদীর ছোট মাছ + মসুর ডাল',
        proteinPriceBdt: 75,
        greensEn: 'Kolmi / Kachu Shak + Lemon',
        greensBn: 'কলমি / কচু শাক + লেবু',
        greensPriceBdt: 25,
        snackEn: 'Amra / Guava + Peanuts',
        snackBn: 'আমড়া / পেয়ারা + বাদাম',
        snackPriceBdt: 30,
      },
      medium: {
        proteinEn: 'River Pangas / Rui + Eggs',
        proteinBn: 'নদীর রুই / কাতলা + ডিম',
        proteinPriceBdt: 145,
        greensEn: 'Lal Shak + Sweet Potato',
        greensBn: 'লাল শাক + মিষ্টি আলু',
        greensPriceBdt: 40,
        snackEn: 'Hog Plum / Guava + Curd',
        snackBn: 'আমড়া / পেয়ারা + দই',
        snackPriceBdt: 55,
      },
      flexible: {
        proteinEn: 'Fresh River Ilish + Deshi Chicken',
        proteinBn: 'তাজা নদীর ইলিশ + দেশি মুরগি',
        proteinPriceBdt: 240,
        greensEn: 'Fresh Spinach + Carrots',
        greensBn: 'পালং শাক + গাজর',
        greensPriceBdt: 75,
        snackEn: 'Dates, Almonds & Coconut Water',
        snackBn: 'খেজুর, কাঠবাদাম ও ডাবের পানি',
        snackPriceBdt: 100,
      },
    },
  },
  {
    id: 'rangpur_mymensingh',
    labelEn: 'Rangpur / Mymensingh',
    labelBn: 'রংপুর / ময়মনসিংহ',
    localSpecialsByTier: {
      low: {
        proteinEn: 'Farm Eggs + Thick Daal',
        proteinBn: 'ডিম + ঘন ডাল',
        proteinPriceBdt: 75,
        greensEn: 'Laal / Pui Shak + Potato',
        greensBn: 'লাল / পুঁই শাক + আলু',
        greensPriceBdt: 25,
        snackEn: 'Local Banana + Peanuts',
        snackBn: 'দেশি কলা + চিনাবাদাম',
        snackPriceBdt: 30,
      },
      medium: {
        proteinEn: 'Fresh Tilapia / Koi Fish + Chicken',
        proteinBn: 'তাজা তেলাপিয়া / কই মাছ + মুরগি',
        proteinPriceBdt: 140,
        greensEn: 'Kachu Shak + Green Papaya',
        greensBn: 'কচু শাক + কাঁচা পেঁপে',
        greensPriceBdt: 40,
        snackEn: 'Milk + Dates / Banana',
        snackBn: 'দুধ + খেজুর / কলা',
        snackPriceBdt: 60,
      },
      flexible: {
        proteinEn: 'Deshi Koi / Pabda + Deshi Chicken',
        proteinBn: 'দেশি কই / পাবদা + দেশি মুরগি',
        proteinPriceBdt: 220,
        greensEn: 'Fresh Spinach + Broccoli + Lemon',
        greensBn: 'পালং শাক + ব্রকলি + লেবু',
        greensPriceBdt: 80,
        snackEn: 'Nuts, Raisins & Yogurt',
        snackBn: 'বাদাম, কিশমিশ ও দই',
        snackPriceBdt: 100,
      },
    },
  },
  {
    id: 'rural_upazila',
    labelEn: 'Upazila / Village Bazar',
    labelBn: 'উপজেলা / গ্রামীণ বাজার',
    localSpecialsByTier: {
      low: {
        proteinEn: 'Deshi Egg + Moshur Daal',
        proteinBn: 'দেশি ডিম + মসুর ডাল',
        proteinPriceBdt: 70,
        greensEn: 'Kachu / Kolmi Shak + Kagzi Lemon',
        greensBn: 'কচু / কলমি শাক + কাগজি লেবু',
        greensPriceBdt: 20,
        snackEn: 'Ripe Banana + Roasted Peanuts',
        snackBn: 'পাকা কলা + ভাজা বাদাম',
        snackPriceBdt: 30,
      },
      medium: {
        proteinEn: 'Pond Rui / Shing Fish + Eggs',
        proteinBn: 'পুকুরের রুই / শিং মাছ + ডিম',
        proteinPriceBdt: 140,
        greensEn: 'Fresh Shak + Sweet Potato',
        greensBn: 'তাজা শাক + মিষ্টি আলু',
        greensPriceBdt: 35,
        snackEn: 'Fresh Milk + Date Gur / Chola',
        snackBn: 'খাঁটি দুধ + খেজুর গুড় / ছোলা',
        snackPriceBdt: 55,
      },
      flexible: {
        proteinEn: 'Deshi Chicken + Shing / Magur Fish',
        proteinBn: 'দেশি মুরগি + শিং / মাগুর মাছ',
        proteinPriceBdt: 220,
        greensEn: 'Organic Home-Grown Greens + Lemon',
        greensBn: 'তাজা অর্গানিক শাক + লেবু',
        greensPriceBdt: 60,
        snackEn: 'Dates, Cashews & Fresh Milk',
        snackBn: 'খেজুর, কাজুবাদাম ও দুধ',
        snackPriceBdt: 95,
      },
    },
  },
];

export const DIET_DOS_AND_DONTS = {
  dos: [
    {
      en: 'Drink 8–10 glasses of warm or room-temperature water daily.',
      bn: 'প্রতিদিন ৮–১০ গ্লাস কুসুম গরম বা সাধারণ তাপমাত্রার পানি পান করুন।',
    },
    {
      en: 'Include iron + protein in every main meal (eggs, daal, fish, or shak).',
      bn: 'প্রতি বেলার মূল খাবারে আয়রণ ও প্রোটিন রাখুন (ডিম, ডাল, মাছ বা শাক)।',
    },
    {
      en: 'Squeeze fresh lemon on greens and lentils to boost nutrient absorption.',
      bn: 'শাক ও ডালের সাথে তাজা লেবু খান যেন শরীরে পুষ্টি সহজে শোষিত হয়।',
    },
    {
      en: 'Eat small, regular meals every 3–4 hours to prevent cramps and fatigue.',
      bn: 'দুর্বলতা ও ব্যথা কমাতে প্রতি ৩–৪ ঘণ্টা পরপর অল্প করে পুষ্টিকর খাবার খান।',
    },
    {
      en: 'Choose warm ginger or tulsi tea for bloating and muscle relaxation.',
      bn: 'পেট ফাঁপা ও ব্যথা কমাতে গরম আদা বা তুলসী চা পান করুন।',
    },
  ],
  donts: [
    {
      en: 'Avoid tea or coffee immediately after meals (wait at least 1 hour).',
      bn: 'খাবারের ঠিক পরপরই চা বা কফি পান করবেন না (অন্তত ১ ঘণ্টা বিরতি দিন)।',
    },
    {
      en: 'Limit very salty chips, pickles, and fast food that worsen bloating.',
      bn: 'অতিরিক্ত লবণাক্ত চিপস, আচার ও ফাস্টফুড এড়িয়ে চলুন—এগুলো পেট ফাঁপা বাড়ায়।',
    },
    {
      en: 'Skip ice-cold drinks during period days if they trigger cramps.',
      bn: 'পিরিয়ডের দিনগুলোতে বরফ ঠান্ডা পানীয় এড়িয়ে চলুন।',
    },
    {
      en: 'Avoid refined white sugar and packaged sodas that cause energy crashes.',
      bn: 'অতিরিক্ত সাদা চিনি ও কোমল পানীয় পরিহার করুন।',
    },
    {
      en: 'Do not skip breakfast or stay hungry for long hours during your cycle.',
      bn: 'সকালের নাস্তা বাদ দেবেন না বা দীর্ঘক্ষণ খালি পেটে থাকবেন না।',
    },
  ],
};

