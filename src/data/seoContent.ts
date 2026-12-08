import {
  IMG_CLINIC_LAB,
  IMG_DORMA_BOTANICALS,
  IMG_OINTMENT_TEXTURE,
  IMG_SKIN_ECZEMA,
  IMG_SKIN_HEALED,
  IMG_SKIN_PSORIASIS,
  LocalizedText,
  ProductKey,
} from '../data/content';

export interface BlogArticleSection {
  heading: LocalizedText;
  body: LocalizedText;
}

export interface BlogArticle {
  slug: string;
  title: LocalizedText;
  metaTitle: LocalizedText;
  metaDescription: LocalizedText;
  category: LocalizedText;
  publishedDate: string;
  readTime: LocalizedText;
  coverImage: string;
  coverAlt: string;
  excerpt: LocalizedText;
  keywords: string[];
  sections: BlogArticleSection[];
  recommendedProduct: ProductKey;
}

export const BLOG_POSTS: BlogArticle[] = [
  {
    slug: '5-types-of-psoriasis-herbal-treatment-pakistan',
    title: {
      en: 'All 5 Types of Psoriasis (Chambal) & Complete Herbal Care Guide in Pakistan',
      ur: 'سورائسس (چنبل) کی تمام 5 اقسام اور پاکستان میں مکمل ہربل علاج',
    },
    metaTitle: {
      en: '5 Types of Psoriasis Herbal Treatment Pakistan | Eczedermate',
      ur: 'سورائسس کی 5 اقسام کا ہربل علاج | ایگزیڈرمیٹ اسٹور',
    },
    metaDescription: {
      en: 'Learn Plaque, Guttate, Inverse, Pustular & Erythrodermic Psoriasis symptoms and why Dorma-PF Capsules (Rs. 2,500) + Eczedermate Ointment heal from inside out.',
      ur: 'سورائسس کی پانچوں اقسام کی علامات اور ڈورما پی ایف کپسول (2,500) و ایگزیڈرمیٹ آئنٹمنٹ (2,000) کے ذریعے مکمل علاج کی رہنمائی۔',
    },
    category: {
      en: 'Psoriasis Dermatology',
      ur: 'سورائسس و چنبل گائیڈ',
    },
    publishedDate: '2026-12-06',
    readTime: { en: '5 Min Read', ur: '5 منٹ مطالعہ' },
    coverImage: IMG_SKIN_PSORIASIS,
    coverAlt: 'Close-up clinical reference of silvery plaque psoriasis scales treated with herbal care',
    excerpt: {
      en: 'Why ordinary creams only suppress flare-ups temporarily, and how combining Dorma-PF® internal blood detox with steroid-free ointment addresses all 5 Psoriasis subtypes.',
      ur: 'عام کریمیں چنبل کو عارضی دباتی ہیں؛ جانیں ڈورما پی ایف کپسول اور ہربل آئنٹمنٹ مل کر سورائسس کی پانچوں اقسام پر کیسے کام کرتے ہیں۔',
    },
    keywords: [
      'Psoriasis treatment Pakistan',
      '5 types of Psoriasis',
      'Chambal herbal medicine',
      'Dorma-PF capsule',
      'Eczedermate ointment',
    ],
    recommendedProduct: 'capsule',
    sections: [
      {
        heading: {
          en: 'Why Psoriasis Is a Core Clinical Challenge',
          ur: 'سورائسس ایک پیچیدہ جلدی مرض کیوں ہے؟',
        },
        body: {
          en: 'Everyday fungal or minor rashes clear rapidly with surface therapy, whereas Psoriasis is driven by overactive T-Helper and T-Regular immune activity inside the bloodstream. It is completely non-contagious, yet stubborn if only treated externally.',
          ur: 'عام فنگل یا موسمی خارش جلدی صاف ہو جاتی ہے، لیکن سورائسس (چنبل) کا تعلق جسم کے اندرونی مدافعتی نظام اور خون کی خرابی سے ہے۔ یہ مرض چھونے سے نہیں پھیلتا مگر صرف اوپری کریم سے مکمل ختم نہیں ہوتا۔',
        },
      },
      {
        heading: {
          en: 'Recognizing Plaque, Guttate, Inverse, Pustular & Erythrodermic Forms',
          ur: 'پانچوں اقسام کی پہچان: پلک، قطری، الٹھی جگہیں، پستولر اور سر کی سورائسس',
        },
        body: {
          en: 'Plaque Psoriasis shows thick silvery scales on elbows and knees; Guttate leaves small pink spots; Inverse inflames inner folds; Pustular causes non-infectious white blisters on palms and soles; and Erythrodermic spreads wide redness with heavy flaking.',
          ur: 'پلک سورائسس میں کہنیوں اور گھٹنوں پر موٹی پرتیں بنتی ہیں، قطری میں چھوٹے دانے، الٹھی جگہوں میں جوڑوں کے اندر سرخی، پستولر میں ہتھیلیوں پر سفید دانے اور سر کی سورائسس میں شدید خشکی جھڑتی ہے۔',
        },
      },
      {
        heading: {
          en: 'Inside + Outside Herbal Protocol',
          ur: 'اندرونی اور بیرونی مشترکہ ہربل علاج',
        },
        body: {
          en: 'Dr. Mohammad Ajmal Khan recommends taking 1 Dorma-PF® Herbal Capsule (Rs. 2,500/-) half an hour after meals with warm milk to detoxify blood heat, while applying Eczedermate® Ointment (Rs. 2,000/-) twice daily to soften scales without steroids.',
          ur: 'ڈاکٹر محمد اجمل خان کے مطابق کھانے کے آدھا گھنٹہ بعد 1 ڈورما پی ایف کپسول دودھ کے ساتھ لینا خون صاف کرتا ہے اور دن میں 2 بار ایگزیڈرمیٹ آئنٹمنٹ لگانا جلد کو نرم و صاف کرتا ہے۔',
        },
      },
    ],
  },
  {
    slug: '5-types-of-eczema-steroid-free-relief',
    title: {
      en: '5 Types of Eczema & How to Stop Chronic Itching Without Steroids',
      ur: 'ایگزیما کی 5 اقسام اور سٹیرائڈز کے بغیر خارش سے نجات کا طریقہ',
    },
    metaTitle: {
      en: '5 Types of Eczema Steroid-Free Care | Eczedermate Store',
      ur: 'ایگزیما کی 5 اقسام کا سٹیرائڈ سے پاک علاج | ایگزیڈرمیٹ',
    },
    metaDescription: {
      en: 'Understand Atopic, Contact, Dyshidrotic, Nummular & Seborrheic Eczema. Steroid-free herbal treatment with Eczedermate Ointment & Dorma-PF Capsules.',
      ur: 'اٹوپک، کانٹیکٹ، ڈش ہائیڈروٹک، نمولر اور سیبورک ایگزیما کی علامات اور سٹیرائڈز کے بغیر محفوظ ہربل علاج کی مکمل تفصیل۔',
    },
    category: {
      en: 'Eczema Care Guide',
      ur: 'ایگزیما اور الرجی گائیڈ',
    },
    publishedDate: '2026-12-06',
    readTime: { en: '4 Min Read', ur: '4 منٹ مطالعہ' },
    coverImage: IMG_SKIN_ECZEMA,
    coverAlt: 'Dry cracked eczema rash on forearm showing redness treated with herbal skin ointment',
    excerpt: {
      en: 'From tiny finger water-blisters to coin-shaped dry plaques, learn how each eczema type reacts to harsh soaps and how botanical barrier repair breaks the itch cycle.',
      ur: 'انگلیاں، ہتھیلیوں کے پانی والے دانوں سے لے کر سکے نما دھبوں تک، جانیں ایگزیما کی پانچوں اقسام کا محفوظ قدرتی علاج۔',
    },
    keywords: [
      'Eczema treatment Pakistan',
      '5 types of Eczema',
      'Dyshidrotic eczema herbal care',
      'Steroid free eczema ointment',
      'Eczedermate Bahawalnagar',
    ],
    recommendedProduct: 'ointment',
    sections: [
      {
        heading: {
          en: 'The Five Faces of Eczema',
          ur: 'ایگزیما کی پانچ بنیادی اقسام',
        },
        body: {
          en: 'Atopic Eczema causes repeated dry cracks on elbows and knees; Contact Dermatitis flares after detergents or metals; Dyshidrotic Eczema creates itchy water blisters on fingers; Nummular forms coin-like crusts; Seborrheic causes greasy scalp flaking.',
          ur: 'اٹوپک ایگزیما میں جلد خشک اور سرخ ہو کر پھٹتی ہے، کانٹیکٹ ڈرماٹائٹس صابن یا کیمیکل سے پھیلتا ہے، ڈش ہائیڈروٹک میں پانی کے چھالے نکلتے ہیں، نمولر میں گول سکے نما دھبے اور سیبورک میں سر پر پپڑی جمتی ہے۔',
        },
      },
      {
        heading: {
          en: 'Protecting Thin & Pediatric Skin',
          ur: 'بچوں اور نازک جلد کا تحفظ',
        },
        body: {
          en: 'Strong steroid creams thin out skin over months and rebound aggressively once stopped. Eczedermate® Advanced Skin Ointment uses pure herbal extracts safe for men, women, and children.',
          ur: 'تیز سٹیرائڈ کریمیں جلد کو پتلا کر دیتی ہیں اور چھوڑنے پر مرض دوبارہ ابھرتا ہے۔ ایگزیڈرمیٹ آئنٹمنٹ 100 فیصد ہربل اور بچوں و بڑوں کے لیے محفوظ ہے۔',
        },
      },
      {
        heading: {
          en: 'When Oral Capsules Help Chronic Eczema',
          ur: 'پرانے ایگزیما میں کھانے کی دوا کب ضروری ہے؟',
        },
        body: {
          en: 'If eczema returns seasonally or spreads across limbs with intense nighttime scratching, pairing Dorma-PF® Capsules after meals cools internal blood inflammation so external ointment heals permanently.',
          ur: 'اگر ایگزیما بار بار لوٹ آتا ہو تو کھانے کے بعد دودھ سے ڈورما پی ایف کپسول لینا اندرونی سوزش اور خارش کی جڑ ختم کر دیتا ہے۔',
        },
      },
    ],
  },
  {
    slug: 'dorma-pf-capsule-blood-purification-guide',
    title: {
      en: 'Why Oral Dorma-PF® Capsules With Warm Milk Matter for Stubborn Skin Disorders',
      ur: 'ضدی جلدی امراض میں کھانے کے ڈورما پی ایف® کپسول دودھ کے ساتھ کیوں ضروری ہیں؟',
    },
    metaTitle: {
      en: 'Dorma-PF Herbal Capsule Usage & Blood Detox Guide | Rs. 2,500',
      ur: 'ڈورما پی ایف کپسول کا طریقہ استعمال اور فوائد | 2,500 روپے',
    },
    metaDescription: {
      en: 'How oral Dorma-PF Herbal Capsules purify blood toxins, balance T-Helper immune cells, and treat Psoriasis, Eczema, Vitiligo & Urticaria when taken with warm milk.',
      ur: 'جانیں ڈورما پی ایف ہربل کپسول خون کے زہریلے مادے صاف کر کے سورائسس، ایگزیما، برص اور چھپاکی کو اندر سے کیسے ٹھیک کرتے ہیں۔',
    },
    category: {
      en: 'Internal Herbal Medicine',
      ur: 'اندرونی علاج و خوراک',
    },
    publishedDate: '2026-12-07',
    readTime: { en: '4 Min Read', ur: '4 منٹ مطالعہ' },
    coverImage: IMG_DORMA_BOTANICALS,
    coverAlt: 'Dorma-PF green herbal capsules beside warm milk glass and botanical roots',
    excerpt: {
      en: 'External ointments soothe the surface, while oral Dorma-PF® targets blood impurities and immune T-Helper/T-Regular balance behind chronic Psoriasis, Eczema, Vitiligo, and Hives.',
      ur: 'بیرونی مرہم سطح کو آرام دیتا ہے جبکہ ڈورما پی ایف کپسول خون کی صفائی اور مدافعتی توازن بحال کر کے بیماری کی جڑ ختم کرتے ہیں۔',
    },
    keywords: [
      'Dorma-PF capsule usage',
      'Blood purifier skin medicine Pakistan',
      'Vitiligo Pemphigus herbal capsules',
      'Urticaria hives natural cure',
    ],
    recommendedProduct: 'capsule',
    sections: [
      {
        heading: {
          en: 'Internal Root Causes Behind Stubborn Skin Flares',
          ur: 'پرانے جلدی امراض کی اندرونی وجہ',
        },
        body: {
          en: 'Skin flare-ups like Psoriasis, Pemphigus, Vitiligo, chronic Eczema, and Urticaria (Hives) often reflect circulating immune triggers and metabolic heat in the bloodstream.',
          ur: 'سورائسس، پیمفیگس، برص، پرانا ایگزیما اور چھپاکی عام طور پر خون میں فاسد مادوں اور مدافعتی نظام کے عدم توازن کی علامت ہوتے ہیں۔',
        },
      },
      {
        heading: {
          en: 'Correct Dosage: 30 Minutes After Meal With Milk',
          ur: 'صحیح خوراک: کھانے کے آدھا گھنٹہ بعد دودھ سے',
        },
        body: {
          en: 'Swallow 1 Dorma-PF® capsule half an hour after eating with a glass of warm milk. Milk buffers the digestive lining and helps botanical lipid-soluble compounds absorb smoothly.',
          ur: 'روزانہ 1 کپسول کھانے کے آدھا گھنٹہ بعد نیم گرم دودھ کے ساتھ لیں؛ دودھ معدے کو نرم رکھتا ہے اور دوا کے قدرتی اجزاء کو بہتر جذب کرتا ہے۔',
        },
      },
    ],
  },
  {
    slug: 'herbal-vs-steroid-creams-skin-care',
    title: {
      en: 'Steroid-Free Herbal Dermatology vs. Chemical Skin Creams: What Patients Should Know',
      ur: 'سٹیرائڈ سے پاک ہربل ادویات بمقابلہ کیمیکل کریمیں — مریضوں کے لیے ضروری آگاہی',
    },
    metaTitle: {
      en: 'Steroid-Free Herbal Skin Care vs Chemical Creams | Eczedermate',
      ur: 'سٹیرائڈ فری ہربل سکن کیئر بمقابلہ کیمیکل کریمیں | ایگزیڈرمیٹ',
    },
    metaDescription: {
      en: 'Avoid steroid rebound rashes and skin thinning. Discover how Dr. Ajmal Khan’s herbal Eczedermate Ointment restores barrier health for Tinea, Scabies & Eczema.',
      ur: 'سٹیرائڈ کریموں کے نقصان اور ری باؤنڈ الرجی سے بچیں۔ جانیں ایگزیڈرمیٹ آئنٹمنٹ داد، خارش اور ایگزیما کو محفوظ طریقے سے کیسے ٹھیک کرتی ہے۔',
    },
    category: {
      en: 'Patient Safety & E-E-A-T',
      ur: 'مریضوں کی حفاظت و آگاہی',
    },
    publishedDate: '2026-12-05',
    readTime: { en: '3 Min Read', ur: '3 منٹ مطالعہ' },
    coverImage: IMG_OINTMENT_TEXTURE,
    coverAlt: 'Pure neem and aloe botanical herbal cream formulation texture',
    excerpt: {
      en: 'Many over-the-counter skin tubes hide potent topical steroids that mask fungal ringworm or cause skin atrophy. Choose pure herbal clarity instead.',
      ur: 'بازاری کریموں میں موجود سٹیرائڈز داد اور خارش کو عارضی دبا کر بعد میں زیادہ پھیلا دیتے ہیں۔ محفوظ ہربل علاج اپنائیں۔',
    },
    keywords: [
      'Steroid free ointment Pakistan',
      'Ringworm tinea herbal cure',
      'Dr Ajmal Khan herbal dermatology',
      'Safe skin ointment for children',
    ],
    recommendedProduct: 'ointment',
    sections: [
      {
        heading: {
          en: 'The Trap of Steroid Rebound',
          ur: 'سٹیرائڈ کریموں کا خطرناک چکر',
        },
        body: {
          en: 'Steroid tubes reduce redness in hours, yet suppress local skin immunity — allowing fungal infections (Tinea Incognito) to spread silently underneath. Eczedermate® is 100% free of cortisone and harsh bleaches.',
          ur: 'سٹیرائڈ کریمیں چند گھنٹوں میں سرخی کم کر دیتی ہیں مگر جلد کی قدرتی قوت مدافعت کمزور کر کے فنگل انفیکشن کو اندر ہی اندر بڑھا دیتی ہیں۔',
        },
      },
      {
        heading: {
          en: 'Gentle Twice-Daily Barrier Recovery',
          ur: 'روزانہ دو بار جلد کی قدرتی بحالی',
        },
        body: {
          en: 'Washing with lukewarm water, avoiding harsh perfumed soaps, and applying Eczedermate® Ointment morning and night supports genuine skin barrier healing across Pakistan.',
          ur: 'نیم گرم پانی سے صفائی، خوشبودار کیمیکل صابن سے پرہیز اور صبح و شام ایگزیڈرمیٹ کا استعمال جلد کو مستقل صحت دیتا ہے۔',
        },
      },
    ],
  },
];

