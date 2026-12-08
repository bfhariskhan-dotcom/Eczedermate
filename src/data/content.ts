import dormaImg1 from '../assets/user_uploads/dorma-1.jpg';
import dormaImg2 from '../assets/user_uploads/dorma-2.jpg';
import eczedermateImg1 from '../assets/user_uploads/eczedermate-1.jpg';
import eczedermateImg2 from '../assets/user_uploads/eczedermate-2.jpg';
import leafletOintmentImg from '../assets/user_uploads/product2.jpg';
import leafletCapsuleImg from '../assets/user_uploads/product1.png';

export type Language = 'en' | 'ur';

export type ProductKey = 'ointment' | 'capsule';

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
  posterUrl: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  relatedProduct: ProductKey;
}

export interface VisualGuideCard {
  id: string;
  src: string;
  title: LocalizedText;
  caption: LocalizedText;
}

export interface ProductFullDetail {
  key: ProductKey;
  code: string;
  pricePkr: number;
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
  conditionVisuals: VisualGuideCard[];
  careVisuals: VisualGuideCard[];
  primaryImage: string;
  videoUrl: string;
  videoPoster: string;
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
  imagePath: string;
  summaryEn: string;
  summaryUr: string;
  protocolEn: string;
  protocolUr: string;
  recommendedBoth: boolean;
}

