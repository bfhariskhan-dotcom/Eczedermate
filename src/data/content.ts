import dormaImg1 from '../assets/user_uploads/dorma-1.jpg';
import dormaImg2 from '../assets/user_uploads/dorma-2.jpg';
import eczedermateImg1 from '../assets/user_uploads/eczedermate-1.jpg';
import eczedermateImg2 from '../assets/user_uploads/eczedermate-2.jpg';
import leafletOintmentImg from '../assets/user_uploads/product2.jpg';
import leafletCapsuleImg from '../assets/user_uploads/product1.png';
import leafletSaltImg from '../assets/user_uploads/product3.jpg';
import leafletPineNutImg from '../assets/user_uploads/product4.jpg';

export type Language = 'en' | 'ur';

export type ProductKey = 'ointment' | 'capsule' | 'salt' | 'pinenuts';

export interface LocalizedText {
  en: string;
  ur: string;
}

export interface ProductGalleryImage {
  src: string;
  label: LocalizedText;
  alt: string;
}

export interface ProductSpecRow {
  label: LocalizedText;
  value: LocalizedText;
}

export interface VideoAsset {
  id: string;
  url: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  relatedProduct: ProductKey;
}

export interface ProductFullDetail {
  key: ProductKey;
  code: string;
  name: LocalizedText;
  subtitle: LocalizedText;
  priceLabel: LocalizedText;
  packDetails: LocalizedText;
  description: LocalizedText;
  longOverview: LocalizedText;
  highlights: LocalizedText[];
  specs: ProductSpecRow[];
  usageSteps: LocalizedText[];
  gallery: ProductGalleryImage[];
  primaryImage: string;
  videoUrl: string;
  whatsappMessage: string;
  ctaLabel: LocalizedText;
}

export interface HeroBannerSlide {
  id: string;
  tag: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  priceHighlight: LocalizedText;
  imagePath: string;
  imageAlt: string;
  whatsappPrefill: string;
  targetProduct: ProductKey;
}

export interface SkinConditionItem {
  id: string;
  nameEn: string;
  nameUr: string;
  category: 'chronic' | 'infectious' | 'allergic';
  summaryEn: string;
  summaryUr: string;
  protocolEn: string;
  protocolUr: string;
  recommendedBoth: boolean;
}

export interface RegimenStep {
  number: string;
  title: LocalizedText;
  description: LocalizedText;
  timing: LocalizedText;
}

