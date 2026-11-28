import React, { useState, useMemo } from 'react';
import {
  UtensilsCrossed,
  Sparkles,
  RefreshCw,
  Heart,
  ChevronRight,
  Info,
  CheckCircle2,
  AlertCircle,
  Coins,
  ArrowLeft,
  Flame,
  Clock,
  Coffee,
  Check,
  Bookmark,
  BookmarkCheck,
  X,
  SlidersHorizontal,
  MapPin,
  ShoppingBasket,
  Plus,
  ThumbsUp,
  ThumbsDown,
} from 'lucide-react';
import { Card } from '../../common/Card';
import { Button } from '../../common/Button';
import { Badge } from '../../common/Badge';
import { Modal } from '../../common/Modal';
import { StorageData, BudgetTier, CyclePhase, FoodItem } from '../../../types';
import { useLanguage } from '../../../context/LanguageContext';
import { storageService } from '../../../services/storageService';
import { calculateCycleMetrics } from '../../../services/cycleCalculator';
import { NativeAdCard } from '../../common/NativeAdCard';
import {
  BUDGET_TIERS,
  CYCLE_PHASE_NUTRITION_TIPS,
  BANGLADESHI_FOODS,
  PANTRY_INGREDIENTS,
  AREA_FOOD_PROFILES,
  BangladeshAreaId,
  DIET_DOS_AND_DONTS,
  BudgetTierInfo,
} from '../../../data/dietData';

interface DietPlannerViewProps {
  data: StorageData;
  onBackToDashboard: () => void;
}

