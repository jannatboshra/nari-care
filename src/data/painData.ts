export interface PainRemedy {
  id: string;
  titleEn: string;
  titleBn: string;
  category: 'heat' | 'exercise' | 'tea' | 'diet' | 'relaxation' | 'medical';
  painLevelSuitability: (1 | 2 | 3 | 4 | 5)[];
  timeMinutes: number;
  difficulty: 'easy' | 'moderate';
  emoji: string;
  tagColor: string;
  summaryEn: string;
  summaryBn: string;
  stepsEn: string[];
  stepsBn: string[];
  benefitsEn: string[];
  benefitsBn: string[];
  precautionsEn: string[];
  precautionsBn: string[];
}

export interface DoctorQuestion {
  questionEn: string;
  questionBn: string;
  rationaleEn: string;
  rationaleBn: string;
}

export interface RedFlagSymptom {
  symptomEn: string;
  symptomBn: string;
  urgency: 'immediate' | 'within_24h' | 'schedule_appointment';
  explanationEn: string;
  explanationBn: string;
}

export const PAIN_REMEDIES: PainRemedy[] = [
  {
    id: 'heat-water-bag',
    titleEn: 'Warm Water Bottle or Heating Pad',
    titleBn: 'গরম পানির ব্যাগ বা হিটিং প্যাড সেঁক',
    category: 'heat',
    painLevelSuitability: [1, 2, 3, 4, 5],
    timeMinutes: 15,
    difficulty: 'easy',
    emoji: '🔥',
    tagColor: 'from-rose-500/10 to-orange-500/10 text-rose-700 border-rose-200',
    summaryEn: 'Applying gentle heat dilates blood vessels, boosts pelvic circulation, and relaxes the contracting uterine muscles.',
    summaryBn: 'তলপেটে হালকা গরম সেঁক দিলে রক্ত চলাচল স্বাভাবিক হয় এবং জরায়ুর পেশির সংকোচন বা ক্র্যাম্প শিথিল হয়।',
    stepsEn: [
      'Fill a hot water bottle with warm (not boiling) water, or set an electric heating pad to low-medium.',
      'Wrap the hot bottle in a soft cotton towel to protect sensitive skin from direct burns.',
      'Place it over your lower abdomen or lower back while resting in a reclined position.',
      'Apply heat continuously for 15–20 minutes at a time. Rest for 10 minutes before re-applying if needed.'
    ],
    stepsBn: [
      'একটি গরম পানির ব্যাগে সহনীয় গরম পানি নিন, অথবা হিটিং প্যাডটি মাঝারি তাপে রাখুন।',
      'ত্বক সরাসরি পুড়ে যাওয়া থেকে রক্ষা করতে বোতলটির ওপর একটি সুতি পাতলা তোয়ালে জড়িয়ে নিন।',
      'বিছানায় আরাম করে শুয়ে এটি তলপেটে বা পিঠের নিচের অংশে রাখুন।',
      'একটানা ১৫–২০ মিনিট সেঁক দিন। প্রয়োজন হলে ১০ মিনিট বিরতি দিয়ে পুনরায় দিতে পারেন।'
    ],
    benefitsEn: [
      'Clinically proven to be as effective as standard OTC pain relievers (NSAIDs).',
      'Fast-acting relief within 10–15 minutes with zero pharmaceutical side effects.',
      'Soothes accompanying lower back stiffness and pelvic tension.'
    ],
    benefitsBn: [
      'সাধারণ ব্যথানাশক ঔষধের মতই কার্যকর বলে চিকিৎসাবিজ্ঞানে প্রমাণিত।',
      'কোনো পার্শ্বপ্রতিক্রিয়া ছাড়াই ১০-১৫ মিনিটের মধ্যে দ্রুত স্বস্তি মেলে।',
      'তলপেটের পাশাপাশি কোমরের অবশ ভাব ও পেশির টান দূর করে।'
    ],
    precautionsEn: [
      'Never apply boiling water directly or fall asleep with an electric heating pad turned on high.',
      'Check skin periodically for redness or irritation.'
    ],
    precautionsBn: [
      'কখনই ফুটন্ত গরম পানি ব্যবহার করবেন না এবং হিটিং প্যাড চালু রেখে ঘুমিয়ে পড়বেন না।',
      'ত্বকে অতিরিক্ত লালচে ভাব বা জ্বালাপোড়া দেখা দিলে সাথে সাথে সেঁক বন্ধ করুন।'
    ]
  },
  {
    id: 'herbal-ginger-tea',
    titleEn: 'Fresh Ginger & Honey Infusion (আদা চা)',
    titleBn: 'আদা ও মধুর উষ্ণ ভেষজ চা',
    category: 'tea',
    painLevelSuitability: [1, 2, 3, 4],
    timeMinutes: 10,
    difficulty: 'easy',
    emoji: '🫖',
    tagColor: 'from-amber-500/10 to-yellow-500/10 text-amber-800 border-amber-200',
    summaryEn: 'Fresh ginger contains gingerols that actively inhibit pro-inflammatory prostaglandins responsible for painful uterine contractions.',
    summaryBn: 'আদায় থাকা জিঞ্জেরল উপাদান পিরিয়ডের ব্যথার জন্য দায়ী প্রোস্টাগ্ল্যান্ডিন হরমোনের অতিরিক্ত নিঃসরণ কমায়।',
    stepsEn: [
      'Crush a 1-inch piece of fresh peeled ginger root.',
      'Boil it in 2 cups of clean drinking water for 5–7 minutes until fragrant.',
      'Strain into your favorite mug and stir in half a teaspoon of pure honey and a squeeze of fresh lemon.',
      'Sip slowly while the brew is pleasantly warm, ideally 2–3 times a day during menstruation.'
    ],
    stepsBn: [
      '১ ইঞ্চি পরিমাণ টাটকা আদা ভালো করে ধুয়ে কুচি বা থেঁতো করে নিন।',
      '২ কাপ পানিতে আদা দিয়ে মাঝারি আঁচে ৫–৭ মিনিট ভালো করে ফুটিয়ে নিন।',
      'ছেঁকে নিয়ে এতে আধা চা-চামচ খাঁটি মধু এবং সামান্য লেবুর রস মিশিয়ে নিন।',
      'ধীরে ধীরে চুমুক দিয়ে উষ্ণ অবস্থায় পান করুন। দিনে ২–৩ বার খেলে ভালো ফলাফল পাওয়া যায়।'
    ],
    benefitsEn: [
      'Natural anti-inflammatory agent comparable to mefenamic acid/ibuprofen.',
      'Relieves period-associated nausea, upset stomach, and bloating.',
      'Gentle warming sensation soothes the gut and whole body.'
    ],
    benefitsBn: [
      'প্রাকৃতিক প্রদাহনাশক হিসেবে ঔষধের মতোই কাজ করে।',
      'মাসিকের সময় বমি বমি ভাব, পেট ফাঁপা ও হজমের সমস্যা দূর করে।',
      'শরীরে স্বস্তিদায়ক উষ্ণতা ছড়ায় এবং ক্লান্তি কমায়।'
    ],
    precautionsEn: [
      'Do not consume more than 4 cups a day if you have severe acid reflux or gallstones.'
    ],
    precautionsBn: [
      'অতিরিক্ত গ্যাস্ট্রিকের সমস্যা থাকলে খালি পেটে না খেয়ে কিছু হালকা খাওয়ার পর পান করুন।'
    ]
  },
  {
    id: 'stretch-childs-pose',
    titleEn: "Balasana (Child's Pose Rest)",
    titleBn: 'বালাসন (কোমল রিল্যাক্সিং যোগব্যায়াম)',
    category: 'exercise',
    painLevelSuitability: [1, 2, 3],
    timeMinutes: 10,
    difficulty: 'easy',
    emoji: '🧘‍♀️',
    tagColor: 'from-purple-500/10 to-indigo-500/10 text-purple-700 border-purple-200',
    summaryEn: 'A restorative yoga posture that gently elongates the spine, opens the hips, and relieves pelvic congestion.',
    summaryBn: 'একটি আরামদায়ক ইয়োগা ভঙ্গি যা মেরুদণ্ড প্রসারিত করে, পেলভিক অঞ্চলের রক্ত চলাচল বাড়ায় এবং পিঠের টান কমায়।',
    stepsEn: [
      'Kneel on a soft yoga mat or clean bed with your big toes touching and knees comfortably apart.',
      'Exhale and slowly fold your torso forward between your thighs.',
      'Rest your forehead gently on the floor or a soft pillow/bolster.',
      'Extend your arms forward with palms down, or rest them alongside your body.',
      'Breathe deeply into your belly and lower back for 3–5 minutes.'
    ],
    stepsBn: [
      'নরম ম্যাট বা বিছানায় হাঁটু মুড়ে বসুন, দুই পায়ের বুড়ো আঙুল একসাথে রাখুন এবং হাঁটু কিছুটা ফাঁক করুন।',
      'ধীরে ধীরে শ্বাস ছাড়তে ছাড়তে সামনের দিকে শরীর ঝুঁকিয়ে দিন।',
      'কপাল নরম বালিশ বা মেঝের ওপর আলতো করে রাখুন।',
      'হাত দুটি সামনের দিকে ছড়িয়ে দিন অথবা শরীরের দুই পাশে আরামদায়কভাবে রাখুন।',
      'তলপেটে গভীর শ্বাস নিন এবং ৩–৫ মিনিট এই শান্ত ভঙ্গিতে বিশ্রাম নিন।'
    ],
    benefitsEn: [
      'Releases deep tension in the lower lumbar spine and sacrum.',
      'Calms the central nervous system and triggers parasympathetic relaxation.',
      'Takes gravitational pressure off the pelvic organs.'
    ],
    benefitsBn: [
      'কোমরের নিচের অংশের ও মেরুদণ্ডের গভীর চাপ দূর করে।',
      'স্নায়ুতন্ত্রকে শান্ত করে মানসিক দুশ্চিন্তা ও অস্বস্তি কমায়।',
      'তলপেটের অভ্যন্তরীণ অঙ্গগুলোর ওপর থেকে মাধ্যাকর্ষণজনিত চাপ হ্রাস করে।'
    ],
    precautionsEn: [
      'Use a thick cushion under your chest if your knees feel strained.'
    ],
    precautionsBn: [
      'হাঁটুতে ব্যথা থাকলে বুকের নিচে নরম বালিশ বা কুশন ব্যবহার করুন।'
    ]
  },
  {
    id: 'ajwain-water-relief',
    titleEn: 'Warm Ajwain & Cumin Water (জোয়ান-জিরার পানি)',
    titleBn: 'উষ্ণ জোয়ান ও জিরার সিদ্ধ পানি',
    category: 'tea',
    painLevelSuitability: [2, 3, 4],
    timeMinutes: 8,
    difficulty: 'easy',
    emoji: '🌿',
    tagColor: 'from-teal-500/10 to-emerald-500/10 text-teal-800 border-teal-200',
    summaryEn: 'Traditional South Asian botanical remedy using ajwain (carom seeds) containing thymol, known for natural antispasmodic muscle-relaxing effects.',
    summaryBn: 'ঐতিহ্যবাহী দেশীয় ভেষজ উপাদান জোয়ান ও জিরার থাইমল পেশির আকস্মিক খিঁচুনি ও পেটের গ্যাস নিরাময়ে অত্যন্ত কার্যকর।',
    stepsEn: [
      'Add 1 teaspoon of clean ajwain (carom seeds) and 1/2 teaspoon of cumin seeds to 2 cups of water.',
      'Simmer on medium flame for 5 minutes until the water turns golden amber.',
      'Add a pinch of pink rock salt (বিট লবণ) if desired for flavor and electrolytes.',
      'Strain and sip warm after lunch or dinner.'
    ],
    stepsBn: [
      '২ কাপ পানিতে ১ চা-চামচ পরিষ্কার জোয়ান ও আধা চা-চামচ গোটা জিরা দিন।',
      'মাঝারি আঁচে ৫ মিনিট ফুটিয়ে পানির রঙ সোনালী হয়ে আসা পর্যন্ত অপেক্ষা করুন।',
      'স্বাদ ও ইলেকট্রোলাইটের জন্য সামান্য বিট লবণ বা সৈন্ধব লবণ যোগ করতে পারেন।',
      'ছেঁকে নিয়ে হালকা গরম অবস্থায় আহারের পর পান করুন।'
    ],
    benefitsEn: [
      'Potent antispasmodic action relaxes smooth intestinal and uterine muscles.',
      'Rapidly disperses painful trapped gas, indigestion, and abdominal fullness.',
      'Readily available and extremely affordable across Bangladesh kitchens.'
    ],
    benefitsBn: [
      'জরায়ুর অনিয়ন্ত্রিত খিঁচুনি দ্রুত প্রশমিত করতে সহায়তা করে।',
      'মাসিকের সময় সাধারণ পেটের গ্যাস ও পেট ফাঁপার তীব্র অনুভূতি দূর করে।',
      'আমাদের দেশীয় যেকোনো রান্নাঘরে খুবই সহজে ও স্বল্প খরচে পাওয়া যায়।'
    ],
    precautionsEn: [
      'Drink in moderate amounts (1–2 cups max per day).'
    ],
    precautionsBn: [
      'অতিরিক্ত ঘন করবেন না এবং দিনে সর্বোচ্চ ২ কাপের বেশি পান করবেন না।'
    ]
  },
  {
    id: 'stretch-cat-cow',
    titleEn: 'Marjaryasana (Cat-Cow Spine Flow)',
    titleBn: 'মার্জারিয়াসন (মার্জার ও গো-ভঙ্গিমা স্ট্রেচ)',
    category: 'exercise',
    painLevelSuitability: [1, 2, 3],
    timeMinutes: 8,
    difficulty: 'easy',
    emoji: '🐈',
    tagColor: 'from-pink-500/10 to-rose-500/10 text-pink-700 border-pink-200',
    summaryEn: 'Rhythmic spinal flexion and extension synchronized with breath opens up pelvic mobility and massages abdominal organs.',
    summaryBn: 'শ্বাসের সাথে মেরুদণ্ড ওঠা-নামা করানোর এই সহজ ভঙ্গিটি তলপেটের অঙ্গগুলোতে রক্ত সঞ্চালন বৃদ্ধি করে।',
    stepsEn: [
      'Start on all fours with wrists under shoulders and knees directly beneath hips.',
      'Inhale: Drop your belly towards the floor, lift chest and tailbone (Cow Pose).',
      'Exhale: Round your spine up toward the ceiling, tucking your chin to chest (Cat Pose).',
      'Flow gently between these two postures for 10 slow, smooth breath cycles.'
    ],
    stepsBn: [
      'হাত ও হাঁটুর ওপর ভর দিয়ে চারপায়ে দাঁড়ানোর মতো ভঙ্গি নিন। হাত কাঁধের নিচে ও হাঁটু কোমরের সমান রাখুন।',
      'শ্বাস নিতে নিতে পেট নিচের দিকে নামিয়ে বুক ও মুখ সামান্য ওপরে তুলুন (গো-ভঙ্গিমা)।',
      'শ্বাস ছাড়তে ছাড়তে মেরুদণ্ড ধনুকের মতো ওপরে তুলুন এবং থুতনি বুকের কাছে আনুন (বিড়াল-ভঙ্গিমা)।',
      'এভাবে ধীরে ধীরে ১০ বার গভীর শ্বাসের সাথে এই ব্যায়ামটি করুন।'
    ],
    benefitsEn: [
      'Stimulates pelvic blood flow and breaks up stagnant cramping.',
      'Decompresses lumbar vertebrae commonly compressed during menstruation.',
      'Helps alleviate lower back and hip discomfort simultaneously.'
    ],
    benefitsBn: [
      'পেলভিক অঞ্চলে রক্ত সঞ্চালন গতিশীল করে খিঁচুনি রোধ করে।',
      'পিরিয়ডের সময়ে কোমরের ওপর যে অতিরিক্ত চাপ পড়ে তা হালকা করে।',
      'একই সাথে কোমর, পিঠ ও নিতম্বের জড়তা দূর করতে চমৎকার।'
    ],
    precautionsEn: [
      'Keep movements slow and gentle; do not over-arch if the lower back is sore.'
    ],
    precautionsBn: [
      'কোমরে তীব্র ব্যথা থাকলে অতিরিক্ত বাঁকাবেন না, খুবই ধীরে ও সহনীয়ভাবে করুন।'
    ]
  },
  {
    id: 'nutrition-magnesium-potassium',
    titleEn: 'Magnesium & Potassium Power Snack',
    titleBn: 'ম্যাগনেসিয়াম ও পটাশিয়াম সমৃদ্ধ দেশীয় খাবার',
    category: 'diet',
    painLevelSuitability: [1, 2, 3, 4],
    timeMinutes: 5,
    difficulty: 'easy',
    emoji: '🍌',
    tagColor: 'from-emerald-500/10 to-green-500/10 text-emerald-800 border-emerald-200',
    summaryEn: 'Magnesium is nature’s natural muscle relaxant. Eating bananas, spinach (পালং শাক), pumpkin seeds, or dark chocolate eases contraction spasms.',
    summaryBn: 'ম্যাগনেসিয়াম প্রাকৃতিক পেশি শিথিলকারী। কলা, পালং শাক, মিষ্টি কুমড়ার বীজ ও ডার্ক চকলেট জরায়ুর পেশির আক্ষেপ রোধ করে।',
    stepsEn: [
      'Eat 1 ripe Sagar or Sabri banana with a tablespoon of roasted pumpkin/sunflower seeds or peanuts.',
      'Include steamed green leafy vegetables like Palong Shak or Lal Shak with lunch.',
      'Enjoy 1-2 small squares of 70%+ dark chocolate for an endorphin and magnesium boost.'
    ],
    stepsBn: [
      'একটি পাকা সাগর বা সবরি কলার সাথে এক চামচ ভাজা মিষ্টি কুমড়ার বীজ বা চিনাবাদাম খান।',
      'দুপুরের খাবারে পালং শাক, লাল শাক বা কচু শাক রাখুন।',
      'মন মেজাজ ভালো রাখতে এবং পেশির আরামের জন্য এক টুকরো ডার্ক চকলেট খেতে পারেন।'
    ],
    benefitsEn: [
      'Magnesium blocks excessive calcium uptake in uterine smooth muscle, stopping spasms.',
      'Potassium prevents excessive water retention and menstrual bloating.',
      'Naturally elevates serotonin to combat hormonal irritability.'
    ],
    benefitsBn: [
      'ম্যাগনেসিয়াম জরায়ুর অতিরিক্ত সংকোচন প্রতিহত করে তীব্র ব্যথা কমায়।',
      'পটাশিয়াম শরীরে পানি জমার কারণে পেট ফোলা ভাব ও অস্বস্তি দূর করে।',
      'সেরোটোনিন হরমোনের মাত্রা বজায় রেখে মানসিক প্রশান্তি যোগায়।'
    ],
    precautionsEn: [
      'Choose unsalted seeds and whole foods over sugary processed snacks.'
    ],
    precautionsBn: [
      'অতিরিক্ত লবণযুক্ত বা প্রসেসড স্ন্যাক্স এড়িয়ে টাটকা ফলমূল ও বীজ বেছে নিন।'
    ]
  },
  {
    id: 'relaxation-breathing-478',
    titleEn: '4-7-8 Parasympathetic Deep Breathing',
    titleBn: '৪-৭-৮ শান্তকারী গভীর শ্বাসক্রিয়া পদ্ধতি',
    category: 'relaxation',
    painLevelSuitability: [1, 2, 3, 4, 5],
    timeMinutes: 7,
    difficulty: 'easy',
    emoji: '🌬️',
    tagColor: 'from-blue-500/10 to-cyan-500/10 text-blue-800 border-blue-200',
    summaryEn: 'A breathing cadence that switches your body from flight-or-fight to rest-and-digest, lowering cortisol and raising your pain threshold.',
    summaryBn: 'একটি বিজ্ঞানসম্মত শ্বাসক্রিয়া যা কর্টিসল স্ট্রেস হরমোন কমিয়ে স্নায়ুকে শান্ত করে এবং ব্যথা সহ্য করার ক্ষমতা বাড়ায়।',
    stepsEn: [
      'Sit or lie down comfortably in a quiet space with your eyes gently closed.',
      'Inhale quietly through your nose for a slow count of 4 seconds.',
      'Hold your breath gently for a count of 7 seconds without straining.',
      'Exhale completely through your mouth with a whooshing sound for a count of 8 seconds.',
      'Repeat this cycle 4–6 times in a single session whenever cramps feel intense.'
    ],
    stepsBn: [
      'একটি নিরিবিলি ঘরে চোখ বন্ধ করে আরামদায়কভাবে বসুন বা শুয়ে পড়ুন।',
      'নাক দিয়ে ধীরে ধীরে ৪ সেকেন্ড ধরে শ্বাস ভেতরে নিন।',
      'খুব বেশি চাপ না দিয়ে বুকভরে ৭ সেকেন্ড শ্বাস ধরে রাখুন।',
      'মুখ দিয়ে আলতো করে আওয়াজ করে ৮ সেকেন্ড ধরে সম্পূর্ণ শ্বাস ছাড়ুন।',
      'ব্যথা তীব্র হলে ৪ থেকে ৬ বার এই চক্রটি পুনরাবৃত্তি করুন।'
    ],
    benefitsEn: [
      'Lowers heart rate and blood pressure elevated by intense pain.',
      'Releases natural beta-endorphins (the body’s own painkillers).',
      'Can be performed anywhere without any equipment or cost.'
    ],
    benefitsBn: [
      'ব্যথাজনিত কারণে বেড়ে যাওয়া হৃদস্পন্দন ও রক্তচাপ দ্রুত স্বাভাবিক করে।',
      'মস্তিষ্ক থেকে এন্ডোরফিন নামক প্রাকৃতিক ব্যথানাশক হরমোন নিঃসরণে সহায়তা করে।',
      'যেকোনো স্থানে, যেকোনো সময় বিনা খরচে ও বিনা যন্ত্রপাতিতে করা সম্ভব।'
    ],
    precautionsEn: [
      'If you feel lightheaded, return to normal rhythmic breathing immediately.'
    ],
    precautionsBn: [
      'মাথা ঘোরা বা অসাড় বোধ করলে সাথে সাথে স্বাভাবিকভাবে শ্বাস নিন।'
    ]
  },
  {
    id: 'sleep-pillow-posture',
    titleEn: 'Fetal Posture with Knee Pillow Support',
    titleBn: 'হাঁটুর মাঝে বালিশ রেখে ভ্রূণ ভঙ্গি বিশ্রাম',
    category: 'relaxation',
    painLevelSuitability: [2, 3, 4, 5],
    timeMinutes: 20,
    difficulty: 'easy',
    emoji: '🛌',
    tagColor: 'from-violet-500/10 to-purple-500/10 text-violet-800 border-violet-200',
    summaryEn: 'Sleeping on your side in the fetal position relaxes the skeletal muscles around your abdomen, preventing pain triggers during rest.',
    summaryBn: 'একপাশে কাত হয়ে হাঁটু সামান্য গুটিয়ে এবং দুই হাঁটুর মাঝে নরম বালিশ দিয়ে ঘুমালে তলপেটের পেশিগুলো সবচেয়ে বেশি বিশ্রাম পায়।',
    stepsEn: [
      'Lie on your left side (enhances venous blood return to the heart).',
      'Gently bend your knees toward your chest in a comfortable curled posture.',
      'Place a medium-firm pillow directly between your knees and ankles to align your pelvis.',
      'Place another small pillow under your head to keep your spine neutral.'
    ],
    stepsBn: [
      'বাম কাতে শুয়ে পড়ুন (এতে রক্ত সঞ্চালন সবচেয়ে ভালো থাকে)।',
      'হাঁটু দুটি বুকের দিকে সামান্য টেনে এনে আরামদায়কভাবে গুটিয়ে নিন।',
      'দুই হাঁটুর মাঝখানে একটি মাঝারি নরম বালিশ দিন যাতে পেলভিস ও মেরুদণ্ড সমান্তরাল থাকে।',
      'মাথার নিচে মাপমতো নরম বালিশ দিয়ে শরীর একদম ঢিলে করে দিন।'
    ],
    benefitsEn: [
      'Prevents abdominal muscle tension from pulling on the uterus.',
      'Reduces nocturnal backache and morning stiffness.',
      'Promotes uninterrupted deep sleep during heavy flow nights.'
    ],
    benefitsBn: [
      'তলপেটের পেশিতে কোনো বাড়তি টান পড়তে দেয় না।',
      'রাতের বেলা কোমরের খিল ধরা ও সকালে ব্যথায় ঘুম ভাঙার সমস্যা রোধ করে।',
      'ভারী ব্লিডিংয়ের দিনগুলোতে নির্বিঘ্ন গভীর ঘুমের জন্য সবচেয়ে উপযোগী।'
    ],
    precautionsEn: [
      'Avoid sleeping on your stomach, which compresses the uterus and increases pressure.'
    ],
    precautionsBn: [
      'উপুড় হয়ে পেট চেপে ঘুমানো এড়িয়ে চলুন, এতে জরায়ুতে বাড়তি চাপ সৃষ্টি হয়।'
    ]
  }
];