export const ABOUT_CLINIC_CONTENT = {
  eyebrow: {
    en: 'Clinical Authority & Herbal Formulation · E-E-A-T',
    ur: 'کلینک کا تعارف اور ہربل معیار',
  },
  title: {
    en: 'About Dr. Mohammad Ajmal Khan & Eczedermate® Skin Care Store',
    ur: 'ڈاکٹر محمد اجمل خان اور ایگزیڈرمیٹ® سکن کیئر اسٹور کا تعارف',
  },
  subtitle: {
    en: 'Dedicated herbal dermatology clinic in Madni Colony, Street 14, Bahawalnagar serving patients across every city in Pakistan with focused, two-medicine care.',
    ur: 'مدنی کالونی، اسٹریٹ 14، بہاولنگر میں واقع مستند ہربل جلدی امراض کلینک جو پاکستان بھر کے مریضوں کو دو مخصوص اور مؤثر ادویات فراہم کرتا ہے۔',
  },
  clinicImage: IMG_CLINIC_LAB,
  healedImage: IMG_SKIN_HEALED,
  pillars: [
    {
      title: {
        en: 'Exclusively Two Proven Skin Medicines',
        ur: 'صرف دو مستند جلدی ادویات پر توجہ',
      },
      body: {
        en: 'Rather than overwhelming patients with dozens of random cosmetics, our store focuses strictly on Eczedermate® Advanced Skin Ointment (Rs. 2,000/-) and Dorma-PF® Herbal Capsules (Rs. 2,500/-).',
        ur: 'درجنوں غیر ضروری مصنوعات کے بجائے ہمارا اسٹور مکمل طور پر صرف دو مستند ادویات ایگزیڈرمیٹ آئنٹمنٹ (2,000) اور ڈورما پی ایف کپسول (2,500) پر مرکوز ہے۔',
      },
    },
    {
      title: {
        en: '100% Steroid-Free & Child-Safe',
        ur: '100% سٹیرائڈ سے پاک اور محفوظ',
      },
      body: {
        en: 'Every batch is prepared using natural botanical ingredients with zero steroids, zero mercury, and zero harsh bleaching chemicals — safe for adults and children.',
        ur: 'ہر دوا قدرتی جڑی بوٹیوں سے سٹیرائڈز اور نقصان دہ کیمیکلز کے بغیر تیار کی جاتی ہے تاکہ مرد، خواتین اور بچے بلا خوف استعمال کر سکیں۔',
      },
    },
    {
      title: {
        en: 'Direct Consultation Before & After Delivery',
        ur: 'آرڈر سے پہلے اور بعد براہ راست مشورہ',
      },
      body: {
        en: 'Patients can message WhatsApp 0334-7113589 or call 0312-6433515 directly to discuss symptom duration, Psoriasis/Eczema subtypes, and exact dosage instructions.',
        ur: 'مریض دوا منگوانے سے پہلے یا استعمال کے دوران واٹس ایپ 0334-7113589 یا کال 0312-6433515 پر ڈاکٹر صاحب سے براہ راست رہنمائی لے سکتے ہیں۔',
      },
    },
  ],
};