export interface TestimonialItem {
  id: string;
  name: LocalizedText;
  city: LocalizedText;
  condition: LocalizedText;
  duration: LocalizedText;
  quote: LocalizedText;
  productUsed: LocalizedText;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export const SALT_STUDIO_IMG = '/src/assets/images/himalayan_salt_studio_1796576096574.jpg';
export const PINENUTS_STUDIO_IMG = '/src/assets/images/chilgoza_pinenuts_dryfruits_1796577681023.jpg';

export const OINTMENT_INDICATION_SHEET =
  '/assets/aistudio/WhatsApp_Image_2026-12-06_at_7.13.22_PM_c08c40d9.jpeg';
export const DORMA_INDICATION_SHEET =
  '/assets/aistudio/WhatsApp_Image_2026-12-06_at_7.06.52_PM_4712f358.jpeg';
export const PSORIASIS_GUIDE_SHEET =
  '/assets/aistudio/WhatsApp_Image_2026-12-06_at_7.11.53_PM_2b487b71.jpeg';

export const PRODUCT_VIDEOS: VideoAsset[] = [
  {
    id: 'video-1',
    url: 'https://librainternational.org/wp-content/uploads/2026/12/WhatsApp-Video-2026-12-06-at-6.48.28-PM.mp4',
    title: {
      en: 'Featured Care & Product Overview',
      ur: 'نمایاں ویڈیو — پروڈکٹ اور علاج کا تعارف',
    },
    subtitle: {
      en: 'Eczedermate® Herbal Care presentation by Dr. Mohammad Ajmal Khan',
      ur: 'ڈاکٹر محمد اجمل خان کی جانب سے ایگزیڈرمیٹ کا تعارف',
    },
    relatedProduct: 'ointment',
  },
  {
    id: 'video-2',
    url: 'https://librainternational.org/wp-content/uploads/2026/12/WhatsApp-Video-2026-12-06-at-7.20.36-PM.mp4',
    title: {
      en: 'Product Showcase Video II',
      ur: 'پروڈکٹ ویڈیو 2',
    },
    subtitle: {
      en: 'Closer packaging and formulation showcase',
      ur: 'پیکنگ اور معیار کی جھلک',
    },
    relatedProduct: 'capsule',
  },
  {
    id: 'video-3',
    url: 'https://librainternational.org/wp-content/uploads/2026/12/WhatsApp-Video-2026-12-06-at-7.21.35-PM.mp4',
    title: {
      en: 'Product Showcase Video III',
      ur: 'پروڈکٹ ویڈیو 3',
    },
    subtitle: {
      en: 'Export & natural product display',
      ur: 'قدرتی مصنوعات اور سپلائی کی جھلک',
    },
    relatedProduct: 'salt',
  },
];

export const CLINIC_INFO = {
  brandName: 'Eczedermate',
  tagline: {
    en: 'Herbal Skin Care · Himalayan Pink Salt · Ajmal Pine-Nuts',
    ur: 'قدرتی جلدی علاج · ہمالیائی پنک سالٹ · اجمل چلغوزے',
  },
  practitioner: {
    en: 'Dr. Mohammad Ajmal Khan',
    ur: 'ڈاکٹر محمد اجمل خان',
  },
  address: {
    en: 'Madni Colony, Street 14, Bahawalnagar, Pakistan',
    ur: 'مدنی کالونی، اسٹریٹ 14، بہاولنگر، پاکستان',
  },
  email: 'majmalkhan40@gmail.com',
  whatsappPrimaryDisplay: '0334-7113589',
  whatsappPrimaryRaw: '923347113589',
  callSecondaryDisplay: '0312-6433515',
  callSecondaryRaw: '923126433515',
  callTelHref: 'tel:+923126433515',
  pineNutLineDisplay: '0308-7297707',
  pineNutLineRaw: '923087297707',
  ointmentPricePkr: 2000,
  ointmentWeight: '50g',
  ointmentSupply: {
    en: 'One Month Supply',
    ur: 'ایک ماہ کا کورس',
  },
};

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${CLINIC_INFO.whatsappPrimaryRaw}?text=${encodeURIComponent(message)}`;
}

export const PRODUCTS_CATALOG: Record<ProductKey, ProductFullDetail> = {
  ointment: {
    key: 'ointment',
    code: 'Broad-Spectrum Skin Care · External',
    name: {
      en: 'Eczedermate® Advanced Ointment',
      ur: 'ایگزیڈرمیٹ® ایڈوانسڈ آئنٹمنٹ',
    },
    subtitle: {
      en: 'Fast Relief From Itching & Skin Infections · Natural Formula',
      ur: 'خارش اور جلدی انفیکشن سے فوری نجات · قدرتی فارمولا',
    },
    priceLabel: { en: 'Rs. 2,000/-', ur: '2,000/- روپے' },
    packDetails: {
      en: '50g Jar · Apply 2 Times Daily',
      ur: '50 گرام جار · دن میں 2 بار استعمال',
    },
    description: {
      en: 'Fast relief from fungal, bacterial & viral itching, Eczema, Psoriasis, Tinea, Scabies, Ringworm, Dermatitis, Acne, Dandruff, Urticaria & Rosacea.',
      ur: 'داد، چنبل، خارش، دھدر، مہاسے، ایگزیما اور جلد کی سوزش سمیت فنگل و بیکٹیریل انفیکشن کا فوری قدرتی علاج۔',
    },
    longOverview: {
      en: '100% herbal, steroid-free broad-spectrum ointment for men, women, and children. Targets itching, scaly patches, Impetigo, Pityriasis, Tinea, and redness without side effects.',
      ur: 'کیمیکل اور سٹیرائڈ سے پاک قدرتی مرہم جو مرد، خواتین اور بچوں سب کے لیے محفوظ ہے اور خارش، چنبل، ایگزیما اور فنگل انفیکشن کو جڑ سے ختم کرتا ہے۔',
    },
    highlights: [
      {
        en: 'Fungal, Bacterial & Viral Skin Relief · Zero Side Effects',
        ur: 'فنگل، بیکٹیریل اور وائرل جلدی امراض میں مؤثر · مضر اثرات سے پاک',
      },
      {
        en: 'Eczema, Psoriasis, Tinea, Scabies, Ringworm, Acne & Rosacea',
        ur: 'داد، چنبل، خارش، دھدر، مہاسے، ایگزیما اور سوزش جلد کا علاج',
      },
      {
        en: 'Apply 2 Times Daily · Safe for Men, Women & Children',
        ur: 'دن میں 2 بار لگائیں · مرد، خواتین اور بچوں کے لیے محفوظ',
      },
    ],
    specs: [
      { label: { en: 'Net Pack', ur: 'پیکنگ' }, value: { en: '50g Jar & Box (1 Month)', ur: '50 گرام جار و ڈبہ (1 ماہ)' } },
      { label: { en: 'Dosage', ur: 'طریقہ استعمال' }, value: { en: 'Apply 2 times daily', ur: 'دن میں 2 بار لگائیں' } },
      { label: { en: 'Price (COD)', ur: 'قیمت (COD)' }, value: { en: 'Rs. 2,000/-', ur: '2,000/- روپے' } },
      { label: { en: 'Indications', ur: 'مفید امراض' }, value: { en: 'Eczema, Psoriasis, Tinea, Scabies, Acne, Urticaria', ur: 'داد، چنبل، خارش، دھدر، مہاسے، ایگزیما' } },
    ],
    usageSteps: [
      {
        en: 'Wash and dry the affected skin gently.',
        ur: 'متاثرہ جگہ کو دھو کر صاف اور خشک کر لیں۔',
      },
      {
        en: 'Apply a thin layer of Eczedermate® Ointment 2 times daily.',
        ur: 'دن میں 2 بار متاثرہ حصے پر ہلکی تہہ لگائیں۔',
      },
      {
        en: 'For chronic Psoriasis or Eczema, pair with Dorma-PF® Capsules.',
        ur: 'پرانے چنبل اور ایگزیما میں ڈورما پی ایف کپسول ساتھ استعمال کریں۔',
      },
    ],
    primaryImage: eczedermateImg2,
    videoUrl: PRODUCT_VIDEOS[0].url,
    gallery: [
      {
        src: eczedermateImg2,
        label: { en: 'Jar & Box', ur: 'جار اور باکس' },
        alt: 'Eczedermate Advanced Ointment jar and retail box',
      },
      {
        src: eczedermateImg1,
        label: { en: '50g Jar', ur: '50 گرام جار' },
        alt: 'Eczedermate Advanced Ointment natural formula jar',
      },
      {
        src: OINTMENT_INDICATION_SHEET,
        label: { en: 'Indications Sheet', ur: 'علاج و تفصیلات' },
        alt: 'Eczedermate Skin Care indications and usage sheet',
      },
      {
        src: leafletOintmentImg,
        label: { en: 'Product Flyer', ur: 'پمفلٹ' },
        alt: 'Eczedermate Ointment Urdu and English product sheet',
      },
    ],
    whatsappMessage:
      'Assalam-o-Alaikum Dr. Mohammad Ajmal Khan, I want to order Eczedermate® Advanced Skin Ointment (50g Jar - Rs. 2,000/-).',
    ctaLabel: { en: 'View Product Page', ur: 'پروڈکٹ پیج دیکھیں' },
  },
  capsule: {
    key: 'capsule',
    code: 'H.M. Eczedermate · Blood & Immune Care',
    name: {
      en: 'Dorma-PF® Herbal Capsule',
      ur: 'ڈورما پی ایف® ہربل کپسول',
    },
    subtitle: {
      en: 'Psoriasis (5 Types), Eczema, Urticaria, Vitiligo, Pemphigus & Allergies',
      ur: 'سورائسس (5 اقسام)، ایگزیما، چھپاکی، برص، پیمفیگس اور الرجی کا خصوصی علاج',
    },
    priceLabel: { en: 'Consultation / Combo', ur: 'مشورہ / کومبو پیک' },
    packDetails: {
      en: '1 Capsule 30 Min After Meal With Milk',
      ur: '1 کیپسول کھانے کے آدھا گھنٹہ بعد دودھ سے لیں',
    },
    description: {
      en: 'Purifies blood toxins, strengthens the immune system (T-Helper / T-Regular balance), and treats Psoriasis (5 types), Eczema, Vitiligo, Pemphigus, Urticaria & Allergies.',
      ur: 'خون کے اندر زہریلے اثرات کو صاف کر کے امیونو سسٹم کو مضبوط بناتا ہے اور سورائسس کی 5 اقسام، ایگزیما، چھپاکی اور برص سے نجات دلاتا ہے۔',
    },
    longOverview: {
      en: 'A specialized herbal blood-purifier and immunomodulator for chronic autoimmune skin conditions. Remember: Psoriasis is non-contagious and treatable with balanced internal blood purification, immune support, and topical care.',
      ur: 'سورائسس متعدی بیماری نہیں اور مناسب علاج سے بہتر زندگی ممکن ہے۔ ڈورما پی ایف خون کی صفائی اور مدافعتی توازن کے لیے کھانے کے آدھا گھنٹہ بعد دودھ سے استعمال کریں۔',
    },
    highlights: [
      {
        en: 'Effective in Psoriasis (5 Types), Eczema, Vitiligo, Pemphigus & Urticaria',
        ur: 'سورائسس (چنبل) کی پانچ اقسام، ایگزیما، برص، پیمفیگس اور چھپاکی میں مفید',
      },
      {
        en: 'Purifies Blood Toxins & Balances Immune T-Helper / T-Regular Cells',
        ur: 'خون سے زہریلے اثرات پاک کر کے قوت مدافعت مضبوط بناتا ہے',
      },
      {
        en: 'Dosage: 1 Capsule 30 Minutes After Meal With Milk',
        ur: 'طریقہ استعمال: 1 کیپسول کھانے کے آدھا گھنٹہ بعد دودھ سے لیں',
      },
    ],
    specs: [
      { label: { en: 'Dosage', ur: 'خوراک' }, value: { en: '1 capsule 30 min after meal with milk', ur: '1 کیپسول کھانے کے آدھا گھنٹہ بعد دودھ سے' } },
      { label: { en: '6 Key Disorders', ur: 'اہم امراض' }, value: { en: 'Psoriasis (5 Types), Eczema, Urticaria, Vitiligo, Pemphigus, Allergies', ur: 'سورائسس، ایگزیما، چھپاکی، برص، پیمفیگس، الرجی' } },
      { label: { en: 'Mechanism', ur: 'طریقہ کار' }, value: { en: 'Blood toxin detox & immune balance', ur: 'خون کی صفائی اور امیونو سسٹم کی مضبوطی' } },
      { label: { en: 'Note', ur: 'اہم بات' }, value: { en: 'Psoriasis is non-contagious & manageable', ur: 'سورائسس متعدی نہیں اور قابل علاج ہے' } },
    ],
    usageSteps: [
      {
        en: 'Take 1 capsule half an hour after your meal with milk.',
        ur: '1 کیپسول کھانے کے آدھا گھنٹہ بعد دودھ کے ساتھ لیں۔',
      },
      {
        en: 'Avoid triggers like mental stress, smoking, and harsh irritants; maintain balanced nutrition.',
        ur: 'ذہنی دباؤ اور محرکات سے بچیں، متوازن غذا اور صاف جلد کی عادت اپنائیں۔',
      },
      {
        en: 'Pair with Eczedermate® Advanced Ointment externally for faster relief.',
        ur: 'بہتر اور تیز نتائج کے لیے ساتھ ایگزیڈرمیٹ آئنٹمنٹ لگائیں۔',
      },
    ],
    primaryImage: dormaImg1,
    videoUrl: PRODUCT_VIDEOS[1].url,
    gallery: [
      {
        src: dormaImg1,
        label: { en: 'Bottle Front', ur: 'بوتل فرنٹ' },
        alt: 'Dorma-PF Capsule natural herbal medicine bottle',
      },
      {
        src: DORMA_INDICATION_SHEET,
        label: { en: 'Dosage & 6 Disorders', ur: 'خوراک و امراض' },
        alt: 'Dorma-PF Capsule dosage with milk and 6 disorders sheet',
      },
      {
        src: PSORIASIS_GUIDE_SHEET,
        label: { en: 'Psoriasis Guide', ur: 'سورائسس گائیڈ' },
        alt: 'Psoriasis types, symptoms, triggers, and treatment guide',
      },
      {
        src: dormaImg2,
        label: { en: 'Packaging', ur: 'پیکنگ' },
        alt: 'Dorma-PF Capsule bottle packaging view',
      },
      {
        src: leafletCapsuleImg,
        label: { en: 'Immune Leaflet', ur: 'پمفلٹ' },
        alt: 'Dorma-PF T-Helper and T-Regular cell leaflet',
      },
    ],
    whatsappMessage:
      'Assalam-o-Alaikum Dr. Mohammad Ajmal Khan, I want details and consultation for Dorma-PF® Herbal Capsules.',
    ctaLabel: { en: 'View Product Page', ur: 'پروڈکٹ پیج دیکھیں' },
  },
  salt: {
    key: 'salt',
    code: 'Global Export · Natural Mineral Division',
    name: {
      en: 'Himalayan Pink Salt (Exporter)',
      ur: 'ہمالیائی پنک سالٹ (ایکسپورٹر)',
    },
    subtitle: {
      en: 'Salt Lamps · Salt Tiles · Home Décor Pieces',
      ur: 'سالٹ لیمپس · سالٹ ٹائلز · ہوم ڈیکور پیسز',
    },
    priceLabel: { en: 'Bulk & Global Export', ur: 'ہول سیل و ایکسپورٹ' },
    packDetails: {
      en: 'USA · UK · UAE · Europe · Australia · Canada',
      ur: 'امریکہ · برطانیہ · یو اے ای · یورپ · آسٹریلیا · کینیڈا',
    },
    description: {
      en: '100% Natural Himalayan Pink Salt Lamps, Wellness Salt Tiles, and Home Décor exported worldwide with reliable supply.',
      ur: '100% قدرتی ہمالیائی گلابی نمک، سالٹ لیمپس، سالٹ ٹائلز اور ہوم ڈیکور پیسز کی پاکستان اور دنیا بھر میں معیاری سپلائی۔',
    },
    longOverview: {
      en: 'Direct supply and export-grade packaging of authentic Himalayan Pink Salt products by Dr. Mohammad Ajmal Khan for domestic buyers and international markets across USA, UK, UAE, Europe, Australia, and Canada.',
      ur: 'ڈاکٹر محمد اجمل خان کی نگرانی میں خالص ہمالیائی پنک سالٹ لیمپس، ٹائلز اور ہوم ڈیکور کی دنیا بھر میں پائیدار اور معیاری ایکسپورٹ۔',
    },
    highlights: [
      {
        en: 'Natural Himalayan Salt Lamps, Wall Tiles & Home Décor Pieces',
        ur: 'قدرتی سالٹ لیمپس، وال ٹائلز اور ہوم ڈیکور آئٹمز',
      },
      {
        en: 'Global Shipping to USA, UK, UAE, Europe, Australia & Canada',
        ur: 'امریکہ، برطانیہ، یو اے ای، یورپ، آسٹریلیا اور کینیڈا میں ایکسپورٹ',
      },
      {
        en: 'Direct Bulk Supply & Export Inquiries on 0334-7113589 / 0312-6433515',
        ur: 'براہ راست آرڈر و ایکسپورٹ رابطہ: 0334-7113589 / 0312-6433515',
      },
    ],
    specs: [
      { label: { en: 'Items', ur: 'مصنوعات' }, value: { en: 'Salt Lamps, Salt Tiles & Home Décor', ur: 'سالٹ لیمپس، ٹائلز اور ہوم ڈیکور' } },
      { label: { en: 'Quality', ur: 'معیار' }, value: { en: '100% Natural Himalayan Pink Salt', ur: '100% خالص ہمالیائی نمک' } },
      { label: { en: 'Export Markets', ur: 'ایکسپورٹ' }, value: { en: 'USA, UK, UAE, Europe, Australia, Canada', ur: 'امریکہ، برطانیہ، یورپ، یو اے ای، آسٹریلیا، کینیڈا' } },
    ],
    usageSteps: [
      {
        en: 'Select Salt Lamps, Salt Tiles, or Home Décor quantities.',
        ur: 'اپنی مطلوبہ سالٹ لیمپس، ٹائلز یا ڈیکور مقدار منتخب کریں۔',
      },
      {
        en: 'Share destination city/port on WhatsApp (0334-7113589) or majmalkhan40@gmail.com.',
        ur: 'شہر یا ملک کی تفصیل واٹس ایپ (0334-7113589) یا ای میل پر بھیجیں۔',
      },
      {
        en: 'Confirm custom export packing and dispatch.',
        ur: 'پیکنگ اور ترسیل کا شیڈول حاصل کریں۔',
      },
    ],
    primaryImage: SALT_STUDIO_IMG,
    videoUrl: PRODUCT_VIDEOS[2].url,
    gallery: [
      {
        src: SALT_STUDIO_IMG,
        label: { en: 'Lamps & Tiles', ur: 'لیمپس اور ٹائلز' },
        alt: 'Himalayan Pink Salt lamps, tiles, and crystal bowl',
      },
      {
        src: leafletSaltImg,
        label: { en: 'Export Flyer', ur: 'ایکسپورٹ پمفلٹ' },
        alt: 'Himalayan Pink Salt Exporter official flyer',
      },
    ],
    whatsappMessage:
      'Assalam-o-Alaikum Dr. Mohammad Ajmal Khan, I want pricing and export/supply details for Himalayan Pink Salt (Salt Lamps, Salt Tiles, Home Décor).',
    ctaLabel: { en: 'View Product Page', ur: 'پروڈکٹ پیج دیکھیں' },
  },
  pinenuts: {
    key: 'pinenuts',
    code: 'Ajmal Pine-Nut Dealer · Wholesaler & Retailer',
    name: {
      en: 'Ajmal Pine-Nut Dealer (Dry Fruits)',
      ur: 'اجمل پائن نٹ ڈیلر (چلغوزے و ڈرائی فروٹس)',
    },
    subtitle: {
      en: 'Brown · White · Fresh Peeled Pine Nuts · Worldwide Trade',
      ur: 'براؤن · وائٹ · تازہ چلغوزہ گری · ہول سیل اور ریٹیل',
    },
    priceLabel: { en: 'Wholesale & Retail', ur: 'ہول سیل و ریٹیل' },
    packDetails: {
      en: 'Direct Lines: 0312-6433515 · 0308-7297707',
      ur: 'رابطہ نمبرز: 0312-6433515 · 0308-7297707',
    },
    description: {
      en: 'Fine-quality Pine-Nut trader offering Brown Pine Nuts, White Pine Nuts, and Fresh Peeled Pine Nuts for retail, wholesale, and export.',
      ur: 'بھورے چلغوزے، سفید چلغوزے اور تازہ چلغوزہ گری کی ہول سیل، ریٹیل اور عالمی ایکسپورٹ کے لیے بہترین دستیابی۔',
    },
    longOverview: {
      en: 'Hand-sorted fresh harvest Pine Nuts (Chilgoza) available in Brown, White, and Fresh Peeled kernel grades for domestic Cash on Delivery and international wholesale export.',
      ur: 'تازہ فصل کے معیاری چلغوزے تین اقسام میں دستیاب ہیں: بھورے چلغوزے، سفید چلغوزے اور صاف شدہ تازہ گری۔',
    },
    highlights: [
      {
        en: 'Brown, White & Fresh Peeled Pine Nuts (Hand-Sorted Quality)',
        ur: 'بھورے، سفید اور تازہ چلغوزے کی تینوں معیاری اقسام',
      },
      {
        en: 'Wholesale Sacks, Retail Packs & International Export',
        ur: 'ہول سیل، ریٹیل اور ورلڈ وائیڈ ایکسپورٹ کی سہولت',
      },
      {
        en: 'Direct Trade Lines: 0312-6433515 · 0308-7297707',
        ur: 'براہ راست نمبرز: 0312-6433515 · 0308-7297707',
      },
    ],
    specs: [
      { label: { en: 'Varieties', ur: 'اقسام' }, value: { en: 'Brown, White & Fresh Peeled', ur: 'براؤن، وائٹ اور فریش گری' } },
      { label: { en: 'Trade Scale', ur: 'سپلائی' }, value: { en: 'Wholesaler, Retailer & Exporter', ur: 'ہول سیل، ریٹیل و ایکسپورٹ' } },
      { label: { en: 'Direct Numbers', ur: 'فون نمبرز' }, value: { en: '0312-6433515 · 0308-7297707', ur: '0312-6433515 · 0308-7297707' } },
    ],
    usageSteps: [
      {
        en: 'Select Brown, White, or Fresh Peeled Pine Nuts.',
        ur: 'براؤن، وائٹ یا تازہ چلغوزہ گری منتخب کریں۔',
      },
      {
        en: 'Request today’s harvest rate on 0312-6433515 or 0308-7297707.',
        ur: 'تازہ ریٹ کے لیے 0312-6433515 یا 0308-7297707 پر رابطہ کریں۔',
      },
      {
        en: 'Confirm Pakistan Cash on Delivery or wholesale dispatch.',
        ur: 'کیش آن ڈیلیوری یا ہول سیل ترسیل بک کروائیں۔',
      },
    ],
    primaryImage: PINENUTS_STUDIO_IMG,
    videoUrl: PRODUCT_VIDEOS[2].url,
    gallery: [
      {
        src: PINENUTS_STUDIO_IMG,
        label: { en: '3 Grades', ur: 'تینوں اقسام' },
        alt: 'Brown, white, and fresh peeled pine nuts in bowls',
      },
      {
        src: leafletPineNutImg,
        label: { en: 'Dealer Flyer', ur: 'ڈیلر پمفلٹ' },
        alt: 'Ajmal Pine-Nut Dealer official flyer',
      },
    ],
    whatsappMessage:
      'Assalam-o-Alaikum Dr. Ajmal Khan, I want today’s wholesale/retail rate for Pine-Nuts (Brown / White / Fresh Pine Nuts).',
    ctaLabel: { en: 'View Product Page', ur: 'پروڈکٹ پیج دیکھیں' },
  },
};

export const HERO_BANNERS: HeroBannerSlide[] = [
  {
    id: 'banner-ointment',
    tag: {
      en: 'Broad-Spectrum Skin Care · Natural Formula · 50g',
      ur: 'براڈ اسپیکٹرم سکن کیئر · قدرتی فارمولا · 50 گرام',
    },
    title: {
      en: 'Eczedermate® Advanced Ointment',
      ur: 'ایگزیڈرمیٹ® ایڈوانسڈ آئنٹمنٹ',
    },
    subtitle: {
      en: 'Fast relief from itching, fungal/bacterial infections, Eczema, Psoriasis, Tinea, Scabies, Ringworm & Acne. Apply 2 times daily.',
      ur: 'داد، چنبل، خارش، دھدر، مہاسے، ایگزیما اور جلد کی سوزش کا فوری قدرتی علاج۔ دن میں 2 بار لگائیں۔',
    },
    priceHighlight: {
      en: 'Rs. 2,000/- · 1 Month Supply · Cash on Delivery',
      ur: 'صرف 2,000/- روپے · ایک ماہ کا کورس · کیش آن ڈیلیوری',
    },
    imagePath: eczedermateImg2,
    imageAlt: 'Eczedermate Advanced Ointment real jar and box packaging',
    whatsappPrefill: PRODUCTS_CATALOG.ointment.whatsappMessage,
    targetProduct: 'ointment',
  },
  {
    id: 'banner-capsule',
    tag: {
      en: 'H.M. Eczedermate · Natural Blood & Immune Medicine',
      ur: 'H.M. ایگزیڈرمیٹ · خون کی صفائی و مدافعتی دوا',
    },
    title: {
      en: 'Dorma-PF® Herbal Capsule',
      ur: 'ڈورما پی ایف® کپسول',
    },
    subtitle: {
      en: 'Targets Psoriasis (5 types), Eczema, Urticaria, Vitiligo, Pemphigus & Allergies. Take 1 capsule 30 min after meal with milk.',
      ur: 'سورائسس (5 اقسام)، ایگزیما، چھپاکی، برص، پیمفیگس اور الرجی کا علاج۔ کھانے کے آدھا گھنٹہ بعد 1 کیپسول دودھ سے لیں۔',
    },
    priceHighlight: {
      en: 'Blood Detox · Strengthens Immune System',
      ur: 'خون کے زہریلے اثرات صاف کرے · امیونو سسٹم مضبوط بنائے',
    },
    imagePath: dormaImg1,
    imageAlt: 'Dorma-PF Capsule natural herbal medicine bottle',
    whatsappPrefill: PRODUCTS_CATALOG.capsule.whatsappMessage,
    targetProduct: 'capsule',
  },
  {
    id: 'banner-salt',
    tag: {
      en: 'Global Exporter · USA · UK · UAE · Europe · Australia · Canada',
      ur: 'عالمی ایکسپورٹر · امریکہ · برطانیہ · یورپ · یو اے ای',
    },
    title: {
      en: 'Himalayan Pink Salt — Lamps & Tiles',
      ur: 'خالص ہمالیائی پنک سالٹ — لیمپس و ٹائلز',
    },
    subtitle: {
      en: '100% Natural Himalayan Pink Salt Lamps, Salt Tiles & Home Décor exported worldwide with reliable bulk supply.',
      ur: '100% قدرتی ہمالیائی سالٹ لیمپس، ٹائلز اور ہوم ڈیکور پیسز کی پاکستان اور دنیا بھر میں معیاری سپلائی۔',
    },
    priceHighlight: {
      en: 'Natural · Pure · Global Shipping',
      ur: 'قدرتی و خالص · عالمی شپنگ',
    },
    imagePath: SALT_STUDIO_IMG,
    imageAlt: 'Himalayan Pink Salt lamps, smooth salt tiles, and crystal bowl',
    whatsappPrefill: PRODUCTS_CATALOG.salt.whatsappMessage,
    targetProduct: 'salt',
  },
  {
    id: 'banner-pinenuts',
    tag: {
      en: 'Ajmal Pine-Nut Dealer · Wholesaler & Retailer',
      ur: 'اجمل پائن نٹ ڈیلر · ہول سیل و ریٹیل',
    },
    title: {
      en: 'Premium Pine-Nuts (Chilgoza)',
      ur: 'اعلیٰ کوالٹی چلغوزے و ڈرائی فروٹس',
    },
    subtitle: {
      en: 'Hand-sorted Brown, White & Fresh Peeled Pine Nuts for retail buyers, wholesale traders, and export.',
      ur: 'بھورے، سفید اور تازہ چلغوزہ گری کی ہول سیل، ریٹیل اور ایکسپورٹ کے لیے بہترین دستیابی۔',
    },
    priceHighlight: {
      en: 'Brown · White · Fresh Pine Nuts',
      ur: 'براؤن · وائٹ · فریش چلغوزے',
    },
    imagePath: PINENUTS_STUDIO_IMG,
    imageAlt: 'Brown, white, and fresh peeled pine nuts in bowls',
    whatsappPrefill: PRODUCTS_CATALOG.pinenuts.whatsappMessage,
    targetProduct: 'pinenuts',
  },
];

export const UI_COPY = {
  nav: {
    products: { en: 'Products', ur: 'پروڈکٹس' },
    videos: { en: 'Videos', ur: 'ویڈیوز' },
    conditions: { en: 'Skin Care', ur: 'جلدی علاج' },
    testimonials: { en: 'Reviews', ur: 'تاثرات' },
    order: { en: 'Contact', ur: 'رابطہ و آرڈر' },
    cta: { en: 'WhatsApp', ur: 'واٹس ایپ' },
  },
  hero: {
    kicker: {
      en: 'Dr. Mohammad Ajmal Khan · Bahawalnagar · Herbal Care, Himalayan Salt & Pine-Nuts',
      ur: 'ڈاکٹر محمد اجمل خان · بہاولنگر · ہربل علاج، ہمالیائی نمک اور چلغوزے',
    },
    primaryCta: {
      en: 'Inquire on WhatsApp',
      ur: 'واٹس ایپ پر معلومات لیں',
    },
    secondaryPage: {
      en: 'View Product Page',
      ur: 'پروڈکٹ پیج کھولیں',
    },
    secondaryCall: {
      en: 'Call 0312-6433515',
      ur: 'کال 0312-6433515',
    },
    metrics: [
      {
        label: { en: 'Herbal Ointment', ur: 'ہربل آئنٹمنٹ' },
        value: { en: '50g · Rs. 2,000/-', ur: '50 گرام · 2,000/- روپے' },
      },
      {
        label: { en: 'Dorma-PF® Dose', ur: 'ڈورما پی ایف خوراک' },
        value: { en: '1 Cap / Meal + Milk', ur: '1 کیپسول دودھ سے' },
      },
      {
        label: { en: 'Himalayan Salt', ur: 'ہمالیائی پنک سالٹ' },
        value: { en: 'Lamps · Tiles · Export', ur: 'لیمپس · ٹائلز · ایکسپورٹ' },
      },
      {
        label: { en: 'Ajmal Pine-Nuts', ur: 'اجمل چلغوزے' },
        value: { en: 'Brown · White · Fresh', ur: 'براؤن · وائٹ · فریش' },
      },
    ],
  },
  products: {
    sectionTitle: {
      en: 'Products & Divisions',
      ur: 'پروڈکٹس اور تفصیلات',
    },
    sectionSubtitle: {
      en: 'Select any product page for gallery photos, dosage details, and direct WhatsApp ordering.',
      ur: 'تصاویر، طریقہ استعمال اور واٹس ایپ آرڈر کے لیے متعلقہ پروڈکٹ پیج کھولیں۔',
    },
    tabs: {
      all: { en: 'All 4 Products', ur: 'تمام 4 پروڈکٹس' },
      herbal: { en: 'Herbal Skin Care', ur: 'جلدی علاج' },
      salt: { en: 'Himalayan Salt', ur: 'ہمالیائی نمک' },
      pinenuts: { en: 'Pine-Nuts', ur: 'چلغوزے' },
    },
    whatsappInquiry: {
      en: 'WhatsApp',
      ur: 'واٹس ایپ',
    },
  },
  videos: {
    sectionTitle: {
      en: 'Featured Product Videos',
      ur: 'پروڈکٹ تعارفی ویڈیوز',
    },
    sectionSubtitle: {
      en: 'Watch our featured overview alongside product clips directly on this page.',
      ur: 'پروڈکٹس کی اصل ویڈیوز براہ راست یہاں دیکھیں۔',
    },
  },
  conditions: {
    title: {
      en: 'Skin Conditions & Psoriasis Care',
      ur: 'جلدی امراض اور سورائسس کا علاج',
    },
    subtitle: {
      en: 'Psoriasis is non-contagious and manageable with internal blood purification and daily topical care.',
      ur: 'سورائسس متعدی بیماری نہیں اور مناسب علاج و احتیاط سے بہتر زندگی ممکن ہے۔',
    },
    filters: {
      all: { en: 'All Conditions', ur: 'تمام امراض' },
      chronic: { en: 'Autoimmune & Chronic', ur: 'دائمی و مدافعتی' },
      infectious: { en: 'Fungal & Bacterial', ur: 'فنگل و بیکٹیریل' },
      allergic: { en: 'Allergy & Flare-Ups', ur: 'الرجی و سوزش' },
    },
  },
  testimonials: {
    title: {
      en: 'Patient & Buyer Reviews',
      ur: 'مریضوں اور خریداروں کے تاثرات',
    },
    subtitle: {
      en: 'Verified experiences from Pakistan and international clients.',
      ur: 'پاکستان اور بیرون ملک سے صارفین کے تجربات۔',
    },
  },
  regimen: {
    title: {
      en: 'Simple Daily Protocol',
      ur: 'روزانہ استعمال کا مختصر طریقہ',
    },
    subtitle: {
      en: 'Combine external ointment twice daily with internal immune balance.',
      ur: 'روزانہ صبح و شام آئنٹمنٹ اور اندرونی کپسول کا باقاعدہ استعمال۔',
    },
  },
  order: {
    title: {
      en: 'WhatsApp, Email & Order Form',
      ur: 'واٹس ایپ، ای میل اور آرڈر فارم',
    },
    subtitle: {
      en: 'Submit your order or export inquiry directly to WhatsApp (0334-7113589) or majmalkhan40@gmail.com.',
      ur: 'اپنا آرڈر یا انکوائری سیدھا واٹس ایپ (0334-7113589) یا ای میل پر بھیجیں۔',
    },
  },
};

export const PATIENT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    name: { en: 'Tariq Mahmood', ur: 'طارق محمود' },
    city: { en: 'Bahawalnagar', ur: 'بہاولنگر' },
    condition: { en: 'Chronic Hand Eczema', ur: 'پرانا ایگزیما' },
    duration: { en: '4 Weeks', ur: '4 ہفتے' },
    quote: {
      en: 'Using Eczedermate Ointment twice daily with Dorma-PF Capsules calmed itching in week one and healed dry skin cracks steadily.',
      ur: 'ایگزیڈرمیٹ آئنٹمنٹ اور ڈورما پی ایف کپسول کے استعمال سے پہلے ہی ہفتے میں خارش کم ہوئی اور جلد ٹھیک ہو گئی۔',
    },
    productUsed: {
      en: 'Eczedermate® + Dorma-PF®',
      ur: 'ایگزیڈرمیٹ + ڈورما پی ایف',
    },
  },
  {
    id: 'rev-2',
    name: { en: 'Sadia Noreen', ur: 'سعدیہ نورین' },
    city: { en: 'Multan', ur: 'ملتان' },
    condition: { en: 'Pediatric Skin Allergy', ur: 'بچوں کی جلد کی الرجی' },
    duration: { en: '3 Weeks', ur: '3 ہفتے' },
    quote: {
      en: 'Gentle and completely chemical-free for my 7-year-old son. Zero stinging and red patches cleared within three weeks.',
      ur: 'بچے کی نازک جلد کے لیے بالکل محفوظ؛ کوئی جلن نہیں ہوئی اور سرخی تین ہفتوں میں ختم ہو گئی۔',
    },
    productUsed: {
      en: 'Eczedermate® Ointment (50g)',
      ur: 'ایگزیڈرمیٹ آئنٹمنٹ',
    },
  },
  {
    id: 'rev-3',
    name: { en: 'Faisal Al-Mansoor', ur: 'فیصل المنصور' },
    city: { en: 'Dubai, UAE', ur: 'دبئی، یو اے ای' },
    condition: { en: 'Himalayan Salt Export', ur: 'ہمالیائی سالٹ ایکسپورٹ' },
    duration: { en: 'Commercial Order', ur: 'کمرشل آرڈر' },
    quote: {
      en: 'Clean packing and authentic pink salt lamps and tiles delivered reliably on schedule for our Dubai wellness store.',
      ur: 'ہمالیائی پنک سالٹ لیمپس اور ٹائلز کی پیکنگ اور کوالٹی بہترین تھی اور کھیپ وقت پر موصول ہوئی۔',
    },
    productUsed: {
      en: 'Himalayan Pink Salt',
      ur: 'ہمالیائی پنک سالٹ',
    },
  },
  {
    id: 'rev-4',
    name: { en: 'Imran Qureshi', ur: 'عمران قریشی' },
    city: { en: 'Lahore', ur: 'لاہور' },
    condition: { en: 'Psoriasis & Fresh Pine-Nuts', ur: 'چنبل اور تازہ چلغوزے' },
    duration: { en: '6 Weeks', ur: '6 ہفتے' },
    quote: {
      en: 'Dorma-PF Capsules after meals with milk plus Eczedermate Ointment reduced scaling noticeably. Fresh pine nuts were top grade too.',
      ur: 'دودھ کے ساتھ ڈورما پی ایف اور آئنٹمنٹ سے چنبل میں نمایاں فرق آیا، اور منگوائے گئے تازہ چلغوزے بھی بہترین تھے۔',
    },
    productUsed: {
      en: 'Dorma-PF® + Pine-Nuts',
      ur: 'ڈورما پی ایف + چلغوزے',
    },
  },
];

export const SKIN_CONDITIONS: SkinConditionItem[] = [
  {
    id: 'psoriasis',
    nameEn: 'Psoriasis (5 Types)',
    nameUr: 'سورائسس / چنبل (5 اقسام)',
    category: 'chronic',
    summaryEn: 'Plaque, Guttate, Inverse & Pustular scaly patches — autoimmune, non-contagious, and treatable.',
    summaryUr: 'پلکوں والی، قطری، الٹھی جگہوں اور پستولر سورائسس — متعدی نہیں اور قابل علاج ہے۔',
    protocolEn: 'Combine Dorma-PF® (1 capsule 30 min after meal with milk) + Eczedermate® Ointment 2x daily; manage stress & triggers.',
    protocolUr: 'کھانے کے آدھا گھنٹہ بعد 1 کیپسول دودھ سے لیں اور دن میں 2 بار ایگزیڈرمیٹ آئنٹمنٹ لگائیں۔',
    recommendedBoth: true,
  },
  {
    id: 'eczema',
    nameEn: 'Eczema & Dermatitis',
    nameUr: 'ایگزیما اور ڈرماٹائٹس',
    category: 'chronic',
    summaryEn: 'Itchy, inflamed, cracked, and recurring dry skin flare-ups.',
    summaryUr: 'شدید خارش، سرخی، خشکی اور جلد کا پھٹنا۔',
    protocolEn: 'Apply Eczedermate® Ointment 2x daily; pair with Dorma-PF® Capsules for chronic cases.',
    protocolUr: 'دن میں 2 بار آئنٹمنٹ لگائیں اور دائمی ایگزیما میں ڈورما پی ایف کپسول ساتھ لیں۔',
    recommendedBoth: true,
  },
  {
    id: 'vitiligo-pemphigus',
    nameEn: 'Vitiligo & Pemphigus',
    nameUr: 'برص اور پیمفیگس',
    category: 'chronic',
    summaryEn: 'Pigment loss and autoimmune blistering linked to immune imbalance.',
    summaryUr: 'جلد کے رنگ کی تبدیلی اور مدافعتی نظام سے جڑے چھالے۔',
    protocolEn: 'Dorma-PF® Capsules purify internal blood toxins and support immune balance (1 cap after meal with milk).',
    protocolUr: 'خون کی صفائی اور مدافعتی مضبوطی کے لیے ڈورما پی ایف کپسول کھانے کے بعد دودھ سے لیں۔',
    recommendedBoth: true,
  },
  {
    id: 'urticaria',
    nameEn: 'Urticaria (Hives) & Allergy',
    nameUr: 'چھپاکی (ارٹیکیریا) اور الرجی',
    category: 'allergic',
    summaryEn: 'Sudden itchy welts, hives, and reactive skin redness.',
    summaryUr: 'اچانک خارش، دھپڑ اور موسمی یا غذائی الرجی۔',
    protocolEn: 'Use Dorma-PF® internally for blood purification alongside Eczedermate® Ointment to calm itching.',
    protocolUr: 'اندرونی خون کی صفائی کے لیے ڈورما پی ایف اور فوری سکون کے لیے آئنٹمنٹ استعمال کریں۔',
    recommendedBoth: true,
  },
  {
    id: 'fungal-tinea',
    nameEn: 'Tinea, Ringworm & Fungal',
    nameUr: 'داد، دھدر اور فنگل انفیکشن',
    category: 'infectious',
    summaryEn: 'Circular fungal patches, tinea, pityriasis, and scaly skin folds.',
    summaryUr: 'گول دھبے، داد، دھدر اور نمی والی جگہوں کا فنگس۔',
    protocolEn: 'Clean, dry the skin thoroughly, and apply Eczedermate® Ointment twice daily.',
    protocolUr: 'متاثرہ جگہ کو خشک رکھیں اور دن میں 2 بار ایگزیڈرمیٹ آئنٹمنٹ لگائیں۔',
    recommendedBoth: false,
  },
  {
    id: 'scabies-pruritus',
    nameEn: 'Pruritus Scabies',
    nameUr: 'شدید خارش (سکیبیز)',
    category: 'infectious',
    summaryEn: 'Intense itching and small bumps, especially at night.',
    summaryUr: 'رات کو بڑھنے والی شدید خارش اور باریک دانے۔',
    protocolEn: 'Apply Eczedermate® Ointment 2x daily after bathing; safe for children and adults.',
    protocolUr: 'نہانے کے بعد دن میں 2 بار لگائیں؛ بچوں اور بڑوں سب کے لیے محفوظ ہے۔',
    recommendedBoth: false,
  },
  {
    id: 'acne-rosacea',
    nameEn: 'Acne, Dandruff & Rosacea',
    nameUr: 'مہاسے، خشکی اور روزیسیا',
    category: 'allergic',
    summaryEn: 'Pimples, facial redness, dandruff scaling, and bacterial impetigo.',
    summaryUr: 'دانے مہاسے، چہرے کی سرخی اور جلد کی پرتیں۔',
    protocolEn: 'Apply Eczedermate® Ointment twice daily to soothe redness and clear surface microbes.',
    protocolUr: 'دن میں 2 بار متاثرہ حصوں پر ہلکی تہہ لگائیں۔',
    recommendedBoth: false,
  },
  {
    id: 'dryness-erythema',
    nameEn: 'Dryness, Scaling & Erythema',
    nameUr: 'خشکی، لالی اور جلد کی سوزش',
    category: 'allergic',
    summaryEn: 'Rough, flaky, inflamed skin triggered by cold weather or stress.',
    summaryUr: 'موسمی خشکی، سردی یا ذہنی دباؤ سے جلد کا سرخ اور کھردرا ہونا۔',
    protocolEn: 'Apply Eczedermate® Ointment daily to restore moisture and calm skin barrier.',
    protocolUr: 'روزانہ استعمال سے جلد کی قدرتی نمی اور نرمی بحال ہوتی ہے۔',
    recommendedBoth: false,
  },
];

export const REGIMEN_STEPS: RegimenStep[] = [
  {
    number: '01',
    title: { en: 'Cleanse & Dry', ur: 'صفائی اور خشکی' },
    description: {
      en: 'Wash gently with lukewarm water and pat dry without rubbing.',
      ur: 'نیم گرم پانی سے دھو کر نرمی سے خشک کریں۔',
    },
    timing: { en: 'Morning & Night', ur: 'صبح و شام' },
  },
  {
    number: '02',
    title: { en: 'Apply Eczedermate®', ur: 'ایگزیڈرمیٹ آئنٹمنٹ' },
    description: {
      en: 'Apply a thin layer of Eczedermate® Ointment 2 times daily.',
      ur: 'دن میں 2 بار متاثرہ جلد پر ہلکی تہہ لگائیں۔',
    },
    timing: { en: '2x Daily · 50g', ur: 'دن میں 2 بار' },
  },
  {
    number: '03',
    title: { en: 'Dorma-PF® With Milk', ur: 'ڈورما پی ایف دودھ سے' },
    description: {
      en: 'Take 1 capsule 30 minutes after meal with milk to purify blood & support immunity.',
      ur: '1 کیپسول کھانے کے آدھا گھنٹہ بعد دودھ کے ساتھ لیں۔',
    },
    timing: { en: 'After Meal', ur: 'کھانے کے بعد' },
  },
  {
    number: '04',
    title: { en: 'Avoid Triggers', ur: 'محرکات سے احتیاط' },
    description: {
      en: 'Reduce stress, harsh soaps, and smoking while completing the 30-day supply.',
      ur: 'ذہنی دباؤ اور کیمیکل صابن سے بچیں اور 1 ماہ کا کورس مکمل کریں۔',
    },
    timing: { en: '30-Day Course', ur: '1 ماہ کا کورس' },
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'safe-children',
    question: {
      en: 'Is Eczedermate® Ointment safe for children and all skin types?',
      ur: 'کیا ایگزیڈرمیٹ آئنٹمنٹ بچوں اور ہر قسم کی جلد کے لیے محفوظ ہے؟',
    },
    answer: {
      en: 'Yes. It is 100% herbal, chemical-free, and steroid-free for men, women, and children. Apply 2 times daily.',
      ur: 'جی ہاں۔ یہ 100% قدرتی اور کیمیکل سے پاک ہے، مرد، خواتین اور بچوں سب کے لیے محفوظ ہے۔ دن میں 2 بار لگائیں۔',
    },
  },
  {
    id: 'dorma-dosage',
    question: {
      en: 'How should Dorma-PF® Capsules be taken?',
      ur: 'ڈورما پی ایف کپسول استعمال کرنے کا طریقہ کیا ہے؟',
    },
    answer: {
      en: 'Take 1 capsule half an hour after your meal with milk, or follow Dr. Mohammad Ajmal Khan’s advice on 0334-7113589.',
      ur: '1 کیپسول کھانے کے آدھا گھنٹہ بعد دودھ کے ساتھ لیں، یا 0334-7113589 پر ڈاکٹر اجمل خان سے مشورہ کریں۔',
    },
  },
  {
    id: 'salt-pinenuts',
    question: {
      en: 'Do you export Himalayan Pink Salt and Pine-Nuts?',
      ur: 'کیا ہمالیائی پنک سالٹ اور چلغوزے ہول سیل و ایکسپورٹ میں دستیاب ہیں؟',
    },
    answer: {
      en: 'Yes — Salt Lamps, Salt Tiles & Décor (USA, UK, UAE, Europe, Australia, Canada) plus Brown, White & Fresh Pine-Nuts worldwide.',
      ur: 'جی ہاں — سالٹ لیمپس، ٹائلز اور ڈیکور دنیا بھر میں ایکسپورٹ کیے جاتے ہیں، اور براؤن، وائٹ و فریش چلغوزے ہول سیل و ریٹیل میں دستیاب ہیں۔',
    },
  },
  {
    id: 'contact-channels',
    question: {
      en: 'Which number should I message or call?',
      ur: 'واٹس ایپ، کال اور ای میل کے لیے کون سا نمبر استعمال کریں؟',
    },
    answer: {
      en: 'WhatsApp: 0334-7113589 · Call & WhatsApp: 0312-6433515 · Pine-Nuts: 0308-7297707 · Email: majmalkhan40@gmail.com.',
      ur: 'واٹس ایپ: 0334-7113589 · کال و واٹس ایپ: 0312-6433515 · چلغوزے: 0308-7297707 · ای میل: majmalkhan40@gmail.com۔',
    },
  },
];