export const RED_FLAG_SYMPTOMS: RedFlagSymptom[] = [
  {
    symptomEn: 'Pain so severe you cannot attend school, work, or perform basic daily tasks despite pain medication',
    symptomBn: 'ব্যথানাশক ঔষধ খাওয়ার পরও তীব্র ব্যথায় বিছানা থেকে ওঠা, পড়াশোনা বা স্বাভাবিক কাজ করা অসম্ভব হয়ে পড়া',
    urgency: 'schedule_appointment',
    explanationEn: 'Secondary dysmenorrhea may indicate underlying endometriosis, adenomyosis, or uterine fibroids requiring gynecological evaluation.',
    explanationBn: 'এটি এন্ডোমেট্রিওসিস, অ্যাডিনোমায়োসিস বা জরায়ুর ফাইব্রয়েডের মতো রোগের লক্ষণ হতে পারে যা দ্রুত গাইনিকোলজিস্টকে দেখানো প্রয়োজন।'
  },
  {
    symptomEn: 'Soaking through one or more menstrual pads/tampons every hour for 2 or more consecutive hours',
    symptomBn: 'টানা ২ ঘণ্টার বেশি সময় ধরে প্রতি ঘণ্টায় একটি বা তার বেশি প্যাড সম্পূর্ণ ভিজে যাওয়া',
    urgency: 'immediate',
    explanationEn: 'Menorrhagia (excessive blood loss) can trigger rapid acute anemia, severe hypotension, and lightheadedness.',
    explanationBn: 'অতিরিক্ত রক্তক্ষরণ বা মেনোরেজিয়া দ্রুত মারাত্মক রক্তশূন্যতা ও রক্তচাপ কমে যাওয়ার কারণ হতে পারে।'
  },
  {
    symptomEn: 'High fever, chills, vomiting, or diarrhea accompanying pelvic pain during your period',
    symptomBn: 'মাসিকের ব্যথার সাথে প্রচণ্ড জ্বর, কাঁপুনি, ঘন ঘন বমি বা পাতলা পায়খানা হওয়া',
    urgency: 'immediate',
    explanationEn: 'Could indicate acute pelvic inflammatory disease (PID), toxic shock syndrome (TSS), or an acute infection requiring antibiotics.',
    explanationBn: 'এটি পেলভিক ইনফ্ল্যামেটরি ডিজিজ (PID) বা গুরুতর সংক্রমণের লক্ষণ হতে পারে যার জন্য দ্রুত অ্যান্টিবায়োটিক চিকিৎসা দরকার।'
  },
  {
    symptomEn: 'Passing blood clots larger than the size of a 5-Taka coin (approx. 2.5 cm or 1 inch)',
    symptomBn: '৫ টাকার কয়েনের চেয়েও বড় বড় রক্তের চাকা বা জমাট বাঁধা রক্ত বের হওয়া',
    urgency: 'schedule_appointment',
    explanationEn: 'Large clots suggest excessive uterine shedding or structural issues like polyps and fibroids.',
    explanationBn: 'বড় বড় রক্তের চাকা যাওয়া জরায়ুর পলিপ, হরমোনের বড় ধরনের ভারসাম্যহীনতা বা টিউমারের পূর্বাভাস দিতে পারে।'
  },
  {
    symptomEn: 'Severe pain during urination, bowel movements, or pelvic pain during sexual intercourse',
    symptomBn: 'প্রস্রাব বা মলত্যাগের সময় অসহ্য যন্ত্রণা অথবা বৈবাহিক সম্পর্কের সময় গভীর পেলভিক ব্যথা',
    urgency: 'schedule_appointment',
    explanationEn: 'Classic hallmark signs of deep infiltrating endometriosis or pelvic organ pathology.',
    explanationBn: 'এটি এন্ডোমেট্রিওসিস বা অভ্যন্তরীণ অঙ্গের সংবেদনশীলতার একটি প্রধান লক্ষণ।'
  },
  {
    symptomEn: 'Sudden, excruciating, one-sided sharp pelvic pain accompanied by dizziness or fainting',
    symptomBn: 'হঠাৎ করে তলপেটের যেকোনো একপাশে তীব্র ও ছুরির মতো ধারালো ব্যথা সাথে মাথা ঘুরে অজ্ঞান হওয়া',
    urgency: 'immediate',
    explanationEn: 'Possible ruptured ovarian cyst, ovarian torsion, or ruptured ectopic pregnancy requiring immediate emergency intervention.',
    explanationBn: 'ওভারিয়ান সিস্ট ফেটে যাওয়া বা এক্টোপিক প্রেগন্যান্সির মতো জরুরি অবস্থা হতে পারে যার জন্য তাৎক্ষণিক হাসপাতালে নেওয়া জরুরি।'
  }
];

