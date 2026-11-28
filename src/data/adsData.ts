export type AdPlacement =
  | 'dashboard'
  | 'tracker'
  | 'mood'
  | 'pain'
  | 'diet'
  | 'disorders'
  | 'education';

export interface NativeAd {
  id: string;
  placement: AdPlacement;
  sponsorName: string;
  sponsorDomain: string;
  emoji: string;
  badgeEn: string;
  badgeBn: string;
  titleEn: string;
  titleBn: string;
  descriptionEn: string;
  descriptionBn: string;
  ctaLabelEn: string;
  ctaLabelBn: string;
  ctaUrl: string;
  accentColor: 'rose' | 'teal' | 'purple' | 'amber' | 'indigo';
  contextReasonEn: string;
  contextReasonBn: string;
  status?: 'active' | 'paused';
  createdAt?: string;
}

export const NATIVE_ADS_CATALOG: NativeAd[] = [
  {
    id: 'ad-dashboard-telehealth',
    placement: 'dashboard',
    sponsorName: 'Maya Care Bangladesh',
    sponsorDomain: 'maya.com.bd',
    emoji: '🩺',
    badgeEn: 'Women’s Telehealth',
    badgeBn: 'নারী টেলি-হেলথ',
    titleEn: '24/7 Confidential Female Gynecologist Consultation',
    titleBn: '২৪/৭ গোপনীয় নারী গাইনিকোলজিস্ট পরামর্শ',
    descriptionEn:
      'Have questions about irregular cycles, cramps, or PCOS? Chat privately with BMDC-certified female doctors in Bangla from home.',
    descriptionBn:
      'অনিয়মিত পিরিয়ড, ব্যথা বা পিসিওএস নিয়ে প্রশ্ন আছে? ঘরে বসেই বিএমডিসি নিবন্ধিত নারী চিকিৎসকের সাথে বাংলায় গোপনীয় পরামর্শ নিন।',
    ctaLabelEn: 'Consult Online',
    ctaLabelBn: 'অনলাইন পরামর্শ নিন',
    ctaUrl: 'https://www.maya.com.bd',
    accentColor: 'rose',
    contextReasonEn:
      'Shown because you are viewing your cycle overview. Your personal cycle logs and health data are never shared with advertisers.',
    contextReasonBn:
      'আপনার সাইকেল ওভারভিউ দেখার ভিত্তিতে এটি প্রদর্শিত হয়েছে। আপনার ব্যক্তিগত পিরিয়ড বা স্বাস্থ্য তথ্য কখনোই বিজ্ঞাপনদাতার সাথে শেয়ার করা হয় না।',
  },
  {
    id: 'ad-tracker-organic-pads',
    placement: 'tracker',
    sponsorName: 'Joya & PureCotton BD',
    sponsorDomain: 'purecotton.com.bd',
    emoji: '🌸',
    badgeEn: 'Period Care Partner',
    badgeBn: 'পিরিয়ড কেয়ার পার্টনার',
    titleEn: '100% Organic Cotton Rash-Free Overnight Pads',
    titleBn: '১০০% অর্গানিক কটন র‍্যাশ-ফ্রি ওভারনাইট প্যাড',
    descriptionEn:
      'Chlorine-free, breathable organic cotton pads designed for sensitive skin and heavy flow nights—delivered discreetly across Bangladesh.',
    descriptionBn:
      'সংবেদনশীল ত্বক ও ভারী ফ্লো-এর রাতের জন্য ক্লোরিন-মুক্ত ও আরামদায়ক অর্গানিক কটন প্যাড—সারা বাংলাদেশে গোপনীয় ডেলিভারি।',
    ctaLabelEn: 'Explore Care Kits',
    ctaLabelBn: 'কেয়ার কিট দেখুন',
    ctaUrl: 'https://www.chaldal.com',
    accentColor: 'rose',
    contextReasonEn:
      'Shown based on the Period Tracker page topic. Your calendar dates and flow records stay 100% private on your device.',
    contextReasonBn:
      'পিরিয়ড ট্র্যাকার পেজের বিষয়ের ওপর ভিত্তি করে দেখানো হয়েছে। আপনার ক্যালেন্ডারের তারিখ ও ফ্লো তথ্য সম্পূর্ণ আপনার ডিভাইসেই সুরক্ষিত থাকে।',
  },
  {
    id: 'ad-mood-herbal-tea',
    placement: 'mood',
    sponsorName: 'Kazi & Kazi Wellness',
    sponsorDomain: 'kazitea.com',
    emoji: '🍵',
    badgeEn: 'Organic Calm',
    badgeBn: 'অর্গানিক প্রশান্তি',
    titleEn: 'Caffeine-Free Chamomile & Tulsi PMS Relief Tea',
    titleBn: 'ক্যাফেইন-মুক্ত ক্যামোমাইল ও তুলসী পিএমএস রিলিফ চা',
    descriptionEn:
      'Handpicked organic herbal infusions from Panchagarh to soothe luteal-phase anxiety, bloating, and restless sleep naturally.',
    descriptionBn:
      'পঞ্চগড়ের অর্গানিক ভেষজ চা যা লুটিয়াল পর্বের মানসিক চাপ, পেট ফাঁপা ও অনিদ্রা প্রাকৃতিকভাবে কমাতে সহায়ক।',
    ctaLabelEn: 'View Herbal Blends',
    ctaLabelBn: 'ভেষজ চা দেখুন',
    ctaUrl: 'https://www.kazitea.com',
    accentColor: 'teal',
    contextReasonEn:
      'Shown contextually on the Mood & Symptom page. Your mood entries are never shared.',
    contextReasonBn:
      'মুড ও লক্ষণ পেজের প্রাসঙ্গিকতায় দেখানো হয়েছে। আপনার মুড লগ কখনোই শেয়ার করা হয় না।',
  },
  {
    id: 'ad-pain-warm-compress',
    placement: 'pain',
    sponsorName: 'Sukun Comfort Care',
    sponsorDomain: 'sukun.bd',
    emoji: '🔥',
    badgeEn: 'Cramp Relief Gear',
    badgeBn: 'ব্যথা উপশম পণ্য',
    titleEn: 'Rechargeable Cordless Heating Belt for Period Cramps',
    titleBn: 'পিরিয়ডের ব্যথা কমাতে রিচার্জেবল কর্ডলেস হিটিং বেল্ট',
    descriptionEn:
      '3-level gentle warmth + soft vibration therapy that wraps comfortably under clothes while studying or working.',
    descriptionBn:
      'পড়াশোনা বা কাজের সময় পোশাকের নিচে আরামদায়কভাবে ব্যবহারযোগ্য ৩-ধাপের মৃদু তাপ ও ভাইব্রেশন হিটিং বেল্ট।',
    ctaLabelEn: 'See Details',
    ctaLabelBn: 'বিস্তারিত দেখুন',
    ctaUrl: 'https://www.daraz.com.bd',
    accentColor: 'amber',
    contextReasonEn:
      'Shown contextually on the Pain Relief page. Your pain intensity ratings stay private.',
    contextReasonBn:
      'ব্যথা উপশম পেজের প্রাসঙ্গিকতায় দেখানো হয়েছে। আপনার ব্যথার মাত্রার তথ্য সম্পূর্ণ গোপন থাকে।',
  },
  {
    id: 'ad-diet-fresh-groceries',
    placement: 'diet',
    sponsorName: 'Khaas Food Bangladesh',
    sponsorDomain: 'khaasfood.com',
    emoji: '🥬',
    badgeEn: 'Fresh Nutrition',
    badgeBn: 'তাজা পুষ্টি',
    titleEn: 'Farm-Fresh Iron-Rich Greens, Deshi Eggs & Dates',
    titleBn: 'খামারের তাজা শাকসবজি, দেশি ডিম ও খেজুর',
    descriptionEn:
      'Affordable chemical-free Bangladeshi staples—kachu shak, red lentils, and blackstrap molasses—delivered to your kitchen.',
    descriptionBn:
      'সাশ্রয়ী মূল্যে ফরমালিন-মুক্ত দেশীয় কচু শাক, মসুর ডাল, দেশি ডিম ও খেজুর সরাসরি আপনার বাসায়।',
    ctaLabelEn: 'Shop Fresh Staples',
    ctaLabelBn: 'তাজা খাবার দেখুন',
    ctaUrl: 'https://www.khaasfood.com',
    accentColor: 'teal',
    contextReasonEn:
      'Shown contextually on the Budget Diet Planner. Your budget preferences stay on your device.',
    contextReasonBn:
      'বাজেট ডায়েট প্ল্যানার পেজের প্রাসঙ্গিকতায় দেখানো হয়েছে। আপনার বাজেট পছন্দ আপনার ডিভাইসেই থাকে।',
  },
  {
    id: 'ad-disorders-lab-test',
    placement: 'disorders',
    sponsorName: 'Praava Health',
    sponsorDomain: 'praavahealth.com',
    emoji: '🧪',
    badgeEn: 'Home Diagnostics',
    badgeBn: 'হোম ল্যাব টেস্ট',
    titleEn: 'At-Home PCOS & Thyroid Hormone Screening Package',
    titleBn: 'ঘরে বসেই পিসিওএস ও থাইরয়েড হরমোন টেস্ট প্যাকেজ',
    descriptionEn:
      'Trained female phlebotomists collect samples at your doorstep in Dhaka with digital reports reviewed by specialists.',
    descriptionBn:
      'ঢাকায় দক্ষ নারী টেকনিশিয়ান দ্বারা বাসা থেকে স্যাম্পল সংগ্রহ এবং বিশেষজ্ঞ ডাক্তার দ্বারা ডিজিটাল রিপোর্ট পর্যালোচনা।',
    ctaLabelEn: 'View Lab Packages',
    ctaLabelBn: 'ল্যাব প্যাকেজ দেখুন',
    ctaUrl: 'https://www.praavahealth.com',
    accentColor: 'purple',
    contextReasonEn:
      'Shown contextually on the Menstrual Disorders Guide. Your self-screening answers are never shared.',
    contextReasonBn:
      'রোগ নির্দেশিকা পেজের প্রাসঙ্গিকতায় দেখানো হয়েছে। আপনার স্ক্রিনিং উত্তর কখনোই শেয়ার করা হয় না।',
  },
  {
    id: 'ad-education-reusable-care',
    placement: 'education',
    sponsorName: 'Shukhi Sustainable Care',
    sponsorDomain: 'shukhi.org.bd',
    emoji: '♻️',
    badgeEn: 'Eco Hygiene',
    badgeBn: 'পরিবেশবান্ধব স্বাস্থ্যবিধি',
    titleEn: 'Medical-Grade Menstrual Cups & Washable Cloth Pads',
    titleBn: 'মেডিকেল-গ্রেড মেনস্ট্রুয়াল কাপ ও ধোয়াযোগ্য কটন প্যাড',
    descriptionEn:
      'Save up to ৳3,000/year with safe, reusable menstrual hygiene products backed by Bangla video usage guides.',
    descriptionBn:
      'নিরাপদ ও পুনর্ব্যবহারযোগ্য স্বাস্থ্যসম্মত পণ্য ব্যবহার করে বছরে ৩,০০০ টাকা পর্যন্ত সাশ্রয় করুন, সাথে থাকছে বাংলা গাইড।',
    ctaLabelEn: 'Learn More',
    ctaLabelBn: 'আরও জানুন',
    ctaUrl: 'https://www.shukhi.org.bd',
    accentColor: 'indigo',
    contextReasonEn:
      'Shown contextually in the Menstrual Literacy Hub. Your quiz progress is never shared.',
    contextReasonBn:
      'মাসিক শিক্ষা কেন্দ্রের প্রাসঙ্গিকতায় দেখানো হয়েছে। আপনার কুইজের ফলাফল কখনোই শেয়ার করা হয় না।',
  },
];
