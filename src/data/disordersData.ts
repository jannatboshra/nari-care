import { MenstrualDisorder } from '../types';

export interface SymptomScreeningQuestion {
  id: string;
  questionEn: string;
  questionBn: string;
  category: 'pcos' | 'endometriosis' | 'dysmenorrhea' | 'pms';
  riskWeight: number; // 1 to 3
}

export interface WellnessHabit {
  id: string;
  titleEn: string;
  titleBn: string;
  category: 'hydration' | 'movement' | 'nutrition' | 'sleep' | 'mindfulness';
  emoji: string;
  benefitEn: string;
  benefitBn: string;
}

export const MENSTRUAL_DISORDERS: MenstrualDisorder[] = [
  {
    id: 'pcos',
    nameEn: 'PCOS (Polycystic Ovary Syndrome)',
    nameBn: 'পিসিওএস (পলিসিস্টিক ওভারি সিন্ড্রোম)',
    subtitleEn: 'Hormonal imbalance affecting ovulation, insulin, and androgen levels',
    subtitleBn: 'হরমোনের তারতম্যজনিত সমস্যা যা ডিম্বস্ফোটন ও ইনসুলিনকে প্রভাবিত করে',
    emoji: '🌸',
    badgeColor: 'bg-rose-50 text-rose-700 border-rose-200',
    overviewEn:
      'PCOS is a common endocrine disorder affecting 1 in 10 reproductive-aged women. The ovaries produce slightly higher amounts of androgens (male hormones), which can hinder regular egg maturation and lead to multiple tiny fluid-filled follicles (cysts) and delayed cycles.',
    overviewBn:
      'পিসিওএস হলো প্রজননক্ষম নারীদের মধ্যে অত্যন্ত সাধারণ একটি হরমোনজনিত সমস্যা। এতে ওভারিতে অ্যান্ড্রোজেন নামক হরমোনের আধিক্য দেখা দেয়, যার ফলে ডিম্বাণু যথাসময়ে পূর্ণাঙ্গ হতে পারে না এবং মাসিক অনিয়মিত হয়ে পড়ে।',
    symptomsEn: [
      'Irregular, infrequent periods (cycles longer than 35 days) or absent periods',
      'Hirsutism: excess dark hair on upper lip, chin, chest, or abdomen',
      'Persistent hormonal cystic acne along the jawline',
      'Unexplained weight gain, especially around the lower abdomen',
      'Thinning scalp hair or hair fall (male-pattern alopecia)',
      'Darkened, velvety patches of skin around the neck or armpits (Acanthosis nigricans)',
    ],
    symptomsBn: [
      'অনিয়মিত বা দেরিতে মাসিক হওয়া (৩৫ দিনের বেশি ব্যবধান) অথবা কয়েক মাস মাসিক বন্ধ থাকা',
      'মুখের লোমবৃদ্ধি (ঠোঁটের ওপর, চিবুক, বুক বা পেটে অনাকাঙ্ক্ষিত শক্ত লোম)',
      'চিবুক বা থুতনিতে তীব্র ও একগুঁয়ে ব্রণ হওয়া',
      'তলপেটে হঠাৎ দ্রুত চর্বি জমা বা ওজন কমানোয় চরম অসুবিধা',
      'মাথার চুল পাতলা হয়ে যাওয়া বা অতিরিক্ত চুল পড়া',
      'ঘাড় ও বগলের চামড়া কালো ও খসখসে হয়ে যাওয়া (ইনসুলিন রেজিস্ট্যান্সের লক্ষণ)',
    ],
    possibleCausesEn: [
      'Insulin resistance: cells cannot utilize glucose properly, signaling ovaries to produce excess testosterone.',
      'Low-grade chronic systemic inflammation elevating androgen synthesis.',
      'Genetic factors: having a mother or sister with PCOS or type 2 diabetes.',
    ],
    possibleCausesBn: [
      'ইনসুলিন রেজিস্ট্যান্স: শরীরের কোষগুলো শর্করা সঠিকভাবে ব্যবহার করতে পারে না, ফলে ইনসুলিন বেড়ে টেস্টোস্টেরন বাড়ায়।',
      'শরীরে মৃদু দীর্ঘমেয়াদী প্রদাহ যা হরমোনের ভারসাম্য নষ্ট করে।',
      'বংশগত বা জেনেটিক প্রভাব (মা বা বোনের পিসিওএস বা ডায়াবেটিসের ইতিহাস থাকলে)।',
    ],
    whenToSeeDoctorEn: [
      'If your cycle has stopped for 3 consecutive months without pregnancy.',
      'If cycles are consistently longer than 38 days or shorter than 21 days.',
      'If sudden excess facial hair growth or severe hair loss occurs rapidly.',
      'If you have been actively trying to conceive for 12 months without success.',
    ],
    whenToSeeDoctorBn: [
      'গর্ভবতী না হওয়া সত্ত্বেও টানা ৩ মাস বা তার বেশি সময় মাসিক বন্ধ থাকলে।',
      'মাসিকের চক্র নিয়মিতভাবে ৩৮ দিনের বেশি দীর্ঘ বা ২১ দিনের কম হলে।',
      'হঠাৎ দ্রুত মুখে দাড়ি-গোঁফের মতো লোম বৃদ্ধি পেলে বা অতিরিক্ত চুল পড়লে।',
      'সন্তান ধারণের চেষ্টা করার পরও দীর্ঘ ১ বছর সফল না হলে বিশেষজ্ঞ গাইনিকোলজিস্ট দেখানো উচিত।',
    ],
    lifestyleTipsEn: [
      'Opt for low-glycemic local foods: Lal Chal (brown rice), Lentils (daal), green leafy vegetables, and reduce white sugar.',
      'Engage in 20–30 minutes of strength or resistance training 3 times a week to improve insulin sensitivity.',
      'Incorporate spearmint tea (পুদিনা চা), which research shows naturally blunts androgen activity.',
      'Prioritize 7–8 hours of sound sleep to regulate the stress hormone cortisol.',
    ],
    lifestyleTipsBn: [
      'কম গ্লাইসেমিক খাবার বেছে নিন: সাদা ভাতের বদলে লাল চালের ভাত, প্রচুর ডাল ও শাকসবজি খান এবং চিনি কমান।',
      'ইনসুলিন সংবেদনশীলতা বাড়াতে সপ্তাহে ৩ দিন হালকা ব্যায়াম বা জোরের শরীরচর্চা করুন।',
      'প্রতিদিন ১ কাপ পুদিনা চা (Spearmint tea) পান করতে পারেন, যা পুরুষ হরমোনের মাত্রা কমাতে সহায়ক।',
      'কর্টিসল স্ট্রেস হরমোন নিয়ন্ত্রণে রাখতে প্রতিদিন অন্তত ৭–৮ ঘণ্টা শান্ত ঘুম নিশ্চিত করুন।',
    ],
    mythsVsFacts: [
      {
        mythEn: 'PCOS means you are completely infertile and can never have biological children.',
        mythBn: 'পিসিওএস হলে কোনো নারী কখনোই আর মা হতে পারেন না।',
        factEn:
          'FACT: PCOS is one of the most treatable causes of ovulatory delay. With lifestyle optimization, insulin management, or mild ovulation induction, most women with PCOS conceive healthy babies.',
        factBn:
          'সত্য: এটি সম্পূর্ণ ভুল ধারণা। সঠিক জীবনযাত্রা, ডায়েট ও চিকিৎসকের তত্ত্বাবধানে চিকিৎসা নিয়ে পিসিওএস আক্রান্ত অধিকাংশ নারী স্বাভাবিকভাবে মা হতে পারেন।',
      },
      {
        mythEn: 'PCOS only happens to women who are overweight or obese.',
        mythBn: 'পিসিওএস কেবল অতিরিক্ত ওজনের নারীদেরই হয়।',
        factEn:
          'FACT: "Lean PCOS" affects up to 20-30% of women who are slender or normal weight, driven by adrenal androgen excess and metabolic inflammation.',
        factBn:
          'সত্য: পাতলা বা স্বাভাবিক ওজনের নারীদেরও পিসিওএস (Lean PCOS) হতে পারে, যা সাধারণত মানসিক চাপ ও প্রদাহজনিত কারণে ঘটে।',
      },
      {
        mythEn: 'Birth control pills are the only permanent cure for PCOS.',
        mythBn: 'জন্মনিয়ন্ত্রণ পিল খাওয়াই পিসিওএসের একমাত্র স্থায়ী সমাধান।',
        factEn:
          'FACT: Contraceptive pills manage symptoms temporarily while taken, but holistic nutrition, muscle building, and sleep address the root metabolic drivers.',
        factBn:
          'সত্য: পিল কেবল সাময়িকভাবে উপসর্গ ধামাচাপা দেয়। জীবনযাত্রার পরিবর্তন, নিয়মিত খাদ্যাভ্যাস ও ঘুমই এর মূল কারণ নিয়ন্ত্রণে সহায়ক।',
      },
    ],
  },
  {
    id: 'endometriosis',
    nameEn: 'Endometriosis',
    nameBn: 'এন্ডোমেট্রিওসিস',
    subtitleEn: 'Uterine-like tissue growing outside the uterus, causing pelvic inflammation',
    subtitleBn: 'জরায়ুর ভেতরের আবরণীর মতো কোষ জরায়ুর বাইরে বৃদ্ধি পেয়ে তীব্র প্রদাহ সৃষ্টি করা',
    emoji: '🎗️',
    badgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
    overviewEn:
      'Endometriosis occurs when tissue similar to the lining of the uterus (endometrium) grows outside the womb—on the ovaries, fallopian tubes, bladder, or bowel. During every cycle, this displaced tissue swells, breaks down, and bleeds, but with no exit path, causing severe scar tissue (adhesions) and persistent pain.',
    overviewBn:
      'এন্ডোমেট্রিওসিস হলো এমন একটি রোগ যেখানে জরায়ুর ভেতরের টিস্যুর অনুরূপ কোষ জরায়ুর বাইরে—ডিম্বাশয়, ডিম্বনালী, মূত্রথলি বা অন্ত্রের ওপর জন্মায়। প্রতি মাসিকে এই কোষগুলোও ফেটে রক্তপাত ঘটায়, কিন্তু রক্ত বের হতে না পেরে ভেতরে তীব্র প্রদাহ ও ক্ষতের সৃষ্টি করে।',
    symptomsEn: [
      'Excruciating menstrual cramps (dysmenorrhea) that radiate to the lower back and legs',
      'Chronic pelvic pain persisting throughout the entire month, not just during periods',
      'Deep, sharp pain during or after sexual intercourse (dyspareunia)',
      'Painful bowel movements or painful urination, especially during the menstrual flow',
      'Heavy menstrual bleeding (menorrhagia) or spotting between cycles',
      'Debilitating chronic fatigue and nausea',
    ],
    symptomsBn: [
      'অসহ্য ব্যথাদায়ক মাসিক যা কোমর থেকে পা পর্যন্ত ছড়িয়ে যায় এবং সাধারণ ঔষধে কমে না',
      'পুরো মাস জুড়েই তলপেটে চাপা বা কামড়ানো ব্যথা থাকা',
      'বৈবাহিক সম্পর্কের সময় বা পরে গভীরে তীব্র যন্ত্রণা অনুভূতি হওয়া',
      'মাসিকের দিনগুলোতে প্রস্রাব বা মলত্যাগের সময় তীব্র ব্যথা বা জ্বালাপোড়া হওয়া',
      'অতিরিক্ত রক্তপাত বা দুটি মাসিকের মধ্যবর্তী সময়ে রক্ত দেখা যাওয়া',
      'ক্রমাগত দুর্বলতা, শরীর ভেঙে আসা এবং বমি বমি ভাব',
    ],
    possibleCausesEn: [
      'Retrograde menstruation: menstrual blood flows backward through fallopian tubes into pelvic cavity.',
      'Immune system dysfunction failing to identify and destroy misplaced endometrial cells.',
      'Hormonal imbalance (estrogen dominance stimulating lesions to grow).',
    ],
    possibleCausesBn: [
      'রেট্রোগ্রেড মেনস্ট্রুয়েশন: মাসিকের কিছু রক্ত বাইরে বের না হয়ে উল্টো ডিম্বনালী দিয়ে তলপেটে ছড়িয়ে পড়া।',
      'রোগপ্রতিরোধ ব্যবস্থার ত্রুটি যার কারণে শরীর এই অস্বাভাবিক কোষগুলোকে ধ্বংস করতে পারে না।',
      'ইস্ট্রোজেন হরমোনের আধিক্য যা এই ক্ষতিকর কোষগুলোকে দ্রুত বড় করে তোলে।',
    ],
    whenToSeeDoctorEn: [
      'If severe period pain forces you to miss work, school, or stay bedridden for days.',
      'If over-the-counter NSAIDs (Naproxen, Ibuprofen) provide zero relief.',
      'If you feel sharp stabbing pain when using the bathroom during menstruation.',
      'If you have unexplained infertility alongside chronic pelvic discomfort.',
    ],
    whenToSeeDoctorBn: [
      'মাসিকের ব্যথার কারণে প্রতি মাসে পড়াশোনা বা কাজে অনুপস্থিত থাকতে বাধ্য হলে।',
      'প্যারাসিটামল বা সাধারণ ব্যথানাশক ঔষধ খাওয়ার পরও বিন্দুমাত্র ব্যথা না কমলে।',
      'মাসিকের সময় টয়লেটে গেলে মলদ্বারে বা প্রস্রাবের রাস্তায় তীব্র সূঁচ ফোটানোর মতো ব্যথা হলে।',
      'গর্ভধারণে দীর্ঘ বিলম্ব এবং দীর্ঘমেয়াদী তলপেট ব্যথায় অবিলম্বে ল্যাপারোস্কোপিক বিশেষজ্ঞ দেখানো দরকার।',
    ],
    lifestyleTipsEn: [
      'Adopt a strict anti-inflammatory diet: Omega-3 rich local fish (Rui, Ilish), turmeric, and ginger.',
      'Apply continuous low-level heating pad therapy to break the pelvic spasm cycle.',
      'Engage in gentle pelvic floor physical therapy and restorative yoga poses.',
      'Reduce red meat and processed foods which trigger inflammatory prostaglandins.',
    ],
    lifestyleTipsBn: [
      'প্রদাহনাশক দেশি খাবার খান: ওমেগা-৩ সমৃদ্ধ ছোট-বড় মাছ, কাঁচা হলুদ দুধ ও আদা চা।',
      'তলপেটে নিয়মিত সহনীয় গরম পানির সেঁক নিন যাতে পেশির শক্ত টান হালকা হয়।',
      'পেলভিক ফ্লোর শিথিল করার মতো মৃদু যোগব্যায়াম (বালাসন, বাটারফ্লাই স্ট্রেচ) করুন।',
      'অতিরিক্ত লাল মাংস (গরু/খাসি) ও অতিরিক্ত ভাজাপোড়া কমিয়ে দিন।',
    ],
    mythsVsFacts: [
      {
        mythEn: 'Severe, agonizing period pain is completely normal and something every woman must endure silently.',
        mythBn: 'মাসিকে অসহ্য তীব্র ব্যথা হওয়া মেয়েদের স্বাভাবিক ভাগ্য এবং এটি নীরবে সহ্য করাই নিয়ম।',
        factEn:
          'FACT: Debilitating pain that halts your everyday life is NEVER normal. It is a recognized clinical symptom of endometriosis or adenomyosis that requires medical diagnosis.',
        factBn:
          'সত্য: দৈনন্দিন কাজকর্ম বন্ধ করে দেওয়ার মতো অসহ্য যন্ত্রণা কখনোই স্বাভাবিক নয়। এটি এন্ডোমেট্রিওসিসের মতো রোগের সুস্পষ্ট লক্ষণ যার উপযুক্ত চিকিৎসা রয়েছে।',
      },
      {
        mythEn: 'Getting pregnant is an instant permanent cure for endometriosis.',
        mythBn: 'বিয়ে হয়ে সন্তান জন্ম দিলেই এন্ডোমেট্রিওসিস চিরতরে ভালো হয়ে যায়।',
        factEn:
          'FACT: Pregnancy temporarily pauses menstruation and may suppress symptoms due to high progesterone, but it is not a permanent cure; symptoms often return post-partum.',
        factBn:
          'সত্য: গর্ভাবস্থায় সাময়িকভাবে মাসিক বন্ধ থাকায় ব্যথা কম থাকে, তবে এটি স্থায়ী নিরাময় নয়; সন্তান প্রসবের পর রোগটি আবার ফিরে আসতে পারে।',
      },
    ],
  },
  {
    id: 'dysmenorrhea',
    nameEn: 'Dysmenorrhea (Severe Period Pain)',
    nameBn: 'ডিসমেনোরিয়া (তীব্র মাসিক যন্ত্রণা)',
    subtitleEn: 'Uterine muscle hyper-contractions triggered by high prostaglandins',
    subtitleBn: 'প্রোস্টাগ্ল্যান্ডিনের আধিক্যের কারণে জরায়ুর অতিরিক্ত সংকোচন ও কামড়ানো ব্যথা',
    emoji: '⚡',
    badgeColor: 'bg-amber-50 text-amber-800 border-amber-200',
    overviewEn:
      'Dysmenorrhea is categorized into Primary (cramps caused by excessive uterine prostaglandins with no underlying disease) and Secondary (cramps caused by conditions like fibroids, adenomyosis, or pelvic infections). Primary dysmenorrhea usually starts 1–2 days before or with the onset of bleeding.',
    overviewBn:
      'ডিসমেনোরিয়া হলো মাসিকের তীব্র ও কষ্টদায়ক ব্যথা। এটি দুই ধরনের: প্রাইমারি (কোনো অভ্যন্তরীণ রোগ ছাড়া কেবল অতিরিক্ত প্রোস্টাগ্ল্যান্ডিন হরমোনের কারণে জরায়ুর খিঁচুনি) এবং সেকেন্ডারি (জরায়ুতে টিউমার, ফাইব্রয়েড বা সংক্রমণের কারণে সৃষ্ট ব্যথা)।',
    symptomsEn: [
      'Throbbing or cramping pain in the lower abdomen that starts 1–2 days prior to bleeding',
      'Dull, constant ache radiating across the lower back and upper thighs',
      'Accompanying gastrointestinal symptoms: nausea, loose stools, or dizziness',
      'Headaches and cold sweats during the heaviest flow hours',
    ],
    symptomsBn: [
      'মাসিক শুরুর ১-২ দিন আগে বা শুরুর দিন থেকে তলপেটে মোচড়ানো বা কামড়ানো তীব্র ব্যথা',
      'কোমরের নিচে ও উরুর সামনের অংশে একটানা অবশকারী ব্যথা ছড়িয়ে পড়া',
      'ব্যথার সাথে বমি বমি ভাব, ডায়রিয়া বা পাতলা পায়খানা হওয়া এবং মাথা ঘোরা',
      'অতিরিক্ত রক্তপাতের সময় মাথা ব্যথা ও শরীর ঠান্ডা হয়ে ঘাম বের হওয়া',
    ],
    possibleCausesEn: [
      'Prostaglandin surge: chemical messengers that make uterine smooth muscle contract to shed its lining.',
      'Temporary uterine ischemia: strong contractions pinch blood vessels, cutting off oxygen momentarily.',
      'Narrow cervical canal slowing menstrual flow.',
    ],
    possibleCausesBn: [
      'প্রোস্টাগ্ল্যান্ডিন হরমোনের তীব্র বৃদ্ধি যা জরায়ুর রক্তনালী সংকুচিত করে পেশিতে টান ফেলে।',
      'জরায়ুর পেশিতে সাময়িকভাবে রক্ত ও অক্সিজেনের প্রবাহ কমে যাওয়া।',
      'জরায়ুর মুখের সংকোচন বা রক্ত চলাচলের ধীরগতি।',
    ],
    whenToSeeDoctorEn: [
      'If cramps first begin after age 25 in someone who previously had pain-free cycles.',
      'If pain steadily worsens every month instead of improving with age.',
      'If bleeding is accompanied by high fever or foul-smelling vaginal discharge.',
    ],
    whenToSeeDoctorBn: [
      'আগে কখনো ব্যথা না থাকলেও ২৫ বছর বয়সের পর হঠাৎ নতুন করে তীব্র ব্যথা শুরু হলে।',
      'প্রতি মাসেই ব্যথার মাত্রা ক্রমশ আগের চেয়ে আরও মারাত্মক রূপ নিলে।',
      'ব্যথার সাথে তীব্র জ্বর বা দুর্গন্ধযুক্ত সাদা স্রাব নির্গত হলে অবিলম্বে ডাক্তার দেখানো দরকার।',
    ],
    lifestyleTipsEn: [
      'Start heat pad therapy at the very first twinge before the spasm fully intensifies.',
      'Drink warm Ajwain (carom seed) and ginger water twice daily to relax uterine smooth muscles.',
      'Supplement with magnesium (bananas, pumpkin seeds) to calm muscular contractions.',
      'Engage in brisk walking or light stretching to trigger blood flow and natural endorphins.',
    ],
    lifestyleTipsBn: [
      'ব্যথা চরম আকার ধারণ করার আগেই প্রথম টান লাগার সাথে সাথে তলপেটে গরম সেঁক দিন।',
      'পেশি শিথিল করতে দিনে ২ বার কুসুম গরম জোয়ান-জিরার পানি অথবা আদা চা পান করুন।',
      'ম্যাগনেসিয়াম সমৃদ্ধ খাবার (পাকা কলা, মিষ্টি কুমড়ার বীজ, ডার্ক চকলেট) বেশি করে খান।',
      'বিছানায় গুটিয়ে না থেকে হালকা হাঁটাচলা করুন, এতে শরীরে প্রাকৃতিক ব্যথানাশক এন্ডোরফিন নিঃসৃত হয়।',
    ],
    mythsVsFacts: [
      {
        mythEn: 'Drinking sour foods (like lemon or tamarind) curdles menstrual blood inside your belly.',
        mythBn: 'মাসিকের সময় টক খেলে (লেবু, তেঁতুল) রক্ত জমে চাকা হয়ে যায় বা পেটে পচে যায়।',
        factEn:
          'FACT: The digestive tract is completely separate from the reproductive tract. Sour foods contain citric acid and Vitamin C, which actually enhance blood formation and reduce fatigue.',
        factBn:
          'সত্য: পাকস্থলীর সাথে জরায়ুর কোনো সরাসরি সংযোগ নেই। টক জাতীয় খাবারে থাকা ভিটামিন সি রক্তের আয়রন শোষণে সহায়তা করে এবং রক্ত পরিষ্কার রাখতে সাহায্য করে।',
      },
    ],
  },
  {
    id: 'pms',
    nameEn: 'PMS & PMDD (Premenstrual Dysphoric Disorder)',
    nameBn: 'পিএমএস ও পিএমডিডি (মাসিক-পূর্ব শারীরিক ও মানসিক পরিবর্তন)',
    subtitleEn: 'Physical and mood turbulence occurring 7–10 days before menstruation starts',
    subtitleBn: 'মাসিক শুরুর ৭-১০ দিন আগে মেজাজের তীব্র ওঠানামা, বিষণ্ণতা ও শারীরিক অস্বস্তি',
    emoji: '🌧️',
    badgeColor: 'bg-teal-50 text-teal-700 border-teal-200',
    overviewEn:
      'Premenstrual Syndrome (PMS) encompasses a wide array of physical and emotional symptoms that arise during the luteal phase (after ovulation) and dissipate shortly after menstruation begins. In severe cases (affecting 3–8% of women), PMDD causes severe depressive episodes, anger outbursts, and panic.',
    overviewBn:
      'পিএমএস হলো মাসিক শুরু হওয়ার প্রায় এক সপ্তাহ আগে শরীরে হরমোনের পরিবর্তনের কারণে দেখা দেওয়া অস্বস্তিকর শারীরিক ও মানসিক লক্ষণ। এর তীব্র রূপকে বলা হয় পিএমডিডি (PMDD), যাতে তীব্র বিষণ্ণতা, হঠাৎ রাগ ও কান্নার অনুভূতি দেখা দেয়।',
    symptomsEn: [
      'Severe mood swings, irritability, sudden bouts of crying, and heightened anxiety',
      'Painful breast swelling and tenderness (mastalgia)',
      'Intense cravings for sugary, sweet, or salty foods',
      'Fluid retention, marked abdominal bloating, and puffy face/fingers',
      'Insomnia or disrupted sleep patterns despite intense daytime exhaustion',
      'Brain fog, difficulty concentrating, and social withdrawal',
    ],
    symptomsBn: [
      'হঠাৎ তীব্র মেজাজ খিটখিটে হওয়া, সামান্য কারণে কান্না পাওয়া বা গভীর বিষণ্ণতা',
      'স্তন ফুলে ওঠা, স্পর্শ করলেই তীব্র ব্যথা বা টান লাগা',
      'মিষ্টি, চকলেট বা অতিরিক্ত লবণাক্ত খাবারের প্রতি তীব্র লোভ হওয়া',
      'পেটে পানি জমে পেট ফুলে যাওয়া এবং হাত-পায়ের আঙুল ভারী লাগা',
      'সারাদিন ক্লান্ত থাকা সত্ত্বেও রাতে ঘুমাতে না পারা বা বারবার ঘুম ভাঙা',
      'কাজে মনোযোগের অভাব এবং কারো সাথে কথা বলতে ইচ্ছে না করা',
    ],
    possibleCausesEn: [
      'Post-ovulation fluctuations in estrogen and progesterone impacting neurotransmitters.',
      'Reduced serotonin (the brain chemical governing mood and sleep stability).',
      'Heightened sensitivity to normal hormonal shifts.',
    ],
    possibleCausesBn: [
      'ওভুলেশনের পর প্রজেস্টেরন ও ইস্ট্রোজেনের আকস্মিক হ্রাস-বৃদ্ধি।',
      'মস্তিষ্কে সেরোটোনিন নামক মন ভালো রাখার কেমিক্যালের মাত্রা সাময়িকভাবে কমে যাওয়া।',
      'হরমোনের স্বাভাবিক পরিবর্তনের প্রতি স্নায়ুতন্ত্রের অতিরিক্ত সংবেদনশীলতা।',
    ],
    whenToSeeDoctorEn: [
      'If feelings of hopelessness, despair, or self-harm arise every month before your cycle (PMDD).',
      'If premenstrual anger and conflict severely disrupt your relationships or job.',
      'If symptoms persist throughout the entire month without any symptom-free days.',
    ],
    whenToSeeDoctorBn: [
      'প্রতি মাসিকের আগে যদি বেঁচে থাকার ইচ্ছা কমে যায় বা তীব্র হতাশা গ্রাস করে (পিএমডিডি)।',
      'অনিয়ন্ত্রিত রাগের কারণে পারিবারিক সম্পর্ক বা কর্মক্ষেত্রে বড় ধরনের জটিলতা তৈরি হলে।',
      'মাসিক শেষ হওয়ার পরও এই বিষণ্ণতা যদি একদমই দূর না হয়।',
    ],
    lifestyleTipsEn: [
      'Reduce refined white sugar and excess salt in the 10 days before your period.',
      'Consume foods rich in Vitamin B6 and Magnesium: Bananas, roasted peanuts, and oats.',
      'Practice 10 minutes of daily mindfulness, 4-7-8 deep breathing, or journaling.',
      'Engage in regular aerobic movement like brisk walking to boost natural endorphins.',
    ],
    lifestyleTipsBn: [
      'মাসিক শুরুর ১০ দিন আগে থেকে অতিরিক্ত লবণ ও সাদা চিনিযুক্ত খাবার এড়িয়ে চলুন।',
      'ভিটামিন বি৬ ও ম্যাগনেসিয়াম সমৃদ্ধ খাবার (কলা, বাদাম, ওটস) প্রতিদিনের নাস্তায় রাখুন।',
      'প্রতিদিন ১০ মিনিট শান্ত হয়ে দীর্ঘ শ্বাস-প্রশ্বাসের ব্যায়াম (৪-৭-৮ ব্রিদিং) করুন।',
      'হালকা মেজাজে সকালে ২০ মিনিট হাঁটাচলা করুন, এটি মস্তিষ্কে ফিল-গুড হরমোন বাড়ায়।',
    ],
    mythsVsFacts: [
      {
        mythEn: 'PMS is just "drama" or "overreacting"; women are exaggerating their moods.',
        mythBn: 'পিএমএস শুধুই একটি অজুহাত বা নাটক; মেয়েরা সামান্য বিষয়কে বাড়িয়ে বলে।',
        factEn:
          'FACT: PMS and PMDD are medically documented neuro-endocrine conditions caused by brain sensitivity to fluctuating progesterone metabolites.',
        factBn:
          'সত্য: এটি কোনো মানসিক দুর্বলতা বা নাটক নয়। এটি একটি বিজ্ঞানসম্মত হরমোনজনিত অবস্থা যা মস্তিষ্কের স্নায়ুকে সাময়িকভাবে প্রভাবিত করে।',
      },
    ],
  },
];