export const DOCTOR_QUESTIONS: DoctorQuestion[] = [
  {
    questionEn: 'Could my severe pain be caused by Endometriosis, PCOS, or Adenomyosis?',
    questionBn: 'আমার এই তীব্র ব্যথা কি এন্ডোমেট্রিওসিস, পিসিওএস (PCOS) বা অ্যাডিনোমায়োসিসের কারণে হতে পারে?',
    rationaleEn: 'Helps direct the physician toward diagnostic ultrasounds or hormonal workups instead of dismissing pain as normal.',
    rationaleBn: 'চিকিৎসককে শুধুমাত্র সাধারণ ব্যথা মনে না করে প্রয়োজনীয় আল্ট্রাসাউন্ড বা হরমোন পরীক্ষার পরামর্শ দিতে সহায়তা করে।'
  },
  {
    questionEn: 'Are the pain medications I take safe for long-term use during every cycle?',
    questionBn: 'প্রতি মাসে আমি যেসব ব্যথানাশক ঔষধ খাচ্ছি তা কি আমার কিডনি ও পাকস্থলীর জন্য দীর্ঘমেয়াদে নিরাপদ?',
    rationaleEn: 'Chronic reliance on NSAIDs (Naproxen/Mefenamic acid) can cause gastric ulcers and renal strain if taken unmonitored.',
    rationaleBn: 'নিয়ম না মেনে দীর্ঘদিন ব্যথানাশক বড়ি সেবন করলে গ্যাস্ট্রিক আলসার ও কিডনির ক্ষতি হতে পারে।'
  },
  {
    questionEn: 'Do you recommend a Pelvic Ultrasound (USG of KUB / Pelvis) or hormone blood tests?',
    questionBn: 'আমার অবস্থার জন্য কি পেলভিক আল্ট্রাসাউন্ড (USG) বা কোনো হরমোন ব্লাড টেস্ট করার প্রয়োজন আছে?',
    rationaleEn: 'An ultrasound visualizes ovarian cysts, endometrial thickness, and uterine shape clearly.',
    rationaleBn: 'আল্ট্রাসাউন্ডের মাধ্যমে জরায়ু ও ওভারির অভ্যন্তরীণ গঠন ও সিস্টের উপস্থিতি পরিষ্কারভাবে নির্ণয় করা যায়।'
  },
  {
    questionEn: 'What non-hormonal and lifestyle options can complement my treatment plan?',
    questionBn: 'ঔষধের পাশাপাশি আমি কোন ধরনের ডায়েট বা জীবনযাপনের পরিবর্তন এনে এই ব্যথা কমাতে পারি?',
    rationaleEn: 'Holistic symptom management combines targeted nutrition, physical therapy, and prescription therapy.',
    rationaleBn: 'সঠিক পুষ্টি ও জীবনযাত্রার পরিবর্তন ঔষধের কার্যকারিতা অনেক গুণ বাড়িয়ে দেয়।'
  }
];