export const LOCAL_CLINIC_SEO = {
  eyebrow: {
    en: 'Local Clinic & Nationwide COD Delivery · Bahawalnagar',
    ur: 'مقامی کلینک بہاولنگر اور پاکستان بھر میں ڈلیوری',
  },
  title: {
    en: 'Bahawalnagar Herbal Skin Clinic — Madni Colony, Street 14',
    ur: 'بہاولنگر ہربل سکن کلینک — مدنی کالونی، اسٹریٹ 14',
  },
  subtitle: {
    en: 'Visit Dr. Mohammad Ajmal Khan in Bahawalnagar or receive fast Cash on Delivery parcels across Lahore, Karachi, Islamabad, Multan, Faisalabad, Rawalpindi, and all towns of Pakistan.',
    ur: 'بہاولنگر کلینک تشریف لائیں یا لاہور، کراچی، اسلام آباد، ملتان، فیصل آباد، راولپنڈی اور پورے پاکستان میں گھر بیٹھے کیش آن ڈیلیوری پارسل حاصل کریں۔',
  },
  serviceCities: [
    { en: 'Bahawalnagar (Main Clinic)', ur: 'بہاولنگر (مرکزی کلینک)' },
    { en: 'Lahore & Central Punjab', ur: 'لاہور اور وسطی پنجاب' },
    { en: 'Karachi & Sindh', ur: 'کراچی اور سندھ' },
    { en: 'Islamabad & Rawalpindi', ur: 'اسلام آباد اور راولپنڈی' },
    { en: 'Multan & South Punjab', ur: 'ملتان اور جنوبی پنجاب' },
    { en: 'Faisalabad, Sialkot & Gujranwala', ur: 'فیصل آباد، سیالکوٹ اور گوجرانوالہ' },
    { en: 'Peshawar & Khyber Pakhtunkhwa', ur: 'پشاور اور خیبر پختونخوا' },
    { en: 'Quetta & Nationwide Tehsils', ur: 'کوئٹہ اور ملک بھر کے تمام شہر' },
  ],
};
