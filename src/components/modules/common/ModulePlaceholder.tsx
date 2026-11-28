import React from 'react';
import {
  Calendar,
  Smile,
  HeartHandshake,
  UtensilsCrossed,
  Stethoscope,
  BookOpenCheck,
  ArrowLeft,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../common/Card';
import { Button } from '../../common/Button';
import { Badge } from '../../common/Badge';
import { AppModule } from '../../../types';
import { useLanguage } from '../../../context/LanguageContext';

interface ModulePlaceholderProps {
  module: AppModule;
  onBack: () => void;
}

export const ModulePlaceholder: React.FC<ModulePlaceholderProps> = ({ module, onBack }) => {
  const { language } = useLanguage();

  const moduleMeta: Record<
    string,
    {
      titleEn: string;
      titleBn: string;
      phase: string;
      icon: React.ReactNode;
      color: string;
      descEn: string;
      descBn: string;
      featuresEn: string[];
      featuresBn: string[];
    }
  > = {
    tracker: {
      titleEn: '1. Period Tracker',
      titleBn: '১. পিরিয়ড ট্র্যাকার',
      phase: 'Phase 3 Milestone',
      icon: <Calendar className="w-8 h-8 text-rose-500" />,
      color: 'bg-rose-50 border-rose-200',
      descEn: 'A full monthly interactive menstrual cycle calendar with past records, estimated fertile window, and period log management.',
      descBn: 'মাসিক চক্রের সম্পূর্ণ ক্যালেন্ডার, ওভুলেশন দিনসমূহ ও অতীত রেকর্ড পরিচালনার ব্যবস্থা।',
      featuresEn: [
        'Interactive full monthly calendar with bleed day indicators',
        'Dynamic cycle phase calculator & fertile window estimation',
        'Add, edit, and delete cycle history logs',
        'Upcoming period notifications and custom reminder offsets',
      ],
      featuresBn: [
        'পূর্ণাঙ্গ মাসিক ক্যালেন্ডার ও রক্তক্ষরণ নির্দেশক',
        'ডায়নামিক সাইকেল পর্ব ও উর্বর দিন গণনা',
        'পিরিয়ড ইতিহাস যোগ, পরিবর্তন ও মুছে ফেলার সুযোগ',
        'আসন্ন পিরিয়ড অ্যালার্ট ও রিমাইন্ডার সেটিংস',
      ],
    },
    mood: {
      titleEn: '2. Mood & Symptom Tracker',
      titleBn: '২. মুড ও লক্ষণ ট্র্যাকার',
      phase: 'Phase 4 Milestone',
      icon: <Smile className="w-8 h-8 text-amber-500" />,
      color: 'bg-amber-50 border-amber-200',
      descEn: 'Daily emotional and somatic symptom logging with multi-select tags, intensity ratings, and frequency charts.',
      descBn: 'দৈনিক মেজাজ ও শারীরিক লক্ষণ লগিং, তীব্রতা পরিমাপ ও সাপ্তাহিক গ্রাফ বিশ্লেষণ।',
      featuresEn: [
        '7 distinct mood selectors with intuitive visual cues',
        '9 symptom categories with 3-tier severity rating',
        'Weekly and monthly frequency charts powered by Recharts',
        'Non-diagnostic holistic wellness tips based on symptoms',
      ],
      featuresBn: [
        '৭টি ভিন্ন মুড নির্বাচন সহজ আইকনসহ',
        '৯টি শারীরিক লক্ষণের ৩ মাত্রার তীব্রতা রেটিং',
        'সাপ্তাহিক ও মাসিক গ্রাফ চার্ট (Recharts)',
        'লক্ষণভিত্তিক সামগ্রিক স্বাস্থ্য পরামর্শ',
      ],
    },
    pain: {
      titleEn: '3. Pain Management Hub',
      titleBn: '৩. ব্যথা ব্যবস্থাপনা কেন্দ্র',
      phase: 'Phase 5 Milestone',
      icon: <HeartHandshake className="w-8 h-8 text-pink-500" />,
      color: 'bg-pink-50 border-pink-200',
      descEn: 'Evidence-based menstrual pain center with heat therapy, acupressure, gentle movement, and doctor consultation flags.',
      descBn: 'মাসিক ব্যথা উপশমের নির্ভরযোগ্য তথ্যভাণ্ডার, গরম সেঁক, ব্যায়াম ও সতর্কতা লক্ষণ।',
      featuresEn: [
        'Searchable knowledge base with categories and reading times',
        'Safe self-care guidance: warm compress, herbal tea, yoga poses',
        'Article bookmarking saved directly in browser localStorage',
        'Medically reviewed danger signs for doctor consultation',
      ],
      featuresBn: [
        'অনুসন্ধানযোগ্য তথ্যভাণ্ডার ও পড়ার আনুমানিক সময়',
        'নিরাপদ ঘরোয়া যত্ন: গরম সেঁক, আদা চা ও হালকা যোগব্যায়াম',
        'ব্রাউজারে সরাসরি বুকমার্ক সংরক্ষণের সুবিধা',
        'কখন চিকিৎসকের পরামর্শ নিতে হবে তার স্পষ্ট দিকনির্দেশনা',
      ],
    },
    diet: {
      titleEn: '4. Budget-Based Diet Planner',
      titleBn: '৪. পুষ্টি ও ডায়েট প্ল্যানার',
      phase: 'Phase 6 Milestone',
      icon: <UtensilsCrossed className="w-8 h-8 text-teal-500" />,
      color: 'bg-teal-50 border-teal-200',
      descEn: 'Cycle-synced nutrition customized to Bangladeshi staple ingredients and daily budgets in BDT (৳).',
      descBn: 'সাইকেল অনুযায়ী দেশি খাবারের পুষ্টি পরিকল্পনা ও টাকার (৳) সাশ্রয়ী বাজেট।',
      featuresEn: [
        '3 budget tiers: Low (৳100–150), Medium (৳200–350), Flexible (৳400+)',
        'Local foods: Kachu shak, dal, local eggs, tilapia, seasonal fruits',
        '4-meal daily generation (Breakfast, Lunch, Snacks, Dinner) with 1-click swap',
        'Daily cost calculation and favorite meal bookmarks',
      ],
      featuresBn: [
        '৩টি বাজেট টিয়ার: সাশ্রয়ী (৳১০০–১৫০), মাঝারি (৳২০০–৩৫০), উন্নত (৳৪০০+)',
        'দেশি খাবার: কচু শাক, ডাল, ডিম, দেশি মাছ ও মৌসুমি ফলমূল',
        '৪ বেলার খাবার পরিকল্পনা ও ১-ট্যাপে পরিবর্তনের সুবিধা',
        'দৈনিক খরচ গণনা ও পছন্দের খাবার সংরক্ষণ',
      ],
    },
    disorders: {
      titleEn: '5. Menstrual Disorder Guide',
      titleBn: '৫. মাসিক সমস্যা নির্দেশিকা',
      phase: 'Phase 7 Milestone',
      icon: <Stethoscope className="w-8 h-8 text-purple-500" />,
      color: 'bg-purple-50 border-purple-200',
      descEn: 'Educational guides for PCOS, Endometriosis, Dysmenorrhea, and PMS with self-reflection checklists.',
      descBn: 'পিসিওএস, এন্ডোমেট্রিওসিস, অনিয়মিত পিরিয়ড ও জটিলতার পূর্ণ নির্দেশিকা।',
      featuresEn: [
        'In-depth articles covering symptoms, causes, and lifestyle tips',
        'Myths vs. Facts debunking cultural taboos in Bangladesh',
        'Symptom self-reflection checklists for clinical discussions',
        'Daily wellness habit tracker for hormonal health',
      ],
      featuresBn: [
        'লক্ষণ, সম্ভাব্য কারণ ও স্বাস্থ্যকর অভ্যাসের বিস্তারিত গাইড',
        'কুসংস্কার বনাম বৈজ্ঞানিক সত্য (Myths vs Facts)',
        'ডাক্তারকে জানানোর জন্য চেকলিস্ট',
        'হরমোনের ভারসাম্য রক্ষায় দৈনিক সুস্থতার অভ্যাস ট্র্যাকার',
      ],
    },
    education: {
      titleEn: '6. Menstrual Education & Quizzes',
      titleBn: '৬. মাসিক শিক্ষা ও কুইজ',
      phase: 'Phase 8 Milestone',
      icon: <BookOpenCheck className="w-8 h-8 text-indigo-500" />,
      color: 'bg-indigo-50 border-indigo-200',
      descEn: 'Bite-sized illustrated modules in Bangla & English with interactive quizzes, scorecards, and learning progress.',
      descBn: 'বাংলা ও ইংরেজিতে সহজ পাঠ, সচিত্র ব্যাখ্যা ও আকর্ষণীয় কুইজ স্কোরিং।',
      featuresEn: [
        'Bite-sized modules: Basics, Cycle biology, Hygiene, and Myths',
        'Interactive multiple-choice quizzes with instant answer feedback',
        'Scorecard calculation & lesson completion badges',
        'Reading progress tracking saved to localStorage',
      ],
      featuresBn: [
        'সংক্ষিপ্ত পাঠ: শারীরতত্ত্ব, স্বাস্থ্যবিধি ও ভুল ধারণা দূরীকরণ',
        'তাৎক্ষণিক ফলাফলসহ বহু নির্বাচনী কুইজ প্রতিযোগিতা',
        'স্কোরকার্ড ও পাঠ সমাপ্তি ট্র্যাকিং',
        'ব্রাউজারে পড়াশোনার অগ্রগতি সংরক্ষণ',
      ],
    },
  };

  const current = moduleMeta[module] || moduleMeta.tracker;

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-200">
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          leftIcon={<ArrowLeft className="w-4 h-4" />}
        >
          {language === 'bn' ? 'ড্যাশবোর্ডে ফিরুন' : 'Back to Dashboard'}
        </Button>
        <Badge variant="rose">{current.phase}</Badge>
      </div>

      <Card className="p-8 bg-white border-rose-100 space-y-6">
        <div className="flex items-start gap-4">
          <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-100 shrink-0">
            {current.icon}
          </div>
          <div className="space-y-1">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              {language === 'bn' ? current.titleBn : current.titleEn}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {language === 'bn' ? current.descBn : current.descEn}
            </p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-gradient-to-r from-rose-50/70 via-purple-50/50 to-teal-50/50 border border-rose-100/60 space-y-3">
          <div className="flex items-center gap-2 text-rose-700">
            <Sparkles className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">
              {language === 'bn' ? 'মডিউল বৈশিষ্ট্যসমূহ (পরিকল্পিত)' : 'Milestone Feature Scope'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {(language === 'bn' ? current.featuresBn : current.featuresEn).map((feat, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="text-xs text-slate-400">
            {language === 'bn'
              ? 'পরবর্তী ধাপে এই মডিউলের সম্পূর্ণ ইন্টারঅ্যাক্টিভ সংস্করণ তৈরি হবে।'
              : 'Full interactive implementation will be deployed in this phase sequence.'}
          </span>
          <Button variant="primary" size="sm" onClick={onBack}>
            {language === 'bn' ? 'ড্যাশবোর্ডে কাজ চালিয়ে যান' : 'Continue on Dashboard'}
          </Button>
        </div>
      </Card>
    </div>
  );
};