export const DietPlannerView: React.FC<DietPlannerViewProps> = ({
  data,
  onBackToDashboard,
}) => {
  const { t, formatNumber, language } = useLanguage();

  // Current cycle phase from user profile
  const cycleMetrics = useMemo(
    () =>
      calculateCycleMetrics(
        data.profile.lastPeriodStart,
        data.profile.cycleLength,
        data.profile.periodDuration
      ),
    [data.profile.lastPeriodStart, data.profile.cycleLength, data.profile.periodDuration]
  );

  // User state
  const [selectedBudgetTier, setSelectedBudgetTier] = useState<BudgetTier>(
    data.profile.dietPreference || 'low'
  );
  const [selectedPhase, setSelectedPhase] = useState<CyclePhase>(
    cycleMetrics.currentPhase || 'menstrual'
  );
  const [autoSyncCycle, setAutoSyncCycle] = useState(true);

  // Selected meals state: Map of category -> FoodItem.id
  const [selectedMeals, setSelectedMeals] = useState<Record<'breakfast' | 'lunch' | 'snacks' | 'dinner', string>>({
    breakfast: 'bf-low-1',
    lunch: 'lu-low-1',
    snacks: 'sn-low-1',
    dinner: 'dn-low-1',
  });

  // Modal states
  const [swapModalCategory, setSwapModalCategory] = useState<'breakfast' | 'lunch' | 'snacks' | 'dinner' | null>(null);
  const [foodDetailModal, setFoodDetailModal] = useState<FoodItem | null>(null);

  const favoriteIds = data.favoriteMeals || [];

  // Pantry & Area Diet Generator state
  const [selectedPantryIds, setSelectedPantryIds] = useState<string[]>(['rice', 'daal', 'egg']);
  const [customFoodInput, setCustomFoodInput] = useState('');
  const [customFoods, setCustomFoods] = useState<string[]>([]);
  const [selectedArea, setSelectedArea] = useState<BangladeshAreaId>('dhaka_metro');

  const togglePantryItem = (id: string) => {
    setSelectedPantryIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddCustomFood = (e: React.FormEvent) => {
    e.preventDefault();
    const parts = customFoodInput
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
    if (parts.length === 0) return;
    setCustomFoods((prev) => Array.from(new Set([...prev, ...parts])));
    setCustomFoodInput('');
  };

  const pantryAnalysis = useMemo(() => {
    const has = (id: string) => selectedPantryIds.includes(id);
    const hasCarb = has('rice') || has('atta') || has('potato');
    const hasProtein = has('egg') || has('daal') || has('fish') || has('chicken') || has('chola');
    const hasGreens = has('shak');
    const hasSnack = has('banana') || has('peanuts') || has('milk_doi') || has('chola');

    const areaProfile =
      AREA_FOOD_PROFILES.find((a) => a.id === selectedArea) || AREA_FOOD_PROFILES[0];
    const localTier = areaProfile.localSpecialsByTier[selectedBudgetTier];

    // Concise missing items list based on budget + area
    const missingToBuy: { itemEn: string; itemBn: string; priceBdt: number }[] = [];

    if (!hasCarb) {
      missingToBuy.push({
        itemEn: selectedBudgetTier === 'low' ? 'Atta or Rice (1 kg)' : 'Lal Chal / Whole Wheat Atta (1 kg)',
        itemBn: selectedBudgetTier === 'low' ? 'লাল আটা বা চাল (১ কেজি)' : 'লাল চাল / লাল আটা (১ কেজি)',
        priceBdt: selectedBudgetTier === 'low' ? 60 : 85,
      });
    }
    if (!hasProtein) {
      missingToBuy.push({
        itemEn: localTier.proteinEn,
        itemBn: localTier.proteinBn,
        priceBdt: localTier.proteinPriceBdt,
      });
    }
    if (!hasGreens) {
      missingToBuy.push({
        itemEn: localTier.greensEn,
        itemBn: localTier.greensBn,
        priceBdt: localTier.greensPriceBdt,
      });
    }
    if (!hasSnack) {
      missingToBuy.push({
        itemEn: localTier.snackEn,
        itemBn: localTier.snackBn,
        priceBdt: localTier.snackPriceBdt,
      });
    }

    const isSufficient = missingToBuy.length === 0;
    const extraCustomLabel = customFoods.length > 0 ? ` + ${customFoods.join(', ')}` : '';

    const meals = [
      {
        slotEn: 'Breakfast',
        slotBn: 'সকালের নাস্তা',
        emoji: '🌅',
        textEn: has('atta') && has('egg')
          ? `Atta Roti + Egg${has('ginger') ? ' + Ginger Tea' : ''}`
          : has('rice') && has('egg')
          ? `Warm Rice + Boiled/Fried Egg${extraCustomLabel}`
          : has('atta')
          ? `Atta Roti + ${has('daal') ? 'Daal' : localTier.proteinEn}`
          : `${has('potato') ? 'Boiled Potato + Egg' : `Buy: ${localTier.proteinEn}`}`,
        textBn: has('atta') && has('egg')
          ? `লাল আটার রুটি + ডিম${has('ginger') ? ' + আদা চা' : ''}`
          : has('rice') && has('egg')
          ? `গরম ভাত + ডিম${extraCustomLabel}`
          : has('atta')
          ? `লাল আটার রুটি + ${has('daal') ? 'ডাল' : localTier.proteinBn}`
          : `${has('potato') ? 'সিদ্ধ আলু + ডিম' : `কিনুন: ${localTier.proteinBn}`}`,
      },
      {
        slotEn: 'Lunch',
        slotBn: 'দুপুরের খাবার',
        emoji: '☀️',
        textEn: `${has('rice') ? 'Rice' : 'Rice/Roti'} + ${
          has('fish') ? 'Fish' : has('chicken') ? 'Chicken' : has('daal') ? 'Thick Daal' : localTier.proteinEn
        } + ${has('shak') ? 'Shak' : localTier.greensEn}${has('lemon') ? ' + Lemon' : ''}`,
        textBn: `${has('rice') ? 'ভাত' : 'ভাত/রুটি'} + ${
          has('fish') ? 'মাছ' : has('chicken') ? 'মুরগি' : has('daal') ? 'ঘন ডাল' : localTier.proteinBn
        } + ${has('shak') ? 'শাক' : localTier.greensBn}${has('lemon') ? ' + লেবু' : ''}`,
      },
      {
        slotEn: 'Snack',
        slotBn: 'বিকেলের নাস্তা',
        emoji: '☕',
        textEn: has('banana') && has('peanuts')
          ? 'Banana + Roasted Peanuts'
          : has('chola')
          ? 'Boiled Chickpeas (Chola)'
          : has('milk_doi')
          ? 'Milk / Tok Doi'
          : has('banana')
          ? 'Ripe Banana'
          : localTier.snackEn,
        textBn: has('banana') && has('peanuts')
          ? 'কলা + ভাজা বাদাম'
          : has('chola')
          ? 'সিদ্ধ ছোলা'
          : has('milk_doi')
          ? 'দুধ বা টক দই'
          : has('banana')
          ? 'পাকা কলা'
          : localTier.snackBn,
      },
      {
        slotEn: 'Dinner',
        slotBn: 'রাতের খাবার',
        emoji: '🌙',
        textEn: `${has('rice') ? 'Light Rice' : has('atta') ? '2 Rotis' : 'Light Rice/Roti'} + ${
          has('daal') ? 'Daal' : has('egg') ? 'Egg Curry' : localTier.proteinEn
        }${has('potato') ? ' + Potato Bharta' : ''}${extraCustomLabel}`,
        textBn: `${has('rice') ? 'হালকা ভাত' : has('atta') ? '২টি রুটি' : 'হালকা ভাত/রুটি'} + ${
          has('daal') ? 'ডাল' : has('egg') ? 'ডিম' : localTier.proteinBn
        }${has('potato') ? ' + আলু ভর্তা' : ''}${extraCustomLabel}`,
      },
    ];

    const missingTotalBdt = missingToBuy.reduce((sum, item) => sum + item.priceBdt, 0);

    return {
      isSufficient,
      missingToBuy,
      missingTotalBdt,
      meals,
      areaProfile,
    };
  }, [selectedPantryIds, customFoods, selectedArea, selectedBudgetTier]);

  // Update meals whenever budget or phase changes (if using smart defaults)
  const syncDefaultMeals = (tier: BudgetTier, phase: CyclePhase) => {
    const getBestMatch = (cat: 'breakfast' | 'lunch' | 'snacks' | 'dinner') => {
      // Find food that matches tier, category, and includes current cycle phase
      const matches = BANGLADESHI_FOODS.filter(
        (f) => f.category === cat && f.budgetTier === tier && f.cyclePhases.includes(phase)
      );
      if (matches.length > 0) return matches[0].id;
      // Fallback: match category and tier
      const tierMatches = BANGLADESHI_FOODS.filter((f) => f.category === cat && f.budgetTier === tier);
      if (tierMatches.length > 0) return tierMatches[0].id;
      // Fallback: match category
      return BANGLADESHI_FOODS.filter((f) => f.category === cat)[0]?.id || '';
    };

    setSelectedMeals({
      breakfast: getBestMatch('breakfast'),
      lunch: getBestMatch('lunch'),
      snacks: getBestMatch('snacks'),
      dinner: getBestMatch('dinner'),
    });
  };

  const handleBudgetChange = (tier: BudgetTier) => {
    setSelectedBudgetTier(tier);
    storageService.updateProfile({ dietPreference: tier });
    syncDefaultMeals(tier, selectedPhase);
  };

  const handlePhaseChange = (phase: CyclePhase) => {
    setSelectedPhase(phase);
    setAutoSyncCycle(false);
    syncDefaultMeals(selectedBudgetTier, phase);
  };

  const handleToggleAutoSync = () => {
    if (!autoSyncCycle) {
      setAutoSyncCycle(true);
      setSelectedPhase(cycleMetrics.currentPhase);
      syncDefaultMeals(selectedBudgetTier, cycleMetrics.currentPhase);
    } else {
      setAutoSyncCycle(false);
    }
  };

  const handleSwapSelect = (food: FoodItem) => {
    if (!swapModalCategory) return;
    setSelectedMeals((prev) => ({
      ...prev,
      [swapModalCategory]: food.id,
    }));
    setSwapModalCategory(null);
  };

  const handleToggleFavorite = (foodId: string) => {
    storageService.toggleFavoriteMeal(foodId);
  };

  // Resolve current active food objects
  const activeFoods = useMemo(() => {
    const resolve = (id: string, cat: 'breakfast' | 'lunch' | 'snacks' | 'dinner') => {
      return (
        BANGLADESHI_FOODS.find((f) => f.id === id) ||
        BANGLADESHI_FOODS.find((f) => f.category === cat) ||
        BANGLADESHI_FOODS[0]
      );
    };

    return {
      breakfast: resolve(selectedMeals.breakfast, 'breakfast'),
      lunch: resolve(selectedMeals.lunch, 'lunch'),
      snacks: resolve(selectedMeals.snacks, 'snacks'),
      dinner: resolve(selectedMeals.dinner, 'dinner'),
    };
  }, [selectedMeals]);

  // Total daily cost & calories
  const totalDailyCost =
    activeFoods.breakfast.estimatedPriceBdt +
    activeFoods.lunch.estimatedPriceBdt +
    activeFoods.snacks.estimatedPriceBdt +
    activeFoods.dinner.estimatedPriceBdt;

  const totalCalories =
    (activeFoods.breakfast.caloriesApprox || 0) +
    (activeFoods.lunch.caloriesApprox || 0) +
    (activeFoods.snacks.caloriesApprox || 0) +
    (activeFoods.dinner.caloriesApprox || 0);

  const currentTierInfo = BUDGET_TIERS[selectedBudgetTier];
  const currentPhaseTip = CYCLE_PHASE_NUTRITION_TIPS[selectedPhase];

  const mealSlots: {
    key: 'breakfast' | 'lunch' | 'snacks' | 'dinner';
    titleEn: string;
    titleBn: string;
    timeEn: string;
    timeBn: string;
    icon: string;
  }[] = [
    { key: 'breakfast', titleEn: 'Breakfast', titleBn: 'সকালের নাস্তা', timeEn: '8:00 AM', timeBn: 'সকাল ৮:০০', icon: '🌅' },
    { key: 'lunch', titleEn: 'Lunch', titleBn: 'দুপুরের খাবার', timeEn: '1:30 PM', timeBn: 'দুপুর ১:৩০', icon: '☀️' },
    { key: 'snacks', titleEn: 'Afternoon Snack', titleBn: 'বিকেলের পুষ্টিকর নাস্তা', timeEn: '5:30 PM', timeBn: 'বিকাল ৫:৩০', icon: '☕' },
    { key: 'dinner', titleEn: 'Dinner', titleBn: 'রাতের হালকা আহার', timeEn: '8:30 PM', timeBn: 'রাত ৮:৩০', icon: '🌙' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* 1. Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-emerald-100/90 via-teal-50/80 to-amber-50/70 border border-emerald-200/60 shadow-xs relative overflow-hidden">
        <div className="space-y-1.5 relative z-10">
          <div className="flex items-center gap-2">
            <button
              onClick={onBackToDashboard}
              className="p-1.5 rounded-xl bg-white/80 hover:bg-white text-slate-600 transition-colors cursor-pointer mr-1"
              title={language === 'bn' ? 'ড্যাশবোর্ডে ফিরুন' : 'Back to Dashboard'}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <Badge variant="teal">
              <UtensilsCrossed className="w-3.5 h-3.5 mr-1 text-teal-600" />
              {language === 'bn' ? 'সাশ্রয়ী পুষ্টি ও ডায়েট' : 'Budget-Based Nutrition'}
            </Badge>
            <span className="text-xs font-semibold text-teal-700/90 bg-teal-50/80 px-2.5 py-0.5 rounded-full border border-teal-200/60">
              {language === 'bn' ? 'দেশীয় খাবার ও বিডিটি ৳' : 'Bangladeshi Foods in BDT ৳'}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">
            {language === 'bn'
              ? 'বাজেট অনুযায়ী মাসিকবান্ধব ডায়েট প্ল্যানার'
              : 'Cycle-Synced Budget Diet Planner'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
            {language === 'bn'
              ? 'অতিরিক্ত খরচ ছাড়াই প্রতিদিনের দেশীয় খাবার (কচু শাক, ডিম, ডাল, কলা) দিয়ে রক্তের ঘাটতি পূরণ করুন এবং মাসিক চক্রের চার ধাপে শরীর সুস্থ রাখুন।'
              : 'Nourish your menstrual cycle without expensive imported items. Realistic daily Bangladeshi meal plans tailored to your personal budget.'}
          </p>
        </div>

        {/* Live Daily Cost Badge */}
        <div className="p-4 rounded-3xl bg-white/95 border border-emerald-200 shadow-md shadow-emerald-100/60 flex items-center gap-4 shrink-0">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center text-2xl">
            ৳
          </div>
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
              {language === 'bn' ? 'আজকের মোট আনুমানিক খরচ' : 'Estimated Daily Cost'}
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-black text-slate-900">
                ৳{formatNumber(totalDailyCost)}
              </span>
              <span className="text-xs text-slate-500">
                / {language === 'bn' ? 'দিন' : 'day'}
              </span>
            </div>
            <span className="text-[10px] font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full inline-block mt-0.5">
              ~{formatNumber(totalCalories)} {language === 'bn' ? 'ক্যালরি' : 'kcal'}
            </span>
          </div>
        </div>
      </div>

      {/* 2. Budget Tier Selection (3 Tiers) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              {language === 'bn' ? 'ধাপ ১: আপনার দৈনিক বাজেট নির্বাচন করুন' : 'Step 1: Select Your Daily Budget Tier'}
            </span>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-800">
              {language === 'bn' ? 'প্রতিদিন খাবারের জন্য আপনার বাজেট কত?' : 'What is your comfortable daily meal budget?'}
            </h2>
          </div>

          <span className="text-xs text-slate-400 hidden sm:inline">
            {language === 'bn' ? 'প্রোফাইলে সংরক্ষিত থাকে' : 'Saved to your profile'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {(Object.keys(BUDGET_TIERS) as BudgetTier[]).map((tierKey) => {
            const tier = BUDGET_TIERS[tierKey];
            const isSelected = selectedBudgetTier === tierKey;

            return (
              <div
                key={tierKey}
                onClick={() => handleBudgetChange(tierKey)}
                className={`p-5 rounded-3xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                  isSelected
                    ? 'bg-gradient-to-br from-white via-white to-emerald-50/70 border-emerald-500 shadow-md ring-2 ring-emerald-500/20'
                    : 'bg-white/80 border-slate-200/80 hover:border-emerald-300 hover:bg-white'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {language === 'bn' ? tier.labelBn : tier.labelEn}
                    </span>
                    <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full border ${tier.badgeColor}`}>
                      {language === 'bn' ? tier.dailyRangeBn : tier.dailyRangeEn}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-slate-800 flex items-center gap-1.5">
                    {tierKey === 'low' && '🌱'}
                    {tierKey === 'medium' && '🌿'}
                    {tierKey === 'flexible' && '✨'}
                    {language === 'bn' ? tier.labelBn : tier.labelEn}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {language === 'bn' ? tier.descriptionBn : tier.descriptionEn}
                  </p>
                </div>

                <div className="pt-3 mt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-slate-400">
                    {language === 'bn' ? 'দৈনিক লক্ষ্য' : 'Target'}: ৳{formatNumber(tier.minBdt)}–৳{formatNumber(tier.maxBdt)}
                  </span>
                  {isSelected && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
                      <Check className="w-4 h-4" />
                      {language === 'bn' ? 'সক্রিয়' : 'Active'}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Cycle Phase Synchronizer & Micronutrient Advisory */}
      <Card className="p-5 sm:p-6 bg-white/95 border-emerald-100 rounded-3xl shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {language === 'bn' ? 'ধাপ ২: সাইকেল পর্যায় অনুযায়ী পুষ্টি' : 'Step 2: Sync with Your Menstrual Cycle Phase'}
              </span>
              {autoSyncCycle && (
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  {language === 'bn' ? 'স্বয়ংক্রিয় সিঙ্ক' : 'Auto-Synced'}
                </span>
              )}
            </div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-800 mt-0.5">
              {language === 'bn' ? currentPhaseTip.titleBn : currentPhaseTip.titleEn}
            </h2>
          </div>

          {/* Toggle Auto Sync */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleToggleAutoSync}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 border ${
                autoSyncCycle
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                  : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
              }`}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${autoSyncCycle ? 'animate-spin-slow' : ''}`} />
              {language === 'bn' ? 'আমার বর্তমান দিনে সিঙ্ক করুন' : 'Sync to My Cycle Day'}
            </button>
          </div>
        </div>

        {/* 4 Phase Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {(
            [
              { id: 'menstrual' as const, labelEn: 'Menstrual (Day 1–5)', labelBn: 'মাসিক (দিন ১–৫)', emoji: '🩸' },
              { id: 'follicular' as const, labelEn: 'Follicular (Day 6–13)', labelBn: 'ফলিকুলার (দিন ৬–১৩)', emoji: '🌱' },
              { id: 'ovulation' as const, labelEn: 'Ovulation (Day 14–17)', labelBn: 'ওভুলেশন (দিন ১৪–১৭)', emoji: '🌸' },
              { id: 'luteal' as const, labelEn: 'Luteal (Day 18–28)', labelBn: 'লুটিয়াল (দিন ১৮–২৮)', emoji: '🍂' },
            ] as const
          ).map((p) => {
            const isCurrent = selectedPhase === p.id;
            return (
              <button
                key={p.id}
                onClick={() => handlePhaseChange(p.id)}
                className={`p-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 border ${
                  isCurrent
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm shadow-emerald-200'
                    : 'bg-slate-50 text-slate-700 border-slate-200/80 hover:bg-slate-100'
                }`}
              >
                <span>{p.emoji}</span>
                <span className="truncate">{language === 'bn' ? p.labelBn : p.labelEn}</span>
              </button>
            );
          })}
        </div>

        {/* Phase Focus Strip */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50/70 via-teal-50/60 to-purple-50/50 border border-emerald-100 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-700">
              {language === 'bn' ? 'এই পর্বের প্রধান পুষ্টি উপাদান:' : 'Key Nutrients Needed:'}
            </span>
            {(language === 'bn' ? currentPhaseTip.focusNutrientsBn : currentPhaseTip.focusNutrientsEn).map(
              (n, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white text-emerald-800 border border-emerald-200 shadow-2xs"
                >
                  {n}
                </span>
              )
            )}
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            <strong className="text-slate-800">
              {language === 'bn' ? 'কেন জরুরি: ' : 'Why it matters: '}
            </strong>
            {language === 'bn' ? currentPhaseTip.whyNeededBn : currentPhaseTip.whyNeededEn}
          </p>
        </div>
      </Card>

      {/* 3.5 KITCHEN INVENTORY & AREA-BASED DIET GENERATOR */}
      <Card className="p-5 sm:p-6 bg-white/95 border-teal-200/80 rounded-3xl shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold text-teal-700 uppercase tracking-wider block">
              {language === 'bn' ? 'আপনার হাতের নাগালে থাকা খাবার' : 'Pantry & Local Area Diet'}
            </span>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-800">
              {language === 'bn'
                ? 'ঘরে কী কী খাবার আছে জানান, আমরা ডায়েট তৈরি করে দিচ্ছি'
                : 'Tell Us What Food You Have'}
            </h2>
          </div>

          {/* Area Selector */}
          <div className="flex items-center gap-2 shrink-0">
            <MapPin className="w-4 h-4 text-teal-600 shrink-0" />
            <select
              value={selectedArea}
              onChange={(e) => setSelectedArea(e.target.value as BangladeshAreaId)}
              aria-label="Select your area"
              className="px-3 py-2 rounded-xl border border-teal-200 bg-teal-50/50 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-400/40 cursor-pointer"
            >
              {AREA_FOOD_PROFILES.map((area) => (
                <option key={area.id} value={area.id}>
                  {language === 'bn' ? area.labelBn : area.labelEn}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Pantry Ingredient Chips */}
        <div className="flex flex-wrap gap-2">
          {PANTRY_INGREDIENTS.map((item) => {
            const isSelected = selectedPantryIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => togglePantryItem(item.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-teal-600 text-white border-teal-600 shadow-2xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-teal-300'
                }`}
              >
                <span>{item.emoji}</span>
                <span>{language === 'bn' ? item.labelBn : item.labelEn}</span>
              </button>
            );
          })}
          {customFoods.map((cf) => (
            <button
              key={cf}
              type="button"
              onClick={() => setCustomFoods((prev) => prev.filter((x) => x !== cf))}
              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 text-white border border-emerald-600 flex items-center gap-1 cursor-pointer"
            >
              <span>{cf}</span>
              <X className="w-3 h-3" />
            </button>
          ))}
        </div>

        {/* Optional Custom Food Input */}
        <form onSubmit={handleAddCustomFood} className="flex gap-2">
          <input
            type="text"
            value={customFoodInput}
            onChange={(e) => setCustomFoodInput(e.target.value)}
            placeholder={
              language === 'bn'
                ? 'অন্য কোনো খাবার থাকলে লিখুন (যেমন: পেঁপে, মিষ্টি কুমড়া)...'
                : 'Add other foods you have (e.g. papaya, oats, dates)...'
            }
            className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/70 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-400/30"
          />
          <Button type="submit" variant="soft" size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />}>
            {language === 'bn' ? 'যোগ করুন' : 'Add'}
          </Button>
        </form>

        {/* Concise Generated Diet Output */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1">
          {pantryAnalysis.meals.map((m) => (
            <div
              key={m.slotEn}
              className="p-3 rounded-2xl bg-emerald-50/50 border border-emerald-100 space-y-1"
            >
              <span className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                <span>{m.emoji}</span>
                <span>{language === 'bn' ? m.slotBn : m.slotEn}</span>
              </span>
              <p className="text-xs font-bold text-slate-800 leading-snug">
                {language === 'bn' ? m.textBn : m.textEn}
              </p>
            </div>
          ))}
        </div>

        {/* Sufficiency Check: Missing Foods & Ingredients by Budget + Area */}
        {pantryAnalysis.isSufficient ? (
          <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-2 text-xs font-bold text-emerald-800">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              {language === 'bn'
                ? 'আপনার ঘরের খাবারগুলো আজকের সুষম ডায়েটের জন্য যথেষ্ট!'
                : 'Your available foods are sufficient for today’s balanced diet!'}
            </span>
          </div>
        ) : (
          <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-extrabold text-amber-900">
                <ShoppingBasket className="w-4 h-4 text-amber-600 shrink-0" />
                <span>
                  {language === 'bn'
                    ? `ঘরের খাবার পর্যাপ্ত নয় — আপনার বাজেট ও এলাকা (${pantryAnalysis.areaProfile.labelBn}) অনুযায়ী কিনুন:`
                    : `Not sufficient — Buy for ${pantryAnalysis.areaProfile.labelEn} (${BUDGET_TIERS[selectedBudgetTier].labelEn}):`}
                </span>
              </div>
              <span className="text-xs font-black text-amber-900 bg-white px-2.5 py-0.5 rounded-full border border-amber-200">
                ~৳{formatNumber(pantryAnalysis.missingTotalBdt)}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {pantryAnalysis.missingToBuy.map((item, idx) => (
                <div
                  key={idx}
                  className="px-3 py-2 rounded-xl bg-white border border-amber-200/70 flex items-center justify-between gap-2 text-xs"
                >
                  <span className="font-semibold text-slate-800">
                    {language === 'bn' ? item.itemBn : item.itemEn}
                  </span>
                  <span className="font-bold text-emerald-700 shrink-0">
                    ~৳{formatNumber(item.priceBdt)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </Card>

      {/* 4. Four Daily Meal Slots (Interactive Meal Cards) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              {language === 'bn' ? 'ধাপ ৩: চার বেলার খাবার তালিকা' : 'Step 3: Today’s 4 Cycle-Synced Meals'}
            </span>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-800">
              {language === 'bn' ? 'আপনার প্রতিদিনের সাজানো খাবারের থালা' : 'Personalized Daily Meal Plan'}
            </h2>
          </div>

          <span className="text-xs text-slate-500 bg-white px-3 py-1 rounded-xl border border-slate-200 shadow-2xs">
            {language === 'bn' ? 'বিকল্প খাবার অদলবদল করা যায়' : '1-click meal swap available'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mealSlots.map((slot) => {
            const food = activeFoods[slot.key];
            const isFav = favoriteIds.includes(food.id);

            return (
              <Card
                key={slot.key}
                className="p-5 bg-white/95 border-emerald-100 hover:border-emerald-300 transition-all rounded-3xl shadow-xs flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  {/* Slot Header: Time, slot name, swap button */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{slot.icon}</span>
                      <div>
                        <span className="text-xs font-bold text-emerald-700 block">
                          {language === 'bn' ? slot.titleBn : slot.titleEn}
                        </span>
                        <span className="text-[10px] text-slate-400 font-medium">
                          {language === 'bn' ? slot.timeBn : slot.timeEn}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {/* Favorite Button */}
                      <button
                        onClick={() => handleToggleFavorite(food.id)}
                        className={`p-2 rounded-xl transition-colors cursor-pointer ${
                          isFav
                            ? 'bg-rose-50 text-rose-600 hover:bg-rose-100'
                            : 'bg-slate-100/70 text-slate-400 hover:text-rose-500 hover:bg-rose-50'
                        }`}
                        title={isFav ? 'Favorited' : 'Add to favorite meals'}
                      >
                        {isFav ? (
                          <BookmarkCheck className="w-4 h-4 fill-rose-600" />
                        ) : (
                          <Bookmark className="w-4 h-4" />
                        )}
                      </button>

                      {/* Swap Meal Button */}
                      <button
                        onClick={() => setSwapModalCategory(slot.key)}
                        className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1 border border-emerald-200/60"
                        title="Swap with another meal option"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>{language === 'bn' ? 'বদলান' : 'Swap'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Food Card Body */}
                  <div
                    onClick={() => setFoodDetailModal(food)}
                    className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-50/40 via-teal-50/30 to-white border border-slate-100 hover:border-emerald-200 transition-all cursor-pointer space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="text-2xl p-2 rounded-2xl bg-white shadow-2xs border border-slate-100">
                          {food.emoji || '🍲'}
                        </span>
                        <div>
                          <h3 className="text-sm sm:text-base font-extrabold text-slate-900 group-hover:text-emerald-700 transition-colors">
                            {language === 'bn' ? food.nameBn : food.nameEn}
                          </h3>
                          <span className="text-[11px] text-slate-500 font-medium">
                            {language === 'bn' ? food.nameEn : food.nameBn}
                          </span>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-base font-black text-emerald-700 block">
                          ৳{formatNumber(food.estimatedPriceBdt)}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          ~{formatNumber(food.caloriesApprox || 300)} kcal
                        </span>
                      </div>
                    </div>

                    {/* Nutrition Highlight Tag */}
                    <div className="p-2 rounded-xl bg-white/90 border border-slate-100/80 text-[11px] text-slate-700 font-medium flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span className="truncate">
                        {language === 'bn' ? food.nutritionHighlights.bn : food.nutritionHighlights.en}
                      </span>
                    </div>
                  </div>

                  {/* Preparation Tip summary */}
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    <strong className="text-slate-700">
                      {language === 'bn' ? 'টিপস: ' : 'Quick tip: '}
                    </strong>
                    {language === 'bn' ? food.preparationTip.bn : food.preparationTip.en}
                  </p>
                </div>

                {/* Footer action */}
                <div className="pt-3 mt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-[11px] font-semibold text-slate-400">
                    {language === 'bn' ? 'মাসিকের উপকারিতা জানুন' : 'Click card for recipe details'}
                  </span>
                  <button
                    onClick={() => setFoodDetailModal(food)}
                    className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 cursor-pointer"
                  >
                    <span>{language === 'bn' ? 'বিস্তারিত' : 'Details'}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* IN-FEED SPONSORED PLACEMENT (Non-intrusive, scrolls with page) */}
      <NativeAdCard placement="diet" />

      {/* 5. Diet Do's and Don'ts */}
      <Card className="p-5 sm:p-6 bg-white/95 border-slate-200/80 rounded-3xl shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
            {language === 'bn' ? 'ডায়েট করণীয় ও বর্জনীয় (Do’s & Don’ts)' : 'Diet Do’s & Don’ts'}
          </h3>
          <Badge variant="teal">
            {language === 'bn' ? 'সংক্ষিপ্ত নির্দেশিকা' : 'Quick Guide'}
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Do's */}
          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-800">
              <ThumbsUp className="w-4 h-4 text-emerald-600" />
              <span>{language === 'bn' ? 'করণীয় (Do’s)' : 'Do’s'}</span>
            </div>
            <ul className="space-y-2 text-xs text-slate-700">
              {DIET_DOS_AND_DONTS.dos.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="font-medium leading-snug">
                    {language === 'bn' ? item.bn : item.en}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Don'ts */}
          <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200/80 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-rose-800">
              <ThumbsDown className="w-4 h-4 text-rose-600" />
              <span>{language === 'bn' ? 'বর্জনীয় (Don’ts)' : 'Don’ts'}</span>
            </div>
            <ul className="space-y-2 text-xs text-slate-700">
              {DIET_DOS_AND_DONTS.donts.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span className="font-medium leading-snug">
                    {language === 'bn' ? item.bn : item.en}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>

      {/* SWAP MEAL MODAL */}
      <Modal
        isOpen={!!swapModalCategory}
        onClose={() => setSwapModalCategory(null)}
        title={
          swapModalCategory
            ? language === 'bn'
              ? `${swapModalCategory === 'breakfast' ? 'সকালের নাস্তা' : swapModalCategory === 'lunch' ? 'দুপুরের খাবার' : swapModalCategory === 'snacks' ? 'বিকেলের নাস্তা' : 'রাতের খাবার'} এর বিকল্প খাবার`
              : `Swap ${swapModalCategory.toUpperCase()} Options`
            : ''
        }
        description={
          language === 'bn'
            ? 'আপনার বাজেট ও সাইকেল পর্বের সাথে মানানসই যেকোনো একটি খাবার বেছে নিন।'
            : 'Choose any alternate meal that fits your taste and today’s budget.'
        }
        maxWidth="lg"
      >
        {swapModalCategory && (
          <div className="space-y-3">
            {BANGLADESHI_FOODS.filter((f) => f.category === swapModalCategory).map((food) => {
              const isCurrentlySelected = selectedMeals[swapModalCategory] === food.id;
              return (
                <div
                  key={food.id}
                  onClick={() => handleSwapSelect(food)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                    isCurrentlySelected
                      ? 'bg-emerald-50/80 border-emerald-400 ring-1 ring-emerald-400'
                      : 'bg-white border-slate-200 hover:border-emerald-300 hover:bg-slate-50/60'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl p-2 rounded-xl bg-slate-50 border border-slate-100">
                      {food.emoji || '🍲'}
                    </span>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-extrabold text-slate-900">
                          {language === 'bn' ? food.nameBn : food.nameEn}
                        </h4>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                          {food.budgetTier}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">
                        {language === 'bn' ? food.nutritionHighlights.bn : food.nutritionHighlights.en}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-base font-black text-emerald-700 block">
                      ৳{formatNumber(food.estimatedPriceBdt)}
                    </span>
                    {isCurrentlySelected ? (
                      <span className="text-[11px] font-bold text-emerald-600 flex items-center justify-end gap-1 mt-1">
                        <Check className="w-3.5 h-3.5" />
                        {language === 'bn' ? 'বর্তমান' : 'Selected'}
                      </span>
                    ) : (
                      <span className="text-[11px] font-semibold text-slate-400 mt-1 block">
                        {language === 'bn' ? 'বেছে নিন' : 'Select'}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Modal>

      {/* DETAIL FOOD ITEM MODAL */}
      <Modal
        isOpen={!!foodDetailModal}
        onClose={() => setFoodDetailModal(null)}
        title={
          foodDetailModal
            ? language === 'bn'
              ? `${foodDetailModal.emoji || '🍲'} ${foodDetailModal.nameBn}`
              : `${foodDetailModal.emoji || '🍲'} ${foodDetailModal.nameEn}`
            : ''
        }
        description={
          foodDetailModal
            ? language === 'bn'
              ? foodDetailModal.nameEn
              : foodDetailModal.nameBn
            : ''
        }
        maxWidth="md"
      >
        {foodDetailModal && (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-2xl bg-emerald-50/70 border border-emerald-100">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  {language === 'bn' ? 'আনুমানিক মূল্য' : 'Estimated Price'}
                </span>
                <span className="text-xl font-black text-emerald-800">
                  ৳{formatNumber(foodDetailModal.estimatedPriceBdt)} BDT
                </span>
              </div>

              <div className="text-right">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  {language === 'bn' ? 'ক্যালরি' : 'Energy'}
                </span>
                <span className="text-sm font-bold text-slate-700">
                  ~{formatNumber(foodDetailModal.caloriesApprox || 350)} kcal
                </span>
              </div>
            </div>

            {/* Nutrition highlight */}
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                {language === 'bn' ? 'পুষ্টি উপাদানসমূহ:' : 'Nutritional Highlights:'}
              </span>
              <div className="p-3 rounded-2xl bg-white border border-slate-200 text-xs text-slate-800 font-medium">
                {language === 'bn'
                  ? foodDetailModal.nutritionHighlights.bn
                  : foodDetailModal.nutritionHighlights.en}
              </div>
            </div>

            {/* Preparation Tip */}
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                {language === 'bn' ? 'সহজ রান্নার পদ্ধতি:' : 'Preparation Tip:'}
              </span>
              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-2xl border border-slate-100">
                {language === 'bn'
                  ? foodDetailModal.preparationTip.bn
                  : foodDetailModal.preparationTip.en}
              </p>
            </div>

            {/* Health benefits for Menstrual Cycle */}
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                {language === 'bn' ? 'মাসিকে এই খাবারের সুফল:' : 'Cycle Health Benefits:'}
              </span>
              <p className="text-xs text-slate-600 leading-relaxed bg-emerald-50/40 p-3 rounded-2xl border border-emerald-100/60">
                {language === 'bn'
                  ? foodDetailModal.benefits.bn
                  : foodDetailModal.benefits.en}
              </p>
            </div>

            <div className="flex justify-end pt-2">
              <Button variant="primary" onClick={() => setFoodDetailModal(null)}>
                {language === 'bn' ? 'ঠিক আছে' : 'Close'}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