export const SCREENING_QUESTIONS: SymptomScreeningQuestion[] = [
  {
    id: 'q1',
    questionEn: 'Are your menstrual cycles irregular or longer than 35 days apart?',
    questionBn: 'আপনার মাসিক কি অনিয়মিত অথবা এক মাসিক থেকে অন্য মাসিকের ব্যবধান কি ৩৫ দিনের বেশি?',
    category: 'pcos',
    riskWeight: 2,
  },
  {
    id: 'q2',
    questionEn: 'Do you notice persistent coarse hair growth on your chin, upper lip, or lower abdomen?',
    questionBn: 'আপনার চিবুক, ঠোঁটের ওপর বা পেটে কি পুরুষের মতো শক্ত কালো লোম বৃদ্ধি পায়?',
    category: 'pcos',
    riskWeight: 3,
  },
  {
    id: 'q3',
    questionEn: 'Do you experience severe cramps so intense that standard painkillers give you zero relief?',
    questionBn: 'আপনার মাসিকের ব্যথা কি এতটাই তীব্র যে সাধারণ ব্যথানাশক বড়ি খাওয়ার পরও কোনো স্বস্তি মেলে না?',
    category: 'endometriosis',
    riskWeight: 3,
  },
  {
    id: 'q4',
    questionEn: 'Do you suffer from deep, sharp pelvic pain during bowel movements, urination, or intercourse?',
    questionBn: 'মাসিকের সময় প্রস্রাব, মলত্যাগ বা বৈবাহিক সম্পর্কের সময় কি তলপেটে তীব্র ধারালো ব্যথা হয়?',
    category: 'endometriosis',
    riskWeight: 3,
  },
  {
    id: 'q5',
    questionEn: 'Do cramps radiate heavily into your lower back and thighs right before bleeding starts?',
    questionBn: 'মাসিক শুরুর ঠিক আগে কি কোমর ও উরুর দিকে অবশ করা টান ও তীব্র খিঁচুনি অনুভূত হয়?',
    category: 'dysmenorrhea',
    riskWeight: 2,
  },
  {
    id: 'q6',
    questionEn: 'Do you experience overwhelming irritability, sadness, or anger outbursts 7–10 days before your period?',
    questionBn: 'মাসিক শুরু হওয়ার ৭-১০ দিন আগে কি মেজাজ অতিরিক্ত খিটখিটে, দুঃখ বা হঠাৎ কান্নার অনুভূতি হয়?',
    category: 'pms',
    riskWeight: 2,
  },
  {
    id: 'q7',
    questionEn: 'Do you experience painful breast swelling and intense sugar or salt cravings before bleeding?',
    questionBn: 'মাসিকের আগে কি স্তন ফুলে তীব্র ব্যথা করে এবং মিষ্টি বা লবণাক্ত খাবারের প্রতি অদম্য লোভ জাগে?',
    category: 'pms',
    riskWeight: 1,
  },
];