export interface RegimenStep {
  number: string;
  imagePath: string;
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

// Local User Clinical Sheets
export const OINTMENT_INDICATION_SHEET =
  '/assets/aistudio/WhatsApp_Image_2026-12-06_at_7.13.22_PM_c08c40d9.jpeg';
export const DORMA_INDICATION_SHEET =
  '/assets/aistudio/WhatsApp_Image_2026-12-06_at_7.06.52_PM_4712f358.jpeg';
export const PSORIASIS_GUIDE_SHEET =
  '/assets/aistudio/WhatsApp_Image_2026-12-06_at_7.11.53_PM_2b487b71.jpeg';

export interface SkinSubtypeItem {
  id: string;
  src: string;
  name: LocalizedText;
  summary: LocalizedText;
  medicineNote: LocalizedText;
}

// Generated Video Poster Thumbnails (9:16 Portrait)
export const VIDEO_POSTER_1 = '/src/assets/images/thumb_eczedermate_care_1796640898832.jpg';
export const VIDEO_POSTER_2 = '/src/assets/images/thumb_dorma_immunity_1796640898818.jpg';
export const VIDEO_POSTER_3 = '/src/assets/images/thumb_clinical_recovery_1796640900982.jpg';

// Generated Clinical Skin Condition & Herbal Formulation Visuals
export const IMG_OINTMENT_TEXTURE = '/src/assets/images/herbal_ointment_texture_1796640900174.jpg';
export const IMG_DORMA_BOTANICALS = '/src/assets/images/dorma_herbal_botanicals_1796640900105.jpg';
export const IMG_CLINIC_LAB = '/src/assets/images/herbal_clinic_laboratory_1796640931804.jpg';
export const IMG_SKIN_HEALED = '/src/assets/images/skin_healed_barrier_1796640931284.jpg';
export const IMG_SKIN_ECZEMA = '/src/assets/images/skin_eczema_dermatitis_1796640930175.jpg';
export const IMG_SKIN_PSORIASIS = '/src/assets/images/skin_psoriasis_plaques_1796640929642.jpg';
export const IMG_SKIN_FUNGAL = '/src/assets/images/skin_fungal_ringworm_1796640930186.jpg';
export const IMG_SKIN_SCABIES = '/src/assets/images/skin_scabies_allergy_1796640931000.jpg';

// 5 Clinical Psoriasis Subtype Visuals
export const IMG_PSO_PLAQUE = IMG_SKIN_PSORIASIS;
export const IMG_PSO_GUTTATE = '/src/assets/images/psoriasis_guttate_1796650685482.jpg';
export const IMG_PSO_INVERSE = '/src/assets/images/psoriasis_inverse_1796650718209.jpg';
export const IMG_PSO_PUSTULAR = '/src/assets/images/psoriasis_pustular_1796650685490.jpg';
export const IMG_PSO_ERYTHRO = '/src/assets/images/psoriasis_erythrodermic_1796650686456.jpg';

// 5 Clinical Eczema Subtype Visuals
export const IMG_ECZ_ATOPIC = IMG_SKIN_ECZEMA;
export const IMG_ECZ_CONTACT = '/src/assets/images/eczema_contact_1796650719424.jpg';
export const IMG_ECZ_DYSHIDROTIC = '/src/assets/images/eczema_dyshidrotic_1796650719642.jpg';
export const IMG_ECZ_NUMMULAR = '/src/assets/images/eczema_nummular_1796650719792.jpg';
export const IMG_ECZ_SEBORRHEIC = '/src/assets/images/eczema_seborrheic_1796650720202.jpg';

export const PRODUCT_VIDEOS: VideoAsset[] = [
  {
    id: 'video-1',
    url: 'https://librainternational.org/wp-content/uploads/2026/12/WhatsApp-Video-2026-12-06-at-6.48.28-PM.mp4',
    posterUrl: VIDEO_POSTER_1,
    title: {
      en: 'Eczedermate® Skin Ointment Care Overview',
      ur: 'ایگزیڈرمیٹ® سکن آئنٹمنٹ کا تعارف',
    },
    subtitle: {
      en: 'Topical relief for Eczema, Psoriasis, Scabies & Fungal skin care',
      ur: 'ایگزیما، چنبل، خارش اور فنگل انفیکشن کے لیے مرہم کا تعارف',
    },
    relatedProduct: 'ointment',
  },
  {
    id: 'video-2',
    url: 'https://librainternational.org/wp-content/uploads/2026/12/WhatsApp-Video-2026-12-06-at-7.20.36-PM.mp4',
    posterUrl: VIDEO_POSTER_2,
    title: {
      en: 'Dorma-PF® Capsule & Blood Detox Showcase',
      ur: 'ڈورما پی ایف® کپسول اور خون کی صفائی',
    },
    subtitle: {
      en: 'Internal immune & blood-purifying therapy for stubborn disorders',
      ur: 'اندرونی مدافعتی توازن اور خون کی صفائی کی ویڈیو',
    },
    relatedProduct: 'capsule',
  },
  {
    id: 'video-3',
    url: 'https://librainternational.org/wp-content/uploads/2026/12/WhatsApp-Video-2026-12-06-at-7.21.35-PM.mp4',
    posterUrl: VIDEO_POSTER_3,
    title: {
      en: 'Dual Skin Disease Recovery Protocol',
      ur: 'مکمل جلدی علاج اور روزانہ احتیاط',
    },
    subtitle: {
      en: 'Combining external herbal ointment and Dorma-PF® Capsules',
      ur: 'آئنٹمنٹ اور کپسول کے مشترکہ استعمال کا طریقہ',
    },
    relatedProduct: 'ointment',
  },
];

export const CLINIC_INFO = {
  brandName: 'Eczedermate® Skin Care Store',
  tagline: {
    en: 'Psoriasis & Eczema Skin Care · Herbal Dermatology Store',
    ur: 'سورائسس اور ایگزیما سکن کیئر · ہربل میڈیسن اسٹور',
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
  ointmentPricePkr: 2000,
  capsulePricePkr: 2500,
  ointmentWeight: '50g',
  ointmentSupply: {
    en: 'One Month Supply',
    ur: 'ایک ماہ کا کورس',
  },
};

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${CLINIC_INFO.whatsappPrimaryRaw}?text=${encodeURIComponent(message)}`;
}

const SHARED_CONDITION_VISUALS: VisualGuideCard[] = [
  {
    id: 'vis-eczema',
    src: IMG_SKIN_ECZEMA,
    title: { en: 'Eczema & Dermatitis', ur: 'ایگزیما اور ڈرماٹائٹس' },
    caption: {
      en: 'Soothes cracked, inflamed, dry skin flare-ups.',
      ur: 'خشکی، سرخی اور پھٹی جلد کو سکون دیتا ہے۔',
    },
  },
  {
    id: 'vis-psoriasis',
    src: IMG_SKIN_PSORIASIS,
    title: { en: 'Psoriasis (5 Types)', ur: 'سورائسس / چنبل' },
    caption: {
      en: 'Targets thick silvery scales & redness.',
      ur: 'جلد پر موٹی پرتوں اور چنبل کا علاج۔',
    },
  },
  {
    id: 'vis-fungal',
    src: IMG_SKIN_FUNGAL,
    title: { en: 'Tinea & Ringworm', ur: 'داد، دھدر اور فنگس' },
    caption: {
      en: 'Clears circular fungal rings & microbial spots.',
      ur: 'گول دھبوں، داد اور فنگل انفیکشن کا خاتمہ۔',
    },
  },
  {
    id: 'vis-scabies',
    src: IMG_SKIN_SCABIES,
    title: { en: 'Scabies & Urticaria', ur: 'شدید خارش اور چھپاکی' },
    caption: {
      en: 'Fast itch relief for allergic welts & hives.',
      ur: 'رات کی شدید خارش، سکیبیز اور چھپاکی میں فوری آرام۔',
    },
  },
];

export const PRODUCTS_CATALOG: Record<ProductKey, ProductFullDetail> = {
  ointment: {
    key: 'ointment',
    code: 'Broad-Spectrum Skin Care · External Medicine',
    pricePkr: CLINIC_INFO.ointmentPricePkr,
    name: {
      en: 'Eczedermate® Advanced Skin Ointment',
      ur: 'ایگزیڈرمیٹ® ایڈوانسڈ سکن آئنٹمنٹ',
    },
    subtitle: {
      en: 'Fast Relief From Itching & Skin Infections · 100% Herbal Formula',
      ur: 'خارش اور جلدی انفیکشن سے فوری نجات · 100% قدرتی فارمولا',
    },
    priceLabel: { en: 'Rs. 2,000/-', ur: '2,000/- روپے' },
    packDetails: {
      en: '50g Jar · One Month Course · Apply 2x Daily',
      ur: '50 گرام جار · ایک ماہ کا کورس · دن میں 2 بار',
    },
    description: {
      en: 'Steroid-free herbal topical medicine for Eczema, Psoriasis, Fungal Ringworm (Tinea), Pruritus Scabies, Dermatitis, Acne, Dandruff, Urticaria & Rosacea.',
      ur: 'داد، چنبل، خارش، دھدر، مہاسے، ایگزیما، سکیبیز اور جلد کی سوزش کا سٹیرائڈ سے پاک قدرتی بیرونی علاج۔',
    },
    longOverview: {
      en: 'Formulated by Dr. Mohammad Ajmal Khan as a 100% chemical-free herbal dermatology ointment safe for men, women, and children. Penetrates dry, itchy, scaly, or infected skin patches to calm irritation, fight fungal/bacterial/viral microbes, and restore healthy skin moisture.',
      ur: 'کیمیکل اور سٹیرائڈ سے مکمل پاک قدرتی مرہم جو مرد، خواتین اور بچوں سب کے لیے محفوظ ہے۔ یہ متاثرہ جلد کی تہوں میں جذب ہو کر خارش، فنگل و بیکٹیریل انفیکشن، داد، چنبل اور ایگزیما کو جڑ سے ختم کرتا ہے۔',
    },
    highlights: [
      {
        en: 'Fungal, Bacterial & Viral Skin Relief · 100% Steroid-Free',
        ur: 'فنگل، بیکٹیریل اور وائرل جلدی امراض میں مؤثر · سٹیرائڈ سے پاک',
      },
      {
        en: 'Targets Eczema, Psoriasis, Tinea, Scabies, Ringworm & Dermatitis',
        ur: 'داد، چنبل، خارش، دھدر، سکیبیز اور ایگزیما کا مکمل علاج',
      },
      {
        en: 'Price: Rs. 2,000/- · 50g Pack · Nationwide Cash on Delivery',
        ur: 'قیمت: 2,000/- روپے · 50 گرام پیک · پاکستان بھر میں کیش آن ڈیلیوری',
      },
    ],
    specs: [
      { label: { en: 'Medicine Type', ur: 'دوا کی قسم' }, value: { en: 'Herbal External Skin Ointment', ur: 'ہربل بیرونی سکن آئنٹمنٹ' } },
      { label: { en: 'Price (COD)', ur: 'قیمت (COD)' }, value: { en: 'Rs. 2,000/-', ur: '2,000/- روپے' } },
      { label: { en: 'Net Weight', ur: 'وزن و پیکنگ' }, value: { en: '50g Jar & Box (1 Month)', ur: '50 گرام جار و باکس (1 ماہ)' } },
      { label: { en: 'Application', ur: 'طریقہ استعمال' }, value: { en: 'Apply thin layer 2 times daily', ur: 'دن میں 2 بار ہلکی تہہ لگائیں' } },
      { label: { en: 'Indications', ur: 'مفید امراض' }, value: { en: 'Eczema, Psoriasis, Tinea, Scabies, Acne, Urticaria', ur: 'داد، چنبل، خارش، دھدر، مہاسے، ایگزیما' } },
    ],
    usageSteps: [
      {
        en: 'Cleanse and pat dry the affected skin gently using lukewarm water.',
        ur: 'متاثرہ جگہ کو نیم گرم پانی سے دھو کر صاف اور خشک کر لیں۔',
      },
      {
        en: 'Apply a thin, even layer of Eczedermate® Ointment 2 times daily (morning & night).',
        ur: 'صبح و شام دن میں 2 بار متاثرہ حصے پر آئنٹمنٹ کی ہلکی تہہ لگائیں۔',
      },
      {
        en: 'For stubborn Psoriasis, Eczema, Vitiligo, or Urticaria, pair with Dorma-PF® Capsules (Rs. 2,500/-).',
        ur: 'پرانے چنبل، ایگزیما یا برص میں ڈورما پی ایف کپسول (2,500 روپے) ساتھ استعمال کریں۔',
      },
    ],
    primaryImage: eczedermateImg2,
    videoUrl: PRODUCT_VIDEOS[0].url,
    videoPoster: VIDEO_POSTER_1,
    gallery: [
      {
        src: eczedermateImg2,
        label: { en: 'Jar & Box', ur: 'جار اور باکس' },
        alt: 'Eczedermate Advanced Ointment real jar and retail box',
      },
      {
        src: eczedermateImg1,
        label: { en: '50g Bottle', ur: '50 گرام پیک' },
        alt: 'Eczedermate Advanced Ointment 50g jar',
      },
      {
        src: IMG_OINTMENT_TEXTURE,
        label: { en: 'Herbal Texture', ur: 'ہربل ساخت' },
        alt: 'Macro view of smooth soothing Eczedermate herbal cream texture with neem and aloe',
      },
      {
        src: OINTMENT_INDICATION_SHEET,
        label: { en: 'Indications', ur: 'علاج شیٹ' },
        alt: 'Eczedermate Skin Care medical indications sheet',
      },
      {
        src: IMG_SKIN_HEALED,
        label: { en: 'Daily Care', ur: 'جلد کی بحالی' },
        alt: 'Applying soothing herbal skin ointment onto clean skin',
      },
      {
        src: leafletOintmentImg,
        label: { en: 'Leaflet', ur: 'پمفلٹ' },
        alt: 'Eczedermate Urdu and English clinical leaflet',
      },
    ],
    conditionVisuals: SHARED_CONDITION_VISUALS,
    careVisuals: [
      {
        id: 'care-texture',
        src: IMG_OINTMENT_TEXTURE,
        title: { en: 'Pure Botanical Base', ur: 'خالص قدرتی اجزاء' },
        caption: {
          en: 'Non-greasy natural botanical texture with neem, chamomile & aloe extracts.',
          ur: 'نیم اور ایلوویرا کے قدرتی عرق سے تیار نرم اور بے ضرر مرہم۔',
        },
      },
      {
        id: 'care-apply',
        src: IMG_SKIN_HEALED,
        title: { en: 'Gentle Twice-Daily Relief', ur: 'دن میں 2 بار آرام' },
        caption: {
          en: 'Calms itch cycles rapidly without stinging or steroid thinning.',
          ur: 'جلن اور سٹیرائڈ کے نقصان کے بغیر جلد کو نرمی اور سکون دیتا ہے۔',
        },
      },
      {
        id: 'care-lab',
        src: IMG_CLINIC_LAB,
        title: { en: 'Clinic Formulation Standards', ur: 'کلینک کا معیار' },
        caption: {
          en: 'Prepared under strict supervision of Dr. Mohammad Ajmal Khan.',
          ur: 'ڈاکٹر محمد اجمل خان کی نگرانی میں تیار کردہ معیاری دوا۔',
        },
      },
    ],
    whatsappMessage:
      'Assalam-o-Alaikum Dr. Mohammad Ajmal Khan, I want to order Eczedermate® Advanced Skin Ointment (50g Jar - Rs. 2,000/- COD).',
    ctaLabel: { en: 'Open Medicine Page', ur: 'دوا کا پیج دیکھیں' },
  },
  capsule: {
    key: 'capsule',
    code: 'H.M. Eczedermate · Internal Blood & Immune Medicine',
    pricePkr: CLINIC_INFO.capsulePricePkr,
    name: {
      en: 'Dorma-PF® Herbal Capsule',
      ur: 'ڈورما پی ایف® ہربل کپسول',
    },
    subtitle: {
      en: 'Internal Blood Detox & Immune Support · Psoriasis (5 Types), Eczema & Vitiligo',
      ur: 'خون کی صفائی اور مدافعتی توازن · سورائسس (5 اقسام)، ایگزیما اور برص کا علاج',
    },
    priceLabel: { en: 'Rs. 2,500/-', ur: '2,500/- روپے' },
    packDetails: {
      en: '1 Capsule 30 Min After Meal With Milk',
      ur: '1 کیپسول کھانے کے آدھا گھنٹہ بعد دودھ سے لیں',
    },
    description: {
      en: 'Purifies internal blood toxins, balances immune T-Helper / T-Regular cells, and treats Psoriasis (5 types), Eczema, Urticaria, Vitiligo, Pemphigus & Allergies.',
      ur: 'خون کے اندر زہریلے اثرات کو صاف کر کے امیونو سسٹم کو مضبوط بناتا ہے اور سورائسس کی 5 اقسام، ایگزیما، چھپاکی اور برص سے نجات دلاتا ہے۔',
    },
    longOverview: {
      en: 'True long-term relief from stubborn autoimmune and allergic skin diseases starts inside the bloodstream. Dorma-PF® (Rs. 2,500/-) targets T-Helper and T-Regular immune imbalance while clearing toxic blood heat that fuels Psoriasis flares, Eczema, Urticaria (Hives), Vitiligo, and Pemphigus.',
      ur: 'ضدی اور دائمی جلدی امراض کا مستقل علاج صرف اوپری کریم سے ممکن نہیں؛ خون کی صفائی اور مدافعتی نظام کی مضبوطی ضروری ہے۔ ڈورما پی ایف® (2,500/- روپے) اندرونی زہریلے مادوں کو صاف کر کے جلد کو اندر سے صحت مند بناتا ہے۔',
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
        en: 'Price: Rs. 2,500/- · Dose: 1 Capsule After Meal With Milk',
        ur: 'قیمت: 2,500/- روپے · 1 کیپسول کھانے کے آدھا گھنٹہ بعد دودھ سے',
      },
    ],
    specs: [
      { label: { en: 'Medicine Type', ur: 'دوا کی قسم' }, value: { en: 'Internal Herbal Blood & Immune Capsule', ur: 'اندرونی ہربل کپسول' } },
      { label: { en: 'Price (COD)', ur: 'قیمت (COD)' }, value: { en: 'Rs. 2,500/-', ur: '2,500/- روپے' } },
      { label: { en: 'Dosage', ur: 'خوراک' }, value: { en: '1 capsule 30 min after meal with milk', ur: '1 کیپسول کھانے کے آدھا گھنٹہ بعد دودھ سے' } },
      { label: { en: '6 Key Disorders', ur: 'اہم امراض' }, value: { en: 'Psoriasis (5 Types), Eczema, Urticaria, Vitiligo, Pemphigus, Allergies', ur: 'سورائسس، ایگزیما، چھپاکی، برص، پیمفیگس، الرجی' } },
      { label: { en: 'Dual Care Option', ur: 'مکمل کورس' }, value: { en: 'Pair with Ointment (Total Rs. 4,500/-)', ur: 'آئنٹمنٹ کے ساتھ (کل 4,500/- روپے)' } },
    ],
    usageSteps: [
      {
        en: 'Take 1 Dorma-PF® capsule half an hour after your meal with a glass of warm milk.',
        ur: '1 ڈورما پی ایف کپسول کھانے کے آدھا گھنٹہ بعد نیم گرم دودھ کے ساتھ لیں۔',
      },
      {
        en: 'Avoid known triggers such as mental stress, smoking, and harsh chemical soaps.',
        ur: 'ذہنی دباؤ، تمباکو نوشی اور کیمیکل صابن سے پرہیز کریں۔',
      },
      {
        en: 'Combine externally with Eczedermate® Ointment (Rs. 2,000/-) twice daily for complete healing.',
        ur: 'مکمل اور تیز صحتیابی کے لیے ساتھ ایگزیڈرمیٹ آئنٹمنٹ دن میں 2 بار لگائیں۔',
      },
    ],
    primaryImage: dormaImg1,
    videoUrl: PRODUCT_VIDEOS[1].url,
    videoPoster: VIDEO_POSTER_2,
    gallery: [
      {
        src: dormaImg1,
        label: { en: 'Bottle Front', ur: 'بوتل فرنٹ' },
        alt: 'Dorma-PF Capsule natural herbal medicine bottle',
      },
      {
        src: dormaImg2,
        label: { en: 'Packaging', ur: 'پیکنگ' },
        alt: 'Dorma-PF Capsule bottle side view',
      },
      {
        src: IMG_DORMA_BOTANICALS,
        label: { en: 'Dose With Milk', ur: 'دودھ و اجزاء' },
        alt: 'Green herbal Dorma-PF capsules alongside milk glass and herbal roots',
      },
      {
        src: DORMA_INDICATION_SHEET,
        label: { en: '6 Disorders', ur: 'امراض چارٹ' },
        alt: 'Dorma-PF Capsule dosage with milk and 6 disorders sheet',
      },
      {
        src: PSORIASIS_GUIDE_SHEET,
        label: { en: 'Psoriasis Guide', ur: 'سورائسس گائیڈ' },
        alt: 'Psoriasis types, symptoms, triggers, and treatment guide',
      },
      {
        src: leafletCapsuleImg,
        label: { en: 'Immune Sheet', ur: 'امیون پمفلٹ' },
        alt: 'Dorma-PF T-Helper and T-Regular immune cell leaflet',
      },
    ],
    conditionVisuals: SHARED_CONDITION_VISUALS,
    careVisuals: [
      {
        id: 'cap-milk',
        src: IMG_DORMA_BOTANICALS,
        title: { en: 'Natural Capsule & Milk Protocol', ur: 'کپسول اور دودھ کا استعمال' },
        caption: {
          en: 'Take 1 capsule 30 minutes after meals with pure milk for optimal absorption.',
          ur: 'بہتر اثر کے لیے کھانے کے آدھا گھنٹہ بعد دودھ کے ساتھ لیں۔',
        },
      },
      {
        id: 'cap-lab',
        src: IMG_CLINIC_LAB,
        title: { en: 'Internal Blood Purification', ur: 'اندرونی خون کی صفائی' },
        caption: {
          en: 'Cleanses toxic impurities behind chronic autoimmune flare-ups.',
          ur: 'خون میں موجود فاسد اور زہریلے مادوں کو صاف کر کے جلد نکھارتا ہے۔',
        },
      },
      {
        id: 'cap-barrier',
        src: IMG_SKIN_HEALED,
        title: { en: 'Synergy With Ointment', ur: 'آئنٹمنٹ کے ساتھ دوہرا اثر' },
        caption: {
          en: 'Inside + Outside action works faster on chronic Psoriasis & Eczema.',
          ur: 'اندرونی کپسول اور بیرونی مرہم مل کر پرانے چنبل اور ایگزیما کو جلد ٹھیک کرتے ہیں۔',
        },
      },
    ],
    whatsappMessage:
      'Assalam-o-Alaikum Dr. Mohammad Ajmal Khan, I want to order Dorma-PF® Herbal Capsules (Rs. 2,500/- COD).',
    ctaLabel: { en: 'Open Medicine Page', ur: 'دوا کا پیج دیکھیں' },
  },
};

export const HERO_BANNERS: HeroBannerSlide[] = [
  {
    id: 'banner-ointment',
    tag: {
      en: 'Broad-Spectrum Skin Care · External Medicine · 50g Jar',
      ur: 'براڈ اسپیکٹرم سکن کیئر · قدرتی بیرونی دوا · 50 گرام جار',
    },
    title: {
      en: 'Eczedermate® Advanced Skin Ointment',
      ur: 'ایگزیڈرمیٹ® ایڈوانسڈ سکن آئنٹمنٹ',
    },
    subtitle: {
      en: 'Fast natural relief from itching, fungal & bacterial skin infections, Eczema, Psoriasis, Tinea, Scabies, Ringworm, Acne & Dermatitis.',
      ur: 'داد، چنبل، خارش، دھدر، سکیبیز، مہاسے، ایگزیما اور جلد کی سوزش کا فوری سٹیرائڈ سے پاک قدرتی علاج۔ دن میں 2 بار لگائیں۔',
    },
    priceHighlight: {
      en: 'Price: Rs. 2,000/- · One Month Supply · Cash on Delivery',
      ur: 'قیمت: 2,000/- روپے · ایک ماہ کا کورس · کیش آن ڈیلیوری',
    },
    imagePath: eczedermateImg2,
    imageAlt: 'Eczedermate Advanced Skin Ointment 50g jar and retail box',
    whatsappPrefill: PRODUCTS_CATALOG.ointment.whatsappMessage,
    targetProduct: 'ointment',
  },
  {
    id: 'banner-capsule',
    tag: {
      en: 'H.M. Eczedermate · Internal Blood Detox & Immune Care',
      ur: 'H.M. ایگزیڈرمیٹ · خون کی صفائی و مدافعتی علاج',
    },
    title: {
      en: 'Dorma-PF® Herbal Capsule',
      ur: 'ڈورما پی ایف® ہربل کپسول',
    },
    subtitle: {
      en: 'Purifies blood toxins and strengthens immune balance for Psoriasis (5 types), Eczema, Urticaria, Vitiligo, Pemphigus & Allergies. Take 1 capsule after meal with milk.',
      ur: 'خون کے زہریلے اثرات صاف کر کے سورائسس (5 اقسام)، ایگزیما، چھپاکی، برص، پیمفیگس اور الرجی کا مستقل علاج۔ 1 کیپسول کھانے کے بعد دودھ سے لیں۔',
    },
    priceHighlight: {
      en: 'Price: Rs. 2,500/- · Blood Detox · Immune Support',
      ur: 'قیمت: 2,500/- روپے · خون کی صفائی · امیونو سسٹم مضبوط بنائے',
    },
    imagePath: dormaImg1,
    imageAlt: 'Dorma-PF Herbal Capsule bottle for blood purification and skin disorders',
    whatsappPrefill: PRODUCTS_CATALOG.capsule.whatsappMessage,
    targetProduct: 'capsule',
  },
  {
    id: 'banner-dual-therapy',
    tag: {
      en: 'Complete Inside + Outside Skin Recovery Course',
      ur: 'اندرونی اور بیرونی مکمل جلدی علاج کا کورس',
    },
    title: {
      en: 'Ointment + Dorma-PF® Dual Therapy',
      ur: 'آئنٹمنٹ + ڈورما پی ایف® مکمل علاج',
    },
    subtitle: {
      en: 'Recommended by Dr. Mohammad Ajmal Khan for chronic Psoriasis, recurring Eczema, Vitiligo & allergic flare-ups. Inside blood detox paired with external soothing ointment.',
      ur: 'پرانے چنبل، ایگزیما، برص اور شدید خارش کے مکمل خاتمے کے لیے بیرونی آئنٹمنٹ اور اندرونی کپسول کا بہترین مشترکہ کورس۔',
    },
    priceHighlight: {
      en: 'Ointment Rs. 2,000/- + Capsules Rs. 2,500/- = Rs. 4,500/- COD',
      ur: 'آئنٹمنٹ 2,000 + کپسول 2,500 = کل 4,500/- روپے کیش آن ڈیلیوری',
    },
    imagePath: IMG_CLINIC_LAB,
    imageAlt: 'Herbal dermatology consultation formulation setup with neem leaves and jars',
    whatsappPrefill:
      'Assalam-o-Alaikum Dr. Mohammad Ajmal Khan, I want to order the Dual Skin Course (Eczedermate Ointment Rs. 2,000/- + Dorma-PF Capsules Rs. 2,500/- = Rs. 4,500/-).',
    targetProduct: 'capsule',
  },
  {
    id: 'banner-recovery',
    tag: {
      en: '100% Chemical-Free · Safe for Men, Women & Children',
      ur: '100% کیمیکل سے پاک · مرد، خواتین اور بچوں کے لیے محفوظ',
    },
    title: {
      en: 'Healthy Skin Without Steroids',
      ur: 'سٹیرائڈز کے بغیر صحت مند اور صاف جلد',
    },
    subtitle: {
      en: 'Clinical dermatology guidance and pure herbal skin care delivered across Pakistan on Cash on Delivery from Bahawalnagar.',
      ur: 'بہاولنگر کلینک سے پاکستان بھر میں کیش آن ڈیلیوری کے ذریعے خالص اور بے ضرر جلدی ادویات کی فوری ترسیل۔',
    },
    priceHighlight: {
      en: 'Fast Nationwide COD · Direct Doctor Guidance on WhatsApp',
      ur: 'پاکستان بھر میں کیش آن ڈیلیوری · ڈاکٹر سے براہ راست مشورہ',
    },
    imagePath: IMG_SKIN_HEALED,
    imageAlt: 'Healthy hydrated forearm skin treated with soothing herbal botanical ointment',
    whatsappPrefill: PRODUCTS_CATALOG.ointment.whatsappMessage,
    targetProduct: 'ointment',
  },
];

export const UI_COPY = {
  nav: {
    products: { en: 'Medicines', ur: 'ادویات' },
    videos: { en: 'Videos', ur: 'ویڈیوز' },
    conditions: { en: 'Skin Diseases', ur: 'جلدی امراض' },
    testimonials: { en: 'Reviews', ur: 'تاثرات' },
    order: { en: 'Order COD', ur: 'آرڈر کریں' },
    cta: { en: 'WhatsApp', ur: 'واٹس ایپ' },
  },
  hero: {
    kicker: {
      en: 'Eczedermate® Skin Care Store · Dr. Mohammad Ajmal Khan · Bahawalnagar',
      ur: 'ایگزیڈرمیٹ® سکن کیئر اسٹور · ڈاکٹر محمد اجمل خان · بہاولنگر',
    },
    primaryCta: {
      en: 'Order on WhatsApp',
      ur: 'واٹس ایپ پر آرڈر کریں',
    },
    secondaryPage: {
      en: 'Open Medicine Page',
      ur: 'دوا کا پیج دیکھیں',
    },
    secondaryCall: {
      en: 'Call 0312-6433515',
      ur: 'کال 0312-6433515',
    },
    metrics: [
      {
        label: { en: 'Eczedermate® Ointment', ur: 'ایگزیڈرمیٹ® آئنٹمنٹ' },
        value: { en: 'Rs. 2,000/- (50g)', ur: '2,000/- روپے (50 گرام)' },
      },
      {
        label: { en: 'Dorma-PF® Capsules', ur: 'ڈورما پی ایف® کپسول' },
        value: { en: 'Rs. 2,500/- (Course)', ur: '2,500/- روپے (کورس)' },
      },
      {
        label: { en: 'Complete Dual Pack', ur: 'مکمل ڈوئل کورس' },
        value: { en: 'Rs. 4,500/- Total', ur: '4,500/- روپے کل' },
      },
      {
        label: { en: 'Formula & Delivery', ur: 'معیار اور ترسیل' },
        value: { en: '100% Herbal · COD', ur: '100% ہربل · COD' },
      },
    ],
  },
  products: {
    sectionTitle: {
      en: 'Herbal Skin Care Medicines',
      ur: 'ہربل جلدی امراض کی ادویات',
    },
    sectionSubtitle: {
      en: 'Two dedicated herbal dermatology medicines — open any medicine page for full clinical galleries, skin condition visuals, and dosage protocols.',
      ur: 'جلدی امراض کے لیے دو مخصوص ہربل ادویات — مکمل تصاویر، بیماریوں کی علامات اور طریقہ استعمال کے لیے متعلقہ پیج کھولیں۔',
    },
    tabs: {
      all: { en: 'Both Medicines', ur: 'دونوں ادویات' },
      ointment: { en: 'Skin Ointment (Rs. 2,000)', ur: 'آئنٹمنٹ (2,000 روپے)' },
      capsule: { en: 'Dorma-PF® (Rs. 2,500)', ur: 'کپسول (2,500 روپے)' },
    },
    whatsappInquiry: {
      en: 'WhatsApp',
      ur: 'واٹس ایپ',
    },
  },
  videos: {
    sectionTitle: {
      en: 'Medicine & Clinic Videos',
      ur: 'ادویات اور کلینک ویڈیوز',
    },
    sectionSubtitle: {
      en: 'Select any thumbnail below to play our medicine presentations and skin recovery overview.',
      ur: 'نیچے موجود کسی بھی تھمب نیل پر کلک کر کے ادویات کی اصل ویڈیوز دیکھیں۔',
    },
  },
  conditions: {
    title: {
      en: 'Skin Diseases & Clinical Visual Guide',
      ur: 'جلدی امراض اور ان کا ہربل علاج',
    },
    subtitle: {
      en: 'Explore symptoms and visual references for Eczema, Psoriasis, Fungal Tinea, Scabies, Vitiligo, and Urticaria.',
      ur: 'ایگزیما، چنبل (سورائسس)، داد، فنگل انفیکشن، خارش (سکیبیز) اور برص کی علامات اور علاج دیکھیں۔',
    },
    filters: {
      all: { en: 'All Skin Diseases', ur: 'تمام جلدی امراض' },
      chronic: { en: 'Psoriasis & Eczema', ur: 'چنبل و ایگزیما' },
      infectious: { en: 'Fungal & Scabies', ur: 'فنگل و خارش' },
      allergic: { en: 'Allergy & Hives', ur: 'الرجی و چھپاکی' },
    },
  },
  testimonials: {
    title: {
      en: 'Verified Patient Recovery Reviews',
      ur: 'مریضوں کے مستند تاثرات',
    },
    subtitle: {
      en: 'Real feedback from patients across Pakistan treated with Eczedermate® Ointment and Dorma-PF® Capsules.',
      ur: 'پاکستان بھر سے ان مریضوں کے تجربات جنہوں نے ایگزیڈرمیٹ آئنٹمنٹ اور ڈورما پی ایف کپسول استعمال کیے۔',
    },
  },
  regimen: {
    title: {
      en: 'Daily Herbal Dermatology Protocol',
      ur: 'روزانہ علاج کا مکمل طریقہ',
    },
    subtitle: {
      en: 'Follow this 4-step daily care schedule with morning/night ointment and post-meal capsules.',
      ur: 'صبح و شام آئنٹمنٹ اور کھانے کے بعد دودھ سے کپسول کے استعمال کا 4 مراحل پر مشتمل شیڈول۔',
    },
  },
  order: {
    title: {
      en: 'Order Skin Medicines (Cash on Delivery)',
      ur: 'ادویات کا آن لائن آرڈر (کیش آن ڈیلیوری)',
    },
    subtitle: {
      en: 'Order Eczedermate® Ointment (Rs. 2,000/-), Dorma-PF® Capsules (Rs. 2,500/-), or Both directly via WhatsApp or Email.',
      ur: 'ایگزیڈرمیٹ آئنٹمنٹ (2,000/- روپے)، ڈورما پی ایف کپسول (2,500/- روپے) یا مکمل کورس واٹس ایپ پر آرڈر کریں۔',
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
      en: 'Using Eczedermate Ointment twice daily with Dorma-PF Capsules calmed severe itching in the first week and healed dry skin cracks smoothly.',
      ur: 'ایگزیڈرمیٹ آئنٹمنٹ اور ڈورما پی ایف کپسول کے استعمال سے پہلے ہی ہفتے میں خارش کم ہوئی اور جلد کی دراڑیں ٹھیک ہو گئیں۔',
    },
    productUsed: {
      en: 'Ointment + Dorma-PF®',
      ur: 'آئنٹمنٹ + ڈورما پی ایف',
    },
  },
  {
    id: 'rev-2',
    name: { en: 'Sadia Noreen', ur: 'سعدیہ نورین' },
    city: { en: 'Multan', ur: 'ملتان' },
    condition: { en: 'Pediatric Skin Allergy', ur: 'بچوں کی جلد کی الرجی' },
    duration: { en: '3 Weeks', ur: '3 ہفتے' },
    quote: {
      en: 'Gentle and 100% steroid-free for my 7-year-old son. Zero stinging and all red itchy rash patches cleared within three weeks.',
      ur: 'میرے بیٹے کی نازک جلد کے لیے بالکل محفوظ؛ کوئی جلن نہیں ہوئی اور تین ہفتوں میں سرخی اور خارش ختم ہو گئی۔',
    },
    productUsed: {
      en: 'Eczedermate® Ointment (Rs. 2,000)',
      ur: 'ایگزیڈرمیٹ آئنٹمنٹ',
    },
  },
  {
    id: 'rev-3',
    name: { en: 'Kamran Siddiqui', ur: 'کامران صدیقی' },
    city: { en: 'Karachi', ur: 'کراچی' },
    condition: { en: 'Fungal Ringworm & Scabies', ur: 'داد اور شدید خارش' },
    duration: { en: '3 Weeks', ur: '3 ہفتے' },
    quote: {
      en: 'After trying multiple creams without relief, Eczedermate Ointment dried out stubborn fungal rings cleanly with no recurrence.',
      ur: 'کئی کریموں کے بعد ایگزیڈرمیٹ آئنٹمنٹ کے روزانہ دو بار لگانے سے داد اور رات کی شدید خارش مکمل ختم ہو گئی۔',
    },
    productUsed: {
      en: 'Eczedermate® Ointment (Rs. 2,000)',
      ur: 'ایگزیڈرمیٹ آئنٹمنٹ',
    },
  },
  {
    id: 'rev-4',
    name: { en: 'Imran Qureshi', ur: 'عمران قریشی' },
    city: { en: 'Lahore', ur: 'لاہور' },
    condition: { en: 'Plaque Psoriasis (Chambal)', ur: 'چنبل / سورائسس' },
    duration: { en: '6 Weeks', ur: '6 ہفتے' },
    quote: {
      en: 'Dorma-PF Capsules after meals with milk plus Eczedermate Ointment reduced thick silvery scaling noticeably inside one month.',
      ur: 'کھانے کے بعد دودھ سے ڈورما پی ایف اور آئنٹمنٹ کے باقاعدہ استعمال سے ایک ماہ میں چنبل کی موٹی پرتیں نمایاں کم ہو گئیں۔',
    },
    productUsed: {
      en: 'Dorma-PF® (Rs. 2,500) + Ointment',
      ur: 'ڈورما پی ایف + آئنٹمنٹ',
    },
  },
];

export const SKIN_CONDITIONS: SkinConditionItem[] = [
  {
    id: 'psoriasis',
    nameEn: 'Psoriasis (5 Types)',
    nameUr: 'سورائسس / چنبل (5 اقسام)',
    category: 'chronic',
    imagePath: IMG_SKIN_PSORIASIS,
    summaryEn: 'Raised silvery-scaly Plaque, Guttate, Inverse & Pustular skin patches — autoimmune, non-contagious, and treatable.',
    summaryUr: 'پلکوں والی، قطری، الٹھی جگہوں اور پستولر سورائسس — جلد پر موٹی پرتیں جو متعدی نہیں اور قابل علاج ہیں۔',
    protocolEn: 'Take Dorma-PF® (1 capsule 30 min after meal with milk) + apply Eczedermate® Ointment 2x daily.',
    protocolUr: 'کھانے کے آدھا گھنٹہ بعد 1 کیپسول دودھ سے لیں اور دن میں 2 بار ایگزیڈرمیٹ آئنٹمنٹ لگائیں۔',
    recommendedBoth: true,
  },
  {
    id: 'eczema',
    nameEn: 'Eczema & Dermatitis',
    nameUr: 'ایگزیما اور ڈرماٹائٹس',
    category: 'chronic',
    imagePath: IMG_SKIN_ECZEMA,
    summaryEn: 'Red, intensely itchy, dry, cracked, and weeping skin rash patches across hands, elbows, or legs.',
    summaryUr: 'شدید خارش، سرخی، خشکی اور ہاتھوں یا جسم کی جلد کا پھٹنا۔',
    protocolEn: 'Apply Eczedermate® Ointment 2x daily; combine with Dorma-PF® Capsules for recurring chronic eczema.',
    protocolUr: 'دن میں 2 بار آئنٹمنٹ لگائیں اور پرانے ایگزیما میں ڈورما پی ایف کپسول ساتھ لیں۔',
    recommendedBoth: true,
  },
  {
    id: 'fungal-tinea',
    nameEn: 'Tinea, Ringworm & Fungal',
    nameUr: 'داد، دھدر اور فنگل انفیکشن',
    category: 'infectious',
    imagePath: IMG_SKIN_FUNGAL,
    summaryEn: 'Distinct circular fungal ringworm borders, tinea patches, pityriasis, and moist skin-fold infections.',
    summaryUr: 'گول کناروں والے دھبے، داد، دھدر اور نمی والی جگہوں کا فنگس انفیکشن۔',
    protocolEn: 'Keep skin dry and clean, then apply Eczedermate® Ointment twice daily until clear.',
    protocolUr: 'متاثرہ جگہ کو صاف اور خشک رکھیں اور دن میں 2 بار ایگزیڈرمیٹ آئنٹمنٹ لگائیں۔',
    recommendedBoth: false,
  },
  {
    id: 'scabies-pruritus',
    nameEn: 'Pruritus Scabies',
    nameUr: 'شدید خارش (سکیبیز)',
    category: 'infectious',
    imagePath: IMG_SKIN_SCABIES,
    summaryEn: 'Intense nighttime itching, tiny pink bumps, and skin irritation tracks on wrists, fingers, and body.',
    summaryUr: 'رات کو بڑھنے والی شدید خارش، کلائی اور انگلیوں پر باریک دانے۔',
    protocolEn: 'Apply Eczedermate® Ointment 2x daily after bathing; safe for both children and adults.',
    protocolUr: 'نہانے کے بعد دن میں 2 بار لگائیں؛ بچوں اور بڑوں سب کے لیے محفوظ ہے۔',
    recommendedBoth: false,
  },
  {
    id: 'vitiligo-pemphigus',
    nameEn: 'Vitiligo & Pemphigus',
    nameUr: 'برص (پھلبہری) اور پیمفیگس',
    category: 'chronic',
    imagePath: IMG_DORMA_BOTANICALS,
    summaryEn: 'Pigment-loss patches and autoimmune skin blistering linked to blood heat and immune imbalance.',
    summaryUr: 'جلد کے رنگ کی تبدیلی اور مدافعتی نظام کی کمزوری سے جڑے چھالے۔',
    protocolEn: 'Dorma-PF® Capsules purify internal blood toxins and rebalance immune cells (1 cap after meal with milk).',
    protocolUr: 'خون کی صفائی اور مدافعتی مضبوطی کے لیے ڈورما پی ایف کپسول کھانے کے بعد دودھ سے لیں۔',
    recommendedBoth: true,
  },
  {
    id: 'urticaria',
    nameEn: 'Urticaria (Hives) & Allergy',
    nameUr: 'چھپاکی (ارٹیکیریا) اور الرجی',
    category: 'allergic',
    imagePath: IMG_SKIN_SCABIES,
    summaryEn: 'Sudden raised itchy welts, allergic hives, and recurring seasonal or dietary skin flare-ups.',
    summaryUr: 'اچانک ابھرنے والے دھپڑ، شدید خارش اور موسمی یا غذائی الرجی۔',
    protocolEn: 'Combine Dorma-PF® Capsules internally with Eczedermate® Ointment externally for fast calming.',
    protocolUr: 'اندرونی خون کی صفائی کے لیے ڈورما پی ایف اور فوری آرام کے لیے آئنٹمنٹ استعمال کریں۔',
    recommendedBoth: true,
  },
  {
    id: 'acne-rosacea',
    nameEn: 'Acne, Dandruff & Rosacea',
    nameUr: 'مہاسے، خشکی اور روزیسیا',
    category: 'allergic',
    imagePath: IMG_OINTMENT_TEXTURE,
    summaryEn: 'Bacterial pimples, facial flushing redness, scalp dandruff scaling, and impetigo spots.',
    summaryUr: 'چہرے کے دانے مہاسے، سرخی، سر کی خشکی اور بیکٹیریل انفیکشن۔',
    protocolEn: 'Apply Eczedermate® Ointment thinly twice daily to clear surface microbes and redness.',
    protocolUr: 'دن میں 2 بار متاثرہ حصوں پر ہلکی تہہ لگائیں۔',
    recommendedBoth: false,
  },
  {
    id: 'dryness-erythema',
    nameEn: 'Dryness, Scaling & Erythema',
    nameUr: 'خشکی، لالی اور جلد کی سوزش',
    category: 'allergic',
    imagePath: IMG_SKIN_HEALED,
    summaryEn: 'Rough, flaky, inflamed skin barrier triggered by cold weather, stress, or harsh soaps.',
    summaryUr: 'سردی، ذہنی دباؤ یا کیمیکل صابن سے جلد کا سرخ، خشک اور کھردرا ہونا۔',
    protocolEn: 'Apply Eczedermate® Ointment daily to restore soft natural hydration and calm redness.',
    protocolUr: 'روزانہ استعمال سے جلد کی قدرتی نمی اور نرمی بحال ہوتی ہے۔',
    recommendedBoth: false,
  },
];

export const REGIMEN_STEPS: RegimenStep[] = [
  {
    number: '01',
    imagePath: IMG_CLINIC_LAB,
    title: { en: 'Cleanse & Dry', ur: 'صفائی اور خشکی' },
    description: {
      en: 'Wash gently with lukewarm water and pat dry softly without harsh rubbing.',
      ur: 'نیم گرم پانی سے دھو کر نرمی سے خشک کریں۔',
    },
    timing: { en: 'Morning & Night', ur: 'صبح و شام' },
  },
  {
    number: '02',
    imagePath: IMG_OINTMENT_TEXTURE,
    title: { en: 'Apply Eczedermate®', ur: 'ایگزیڈرمیٹ آئنٹمنٹ' },
    description: {
      en: 'Apply a thin layer of Eczedermate® Ointment (Rs. 2,000/-) twice daily.',
      ur: 'دن میں 2 بار متاثرہ جلد پر آئنٹمنٹ کی ہلکی تہہ لگائیں۔',
    },
    timing: { en: '2x Daily · Rs. 2,000', ur: 'دن میں 2 بار' },
  },
  {
    number: '03',
    imagePath: IMG_DORMA_BOTANICALS,
    title: { en: 'Dorma-PF® With Milk', ur: 'ڈورما پی ایف دودھ سے' },
    description: {
      en: 'Take 1 capsule (Rs. 2,500/-) 30 min after meal with milk to purify blood.',
      ur: '1 کیپسول کھانے کے آدھا گھنٹہ بعد دودھ کے ساتھ لیں۔',
    },
    timing: { en: 'After Meal · Rs. 2,500', ur: 'کھانے کے بعد' },
  },
  {
    number: '04',
    imagePath: IMG_SKIN_HEALED,
    title: { en: 'Complete 30-Day Healing', ur: 'مکمل صحت یابی' },
    description: {
      en: 'Avoid chemical soaps, stress, and irritants to let skin heal smoothly.',
      ur: 'ذہنی دباؤ اور کیمیکل صابن سے بچیں اور کورس مکمل کریں۔',
    },
    timing: { en: '1 Month Course', ur: '1 ماہ کا کورس' },
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'prices-cod',
    question: {
      en: 'What are the exact prices and Cash on Delivery details?',
      ur: 'دونوں ادویات کی قیمت اور کیش آن ڈیلیوری کی تفصیل کیا ہے؟',
    },
    answer: {
      en: 'Eczedermate® Advanced Skin Ointment (50g) is Rs. 2,000/- and Dorma-PF® Herbal Capsules are Rs. 2,500/- (Combined Dual Course: Rs. 4,500/-). Both ship across Pakistan with Cash on Delivery.',
      ur: 'ایگزیڈرمیٹ® سکن آئنٹمنٹ (50 گرام) 2,000/- روپے اور ڈورما پی ایف® کپسول 2,500/- روپے کے ہیں (مکمل کورس 4,500/- روپے)۔ پاکستان بھر میں کیش آن ڈیلیوری دستیاب ہے۔',
    },
  },
  {
    id: 'safe-children',
    question: {
      en: 'Is Eczedermate® Ointment steroid-free and safe for children?',
      ur: 'کیا ایگزیڈرمیٹ آئنٹمنٹ سٹیرائڈ سے پاک اور بچوں کے لیے محفوظ ہے؟',
    },
    answer: {
      en: 'Yes. It is 100% herbal, chemical-free, and steroid-free for men, women, and children. Apply 2 times daily.',
      ur: 'جی ہاں۔ یہ 100% قدرتی اور سٹیرائڈ سے پاک ہے، مرد، خواتین اور بچوں سب کے لیے محفوظ ہے۔ دن میں 2 بار لگائیں۔',
    },
  },
  {
    id: 'dorma-dosage',
    question: {
      en: 'How should Dorma-PF® Capsules be taken?',
      ur: 'ڈورما پی ایف کپسول استعمال کرنے کا صحیح طریقہ کیا ہے؟',
    },
    answer: {
      en: 'Take 1 capsule half an hour after your meal with milk, or consult Dr. Mohammad Ajmal Khan directly on WhatsApp 0334-7113589.',
      ur: '1 کیپسول کھانے کے آدھا گھنٹہ بعد دودھ کے ساتھ لیں، یا 0334-7113589 پر ڈاکٹر اجمل خان سے مشورہ کریں۔',
    },
  },
  {
    id: 'contact-channels',
    question: {
      en: 'How can I contact the clinic for skin consultation or COD order?',
      ur: 'ڈاکٹر سے مشورے یا آرڈر کے لیے رابطہ کیسے کریں؟',
    },
    answer: {
      en: 'WhatsApp: 0334-7113589 · Call & WhatsApp: 0312-6433515 · Email: majmalkhan40@gmail.com · Madni Colony, St 14, Bahawalnagar.',
      ur: 'واٹس ایپ: 0334-7113589 · کال و واٹس ایپ: 0312-6433515 · ای میل: majmalkhan40@gmail.com · مدنی کالونی اسٹریٹ 14، بہاولنگر۔',
    },
  },
];

export const CHALLENGE_HEADLINES = {
  introBanner: {
    badge: {
      en: 'Flagship Clinical Challenge Focus',
      ur: 'کلینک کی خصوصی توجہ · پیچیدہ جلدی امراض',
    },
    text: {
      en: 'Common fungal, bacterial, and allergic rashes clear rapidly — the real clinical challenge in dermatology is chronic Psoriasis & Eczema. Both of our medicines are specifically engineered for these two stubborn diseases.',
      ur: 'عام فنگل، خارش اور الرجی کے امراض تو اس دوا کے سامنے جلد ختم ہو جاتے ہیں؛ اصل پیچیدہ اور چیلنجنگ جلدی امراض صرف سورائسس (چنبل) اور ایگزیما ہیں، جن کے مکمل علاج پر ہماری دونوں ادویات کا خاص انحصار ہے۔',
    },
  },
  psoriasis: {
    eyebrow: {
      en: 'Challenge Condition 01 · Psoriasis (5 Clinical Types)',
      ur: 'بڑا چیلنج نمبر 01 · سورائسس / چنبل کی 5 اقسام',
    },
    title: {
      en: 'Psoriasis — Targeted Herbal Treatment for All 5 Types',
      ur: 'سورائسس (چنبل) — پانچوں اقسام کا مکمل ہربل علاج',
    },
    subtitle: {
      en: 'Autoimmune scaly patches are non-contagious yet deeply persistent. Treating all 5 forms requires internal Dorma-PF® Capsules (Rs. 2,500/-) paired with external Eczedermate® Ointment (Rs. 2,000/-).',
      ur: 'سورائسس جلد پر موٹی پرتوں اور سرخی کی شکل میں ظاہر ہوتا ہے مگر متعدی نہیں ہے۔ اس کی تمام 5 اقسام کے جڑ سے خاتمے کے لیے کھانے کی دوا ڈورما پی ایف کپسول (2,500/-) اور بیرونی آئنٹمنٹ (2,000/-) کا مشترکہ استعمال ضروری ہے۔',
    },
  },
  eczema: {
    eyebrow: {
      en: 'Challenge Condition 02 · Eczema (5 Clinical Types)',
      ur: 'بڑا چیلنج نمبر 02 · ایگزیما کی 5 اقسام',
    },
    title: {
      en: 'Eczema & Dermatitis — Targeted Care for All 5 Types',
      ur: 'ایگزیما (چنبلِ تر و خشک) — پانچوں اقسام کا علاج',
    },
    subtitle: {
      en: 'Severe recurrent dryness, water blisters, itching, and skin cracking across all 5 Eczema subtypes are addressed internally with Dorma-PF® Capsules and externally with soothing Eczedermate® Ointment.',
      ur: 'جلد کے پھٹنے، بار بار ہونے والی شدید خارش، سرخی اور پانی والے دانوں سمیت ایگزیما کی تمام 5 اقسام کے لیے بیرونی مرہم اور اندرونی کپسول بہترین نتائج دیتے ہیں۔',
    },
  },
};

export const PSORIASIS_FIVE_TYPES: SkinSubtypeItem[] = [
  {
    id: 'pso-plaque',
    src: IMG_PSO_PLAQUE,
    name: {
      en: '1. Plaque Psoriasis',
      ur: '1. پلکوں والی سورائسس (Plaque)',
    },
    summary: {
      en: 'Thick red raised patches topped with silvery-white dead skin scales, commonly on elbows, knees, lower back, and scalp.',
      ur: 'کہنیوں، گھٹنوں، کمر اور سر پر سرخ ابھرے ہوئے دھبے جن پر چاندی جیسی موٹی پرتیں جمتی ہیں۔',
    },
    medicineNote: {
      en: 'Apply Ointment 2x daily + 1 Dorma-PF® Capsule after meal with milk.',
      ur: 'دن میں 2 بار آئنٹمنٹ + کھانے کے بعد 1 ڈورما پی ایف کپسول دودھ سے لیں۔',
    },
  },
  {
    id: 'pso-guttate',
    src: IMG_PSO_GUTTATE,
    name: {
      en: '2. Guttate Psoriasis',
      ur: '2. قطری سورائسس (Guttate)',
    },
    summary: {
      en: 'Small teardrop-shaped pink scaly spots appearing across the arms, legs, and torso, often following throat infections or stress.',
      ur: 'بازوؤں، ٹانگوں اور جسم پر باریک قطروں کی شکل کے گلابی اور خشکی والے دانے۔',
    },
    medicineNote: {
      en: 'Dorma-PF® calms immune triggers internally while Ointment clears spots.',
      ur: 'ڈورما پی ایف مدافعتی نظام متوازن کرتا ہے اور آئنٹمنٹ داغ صاف کرتی ہے۔',
    },
  },
  {
    id: 'pso-inverse',
    src: IMG_PSO_INVERSE,
    name: {
      en: '3. Inverse (Flexural) Psoriasis',
      ur: '3. الٹھی جگہوں کی سورائسس (Inverse)',
    },
    summary: {
      en: 'Smooth, glossy, dark-red inflamed patches inside sensitive skin folds such as inner elbows, knees, underarms, and groin.',
      ur: 'جوڑوں کے اندرونی موڑ، بغلوں اور جلد کی تہوں میں ہموار مگر سرخ اور جلن والی سوزش۔',
    },
    medicineNote: {
      en: 'Steroid-free Ointment soothes sensitive folds safely without thinning skin.',
      ur: 'سٹیرائڈ سے پاک آئنٹمنٹ نازک تہوں کی جلد کو بغیر نقصان سکون دیتی ہے۔',
    },
  },
  {
    id: 'pso-pustular',
    src: IMG_PSO_PUSTULAR,
    name: {
      en: '4. Pustular Psoriasis',
      ur: '4. پستولر سورائسس (Pustular)',
    },
    summary: {
      en: 'Painful clusters of tiny white non-infectious pus blisters surrounded by tender reddened skin, mostly on palms and soles.',
      ur: 'ہتھیلیوں اور تلووں کی سرخ جلد پر سفید پیپ جیسے باریک دانے (جو متعدی نہیں ہوتے)۔',
    },
    medicineNote: {
      en: 'Combine Dorma-PF® oral detox with gentle twice-daily Ointment layer.',
      ur: 'خون کی صفائی کے لیے ڈورما پی ایف کپسول اور ہلکی آئنٹمنٹ استعمال کریں۔',
    },
  },
  {
    id: 'pso-erythrodermic',
    src: IMG_PSO_ERYTHRO,
    name: {
      en: '5. Erythrodermic / Scalp Psoriasis',
      ur: '5. ایرتھروڈرمک و سر کی سورائسس',
    },
    summary: {
      en: 'Intense widespread redness, burning irritation, and shedding scales affecting broader body skin, scalp margins, and nails.',
      ur: 'جسم کے بڑے حصے یا سر پر شدید سرخی، جلن اور تیزی سے جھڑنے والی خشکی کی پرتیں۔',
    },
    medicineNote: {
      en: 'Consistent Dual Therapy (Ointment + Dorma-PF®) calms severe inflammation.',
      ur: 'مکمل ڈوئل کورس (کپسول + آئنٹمنٹ) شدید سرخی اور پرتوں کو کنٹرول کرتا ہے۔',
    },
  },
];

export const ECZEMA_FIVE_TYPES: SkinSubtypeItem[] = [
  {
    id: 'ecz-atopic',
    src: IMG_ECZ_ATOPIC,
    name: {
      en: '1. Atopic Eczema (Dermatitis)',
      ur: '1. اٹوپک ایگزیما (Atopic)',
    },
    summary: {
      en: 'Chronic dry, red, cracked, intensely itchy skin lesions appearing repeatedly on arms, elbows, neck, and behind knees.',
      ur: 'بار بار ہونے والی شدید خارش، سرخی، خشکی اور ہاتھوں، کہنیوں یا گردن کی جلد کا پھٹنا۔',
    },
    medicineNote: {
      en: 'Restore moisture with Ointment 2x daily + Dorma-PF® Capsules internally.',
      ur: 'آئنٹمنٹ سے جلد کی نمی بحال کریں اور اندرونی علاج کے لیے ڈورما پی ایف لیں۔',
    },
  },
  {
    id: 'ecz-contact',
    src: IMG_ECZ_CONTACT,
    name: {
      en: '2. Allergic Contact Dermatitis',
      ur: '2. کانٹیکٹ ڈرماٹائٹس (الرجک ایگزیما)',
    },
    summary: {
      en: 'Sharp localized red rash, itching, and tiny vesicles triggered after contact with soaps, detergents, metals, or chemicals.',
      ur: 'صابن، سرف، دھات یا کیمیکل لگنے والی جگہ پر اچانک سرخی، جلن اور خارش والے دانے۔',
    },
    medicineNote: {
      en: 'Avoid chemical contact and soothe rapidly with Eczedermate® Ointment.',
      ur: 'کیمیکل سے بچیں اور دن میں 2 بار ایگزیڈرمیٹ آئنٹمنٹ لگائیں۔',
    },
  },
  {
    id: 'ecz-dyshidrotic',
    src: IMG_ECZ_DYSHIDROTIC,
    name: {
      en: '3. Dyshidrotic (Blister) Eczema',
      ur: '3. ڈش ہائیڈروٹک ایگزیما (پانی والے دانے)',
    },
    summary: {
      en: 'Deep, intensely itchy translucent fluid blisters concentrated along the sides of fingers, palms of hands, and soles.',
      ur: 'انگلیاں، ہتھیلیوں اور پاؤں کے تلووں میں گہرے، شدید خارش والے باریک پانی کے چھالے۔',
    },
    medicineNote: {
      en: 'Pair Dorma-PF® Capsules after meals with soothing twice-daily Ointment.',
      ur: 'ڈورما پی ایف کپسول اور آئنٹمنٹ کا باقاعدہ استعمال چھالوں کو خشک کرتا ہے۔',
    },
  },
  {
    id: 'ecz-nummular',
    src: IMG_ECZ_NUMMULAR,
    name: {
      en: '4. Nummular (Coin-Shaped) Eczema',
      ur: '4. نمولر / سکے نما ایگزیما (Nummular)',
    },
    summary: {
      en: 'Distinct round coin-like scaly, crusted, itchy reddish patches mostly along lower legs, forearms, and back of hands.',
      ur: 'ٹانگوں اور بازوؤں پر سکے کی شکل کے گول، کھردرے اور خارش زدہ سرخ دھبے۔',
    },
    medicineNote: {
      en: 'Dual oral Capsule + topical Ointment heals coin plaques & stops itching.',
      ur: 'اندرونی کپسول اور بیرونی مرہم گول دھبوں اور خارش کو جڑ سے ختم کرتے ہیں۔',
    },
  },
  {
    id: 'ecz-seborrheic',
    src: IMG_ECZ_SEBORRHEIC,
    name: {
      en: '5. Seborrheic & Chronic Scaly Eczema',
      ur: '5. سیبورک ایگزیما (خشکی و پپڑی)',
    },
    summary: {
      en: 'Stubborn redness accompanied by flaky yellowish or white scales around scalp hairlines, behind ears, eyebrows, and creases.',
      ur: 'سر کی جڑوں، کانوں کے پیچھے اور جلد کے حصوں پر سرخی کے ساتھ زرد یا سفید پپڑی جمنے کا مرض۔',
    },
    medicineNote: {
      en: 'Apply thin Ointment coat 2x daily; add Dorma-PF® for persistent cases.',
      ur: 'دن میں 2 بار ہلکی آئنٹمنٹ لگائیں اور پرانے مرض میں ڈورما پی ایف ساتھ لیں۔',
    },
  },
];

export const DORMA_ORAL_PROTOCOL = {
  eyebrow: {
    en: 'Oral Medicine Guide · Internal Herbal Therapy',
    ur: 'کھانے کی دوا کی تفصیل · اندرونی ہربل علاج',
  },
  title: {
    en: 'Why Dorma-PF® Oral Capsules Are Essential in Psoriasis & Eczema',
    ur: 'سورائسس اور ایگزیما میں ڈورما پی ایف® کھانے کے کپسول کی مکمل تفصیل',
  },
  intro: {
    en: 'Unlike topical creams alone, Dorma-PF® (Rs. 2,500/-) is an oral internal medicine swallowed after meals with milk. Because Psoriasis and chronic Eczema originate from internal blood toxins and immune dysregulation, healing them completely requires treating the root inside the body.',
    ur: 'بیرونی مرہم کے برعکس ڈورما پی ایف® (2,500/- روپے) ایک کھانے کی دوا (کپسول) ہے جو کھانے کے بعد دودھ کے ساتھ لی جاتی ہے۔ چونکہ سورائسس (چنبل) اور پرانے ایگزیما کی اصل جڑ خون کے اندر زہریلے مادے اور مدافعتی نظام کی خرابی ہوتی ہے، اس لیے ان پیچیدہ امراض کا مستقل علاج اندرونی دوا سے ہی ممکن ہے۔',
  },
  points: [
    {
      title: {
        en: '1. Deep Blood Detoxification',
        ur: '1. خون کے زہریلے مادوں کی مکمل صفائی',
      },
      detail: {
        en: 'Cleanses inflammatory impurities circulating in the bloodstream that continuously trigger new Psoriasis plaques and weeping Eczema flare-ups.',
        ur: 'خون میں گردش کرنے والے فاسد اور زہریلے اثرات کو صاف کرتا ہے جو بار بار نئے چنبل اور ایگزیما کے دانے پیدا کرتے ہیں۔',
      },
    },
    {
      title: {
        en: '2. Calms Immune Attack (T-Helper / T-Regular)',
        ur: '2. امیونو سسٹم اور خلیات کا توازن',
      },
      detail: {
        en: 'Modulates overactive T-Helper and T-Regular immune signals responsible for rapid skin cell buildup in all 5 Psoriasis & 5 Eczema forms.',
        ur: 'جسم کے مدافعتی نظام (T-Helper / T-Regular) کو مضبوط اور متوازن بناتا ہے تاکہ جلد پر غیر ضروری پرتیں بننا بند ہوں۔',
      },
    },
    {
      title: {
        en: '3. Exact Oral Dosage Protocol',
        ur: '3. کھانے کا صحیح طریقہ و خوراک',
      },
      detail: {
        en: 'Swallow 1 Dorma-PF® capsule 30 minutes after your meal with a glass of warm milk. Pair daily with Eczedermate® Ointment externally for permanent relief.',
        ur: 'روزانہ 1 کپسول کھانے کے آدھا گھنٹہ بعد نیم گرم دودھ کے ساتھ نگل لیں اور بیرونی طور پر ایگزیڈرمیٹ آئنٹمنٹ لگائیں۔',
      },
    },
  ],
};