export const DAILY_WELLNESS_HABITS: WellnessHabit[] = [
  {
    id: 'habit-water',
    titleEn: 'Drink 2 Liters of Clean Water',
    titleBn: 'কমপক্ষে ২ লিটার বিশুদ্ধ পানি পান',
    category: 'hydration',
    emoji: '💧',
    benefitEn: 'Flushes excess estrogens and reduces menstrual fluid bloating.',
    benefitBn: 'অতিরিক্ত ইস্ট্রোজেন শরীর থেকে বের করে এবং পেট ফোলা ভাব কমায়।',
  },
  {
    id: 'habit-walk',
    titleEn: '15 Minutes Gentle Walking or Sunlight',
    titleBn: '১৫ মিনিট রোদে হালকা হাঁটাচলা',
    category: 'movement',
    emoji: '🚶‍♀️',
    benefitEn: 'Boosts natural pelvic circulation and synthesizes Vitamin D for hormone health.',
    benefitBn: 'পেলভিক রক্ত সঞ্চালন স্বাভাবিক রাখে এবং ভিটামিন ডি সংশ্লেষণে সহায়তা করে।',
  },
  {
    id: 'habit-greens',
    titleEn: 'Eat Green Leafy Vegetables or Local Shak',
    titleBn: 'প্রতিদিনের খাবারে সবুজ শাকসবজি (কচু/পালং/লাল শাক)',
    category: 'nutrition',
    emoji: '🥬',
    benefitEn: 'Provides dietary fiber to clear hormonal metabolites from the liver.',
    benefitBn: 'লিভার থেকে হরমোনের বর্জ্য অপসারণ করতে পর্যাপ্ত আঁশ সরবরাহ করে।',
  },
  {
    id: 'habit-breathing',
    titleEn: '5 Minutes Deep 4-7-8 Breathing Rest',
    titleBn: '৫ মিনিট শান্তভাবে দীর্ঘ শ্বাসক্রিয়া ও বিশ্রাম',
    category: 'mindfulness',
    emoji: '🧘‍♀️',
    benefitEn: 'Lowers adrenal cortisol to stabilize mood and reproductive signaling.',
    benefitBn: 'কর্টিসল স্ট্রেস হরমোন কমিয়ে মাসিক চক্রের স্বাভাবিক হরমোন ব্যালান্স বজায় রাখে।',
  },
  {
    id: 'habit-sleep',
    titleEn: '7–8 Hours Uninterrupted Sound Sleep',
    titleBn: '৭–৮ ঘণ্টা গভীর ও নিরবচ্ছিন্ন ঘুম',
    category: 'sleep',
    emoji: '😴',
    benefitEn: 'Essential for overnight cellular repair and progesterone production.',
    benefitBn: 'শরীরের কোষগুলোর পুনর্গঠন ও প্রজেস্টেরন হরমোন উৎপাদনের মূল সময়।',
  },
];
