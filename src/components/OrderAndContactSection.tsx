import { FormEvent, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  PhoneCall,
  Plus,
  Truck,
} from 'lucide-react';
import logoImg from '../assets/user_uploads/logo.jpg';
import {
  buildWhatsAppLink,
  CLINIC_INFO,
  Language,
  ProductKey,
  PRODUCTS_CATALOG,
  SKIN_CONDITIONS,
  UI_COPY,
} from '../data/content';
import { ResilientImage } from './ResilientImage';

interface OrderAndContactSectionProps {
  lang: Language;
  selectedProduct: ProductKey;
  selectedConditionId: string;
  includeCapsules: boolean;
  ointmentQuantity: number;
  onChangeProduct: (product: ProductKey) => void;
  onChangeConditionId: (id: string) => void;
  onToggleCapsules: (include: boolean) => void;
  onChangeQuantity: (qty: number) => void;
}

export function OrderAndContactSection({
  lang,
  selectedProduct,
  selectedConditionId,
  includeCapsules,
  ointmentQuantity,
  onChangeProduct,
  onChangeConditionId,
  onToggleCapsules,
  onChangeQuantity,
}: OrderAndContactSectionProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [saltItem, setSaltItem] = useState('Salt Lamps & Home Décor');
  const [pineNutVariety, setPineNutVariety] = useState('Fresh Peeled Pine Nuts');
  const [tradeScale, setTradeScale] = useState('Retail / Personal');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [orderSubmitted, setOrderSubmitted] = useState<{
    refCode: string;
    whatsappUrl: string;
    mailtoUrl: string;
    summaryText: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const isUrdu = lang === 'ur';
  const subtotal = ointmentQuantity * CLINIC_INFO.ointmentPricePkr;

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2500);
      return () => clearTimeout(timer);
    }
  }, [copied]);

  const selectedCondition =
    SKIN_CONDITIONS.find((c) => c.id === selectedConditionId) ?? SKIN_CONDITIONS[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = customerName.trim();
    const trimmedPhone = phone.trim();
    const trimmedCity = city.trim();
    const trimmedAddress = address.trim();

    if (trimmedName.length < 2) {
      setErrorMsg(
        lang === 'en'
          ? 'Please enter your full name.'
          : 'براہ کرم اپنا مکمل نام درج کریں۔'
      );
      return;
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setErrorMsg(
        lang === 'en'
          ? 'Please enter a valid mobile / WhatsApp number.'
          : 'براہ کرم درست موبائل / واٹس ایپ نمبر درج کریں۔'
      );
      return;
    }

    if (trimmedCity.length < 2 || trimmedAddress.length < 5) {
      setErrorMsg(
        lang === 'en'
          ? 'Please enter your city/country and delivery address.'
          : 'براہ کرم اپنا شہر اور مکمل پتہ درج کریں۔'
      );
      return;
    }

    const refCode = `AJM-${Date.now().toString().slice(-5)}`;
    const productDetailsLines: string[] = [];

    if (selectedProduct === 'ointment' || selectedProduct === 'capsule') {
      productDetailsLines.push(
        `Product: Eczedermate® Skin Ointment (50g) x ${ointmentQuantity} = Rs. ${subtotal.toLocaleString()}/-`,
        `Dorma-PF® Capsule (H.M. Eczedermate): ${
          includeCapsules || selectedProduct === 'capsule'
            ? 'Yes, Include / Consult'
            : 'Ointment Only'
        }`,
        `Skin Condition: ${selectedCondition.nameEn} (${selectedCondition.nameUr})`,
        `Payment: Cash on Delivery (Pakistan)`
      );
    } else if (selectedProduct === 'salt') {
      productDetailsLines.push(
        `Product Division: Himalayan Pink Salt Exporter`,
        `Requested Items: ${saltItem}`,
        `Order Scale: ${tradeScale}`
      );
    } else {
      productDetailsLines.push(
        `Product Division: Ajmal Pine-Nut Dealer (Dry Fruits)`,
        `Variety: ${pineNutVariety}`,
        `Order Scale: ${tradeScale}`
      );
    }

    const lines = [
      `Assalam-o-Alaikum ${CLINIC_INFO.practitioner.en},`,
      `New Order / Inquiry (${refCode})`,
      `--------------------------------`,
      ...productDetailsLines,
      `--------------------------------`,
      `Name: ${trimmedName}`,
      `Phone: ${trimmedPhone}`,
      `City / Country: ${trimmedCity}`,
      `Address: ${trimmedAddress}`,
      ...(notes.trim() ? [`Notes: ${notes.trim()}`] : []),
    ];

    const summaryText = lines.join('\n');
    const whatsappUrl = buildWhatsAppLink(summaryText);
    const mailtoUrl = `mailto:${CLINIC_INFO.email}?subject=${encodeURIComponent(
      `Order / Inquiry ${refCode} — ${trimmedName}`
    )}&body=${encodeURIComponent(summaryText)}`;

    setOrderSubmitted({ refCode, whatsappUrl, mailtoUrl, summaryText });

    const anchor = document.createElement('a');
    anchor.href = whatsappUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleCopySummary = async () => {
    if (!orderSubmitted) return;
    try {
      await navigator.clipboard.writeText(orderSubmitted.summaryText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="order"
      className="border-b border-[#DCE7F3] bg-gradient-to-br from-white via-[#F1FAF4] to-[#ECF4FD] py-14 lg:py-20"
      dir={isUrdu ? 'rtl' : 'ltr'}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#2F6F1A]">
            {lang === 'en' ? '06. Clinic, Export & Direct Ordering' : '06. کلینک، ایکسپورٹ اور آن لائن آرڈر'}
          </p>
          <h2
            className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0A2540] sm:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            {UI_COPY.order.title[lang]}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#425466] sm:text-base">
            {UI_COPY.order.subtitle[lang]}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Dr. Mohammad Ajmal Khan Clinic & Export Hub */}
          <motion.div
            id="clinic"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5 rounded-2xl border border-[#CFE0F2] bg-white p-6 shadow-xs sm:p-8 lg:col-span-5"
          >
            <div className="flex items-center gap-4 border-b border-[#E3EBE6] pb-5">
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#E3EBE6] bg-white p-1">
                <ResilientImage
                  src={logoImg}
                  alt="Eczedermate Official Seal"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-[#0B2C52]">
                  {CLINIC_INFO.practitioner[lang]}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#2F6F1A]">
                  {CLINIC_INFO.tagline[lang]}
                </p>
              </div>
            </div>

            {/* Clinic Address */}
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#2F6F1A]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-[#4A5D70]">
                  {lang === 'en' ? 'Clinic & Office Address' : 'کلینک اور دفتر کا پتہ'}
                </p>
                <p className="mt-1 text-sm font-medium text-[#0A2540]">
                  {CLINIC_INFO.address[lang]}
                </p>
              </div>
            </div>

            {/* Official Email Address */}
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#2F6F1A]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-[#4A5D70]">
                  {lang === 'en' ? 'Official Email (Orders & Export)' : 'آفیشل ای میل (آرڈرز اور ایکسپورٹ)'}
                </p>
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  dir="ltr"
                  className="mt-1 inline-block text-sm font-semibold text-[#0B2C52] hover:text-[#2F6F1A] hover:underline"
                >
                  {CLINIC_INFO.email}
                </a>
              </div>
            </div>

            {/* Nationwide & Global Shipping */}
            <div className="flex items-start gap-3">
              <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#2F6F1A]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-[#4A5D70]">
                  {lang === 'en' ? 'Pakistan COD & Worldwide Export' : 'پاکستان کیش آن ڈیلیوری اور عالمی شپنگ'}
                </p>
                <p className="mt-1 text-sm font-medium text-[#0A2540]">
                  {lang === 'en'
                    ? 'COD across Pakistan for skin care & dry fruits; worldwide export for Salt & Pine-Nuts.'
                    : 'پاکستان بھر میں کیش آن ڈیلیوری اور نمک و چلغوزوں کی عالمی ایکسپورٹ دستیاب ہے۔'}
                </p>
              </div>
            </div>

            {/* Direct Contact Numbers */}
            <div className="space-y-3 border-t border-[#E3EBE6] pt-5">
              <p className="text-xs font-semibold text-[#4A5D70]">
                {lang === 'en'
                  ? 'Direct Phone & WhatsApp Numbers'
                  : 'براہ راست فون اور واٹس ایپ نمبرز'}
              </p>

              {/* Primary WhatsApp: 0334-7113589 */}
              <a
                href={`https://wa.me/${CLINIC_INFO.whatsappPrimaryRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[54px] items-center justify-between gap-3 rounded-xl border border-[#2F6F1A]/35 bg-[#F5F8F6] px-4 py-3 transition-colors duration-150 hover:bg-[#EAF2EC]"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle className="h-5 w-5 shrink-0 text-[#2F6F1A]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#2F6F1A]">
                      {lang === 'en'
                        ? 'Primary WhatsApp (Orders & Consult)'
                        : 'مرکزی واٹس ایپ (آرڈر اور مشورہ)'}
                    </p>
                    <p
                      dir="ltr"
                      className="font-display text-base font-bold text-[#0B2C52] tabular-nums"
                    >
                      {CLINIC_INFO.whatsappPrimaryDisplay}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#2F6F1A] whitespace-nowrap">
                  {lang === 'en' ? 'Chat Now' : 'میسج کریں'}
                </span>
              </a>

              {/* Secondary Call & WhatsApp: 0312-6433515 */}
              <div className="rounded-xl border border-[#DCE5DF] bg-white p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <PhoneCall className="h-5 w-5 shrink-0 text-[#0B2C52]" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold text-[#4A5D70]">
                        {lang === 'en'
                          ? 'Direct Call & WhatsApp Line'
                          : 'براہ راست کال اور واٹس ایپ نمبر'}
                      </p>
                      <p
                        dir="ltr"
                        className="font-display text-base font-bold text-[#0B2C52] tabular-nums"
                      >
                        {CLINIC_INFO.callSecondaryDisplay}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={CLINIC_INFO.callTelHref}
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0B2C52] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#071D38] whitespace-nowrap"
                  >
                    <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'en' ? 'Call 0312-6433515' : 'کال کریں'}</span>
                  </a>
                  <a
                    href={`https://wa.me/${CLINIC_INFO.callSecondaryRaw}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#DCE5DF] bg-white px-3 py-2 text-xs font-semibold text-[#0B2C52] transition-colors hover:bg-[#F5F8F6] whitespace-nowrap"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#2F6F1A]" aria-hidden="true" />
                    <span>{lang === 'en' ? 'WhatsApp 0312' : 'واٹس ایپ 0312'}</span>
                  </a>
                </div>
              </div>

              {/* Pine-Nuts Wholesale / Retail Desk: 0308-7297707 */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#DCE5DF] bg-white px-4 py-3">
                <div>
                  <p className="text-xs font-semibold text-[#4A5D70]">
                    {lang === 'en'
                      ? 'Ajmal Pine-Nut Wholesale & Retail Desk'
                      : 'اجمل چلغوزہ ہول سیل و ریٹیل نمبر'}
                  </p>
                  <p
                    dir="ltr"
                    className="font-display text-sm font-bold text-[#0B2C52] tabular-nums"
                  >
                    {CLINIC_INFO.pineNutLineDisplay}
                  </p>
                </div>
                <a
                  href={`https://wa.me/${CLINIC_INFO.pineNutLineRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#DCE5DF] px-3 py-1.5 text-xs font-semibold text-[#2F6F1A] hover:bg-[#F5F8F6] whitespace-nowrap"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'en' ? 'WhatsApp' : 'واٹس ایپ'}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Multi-Product WhatsApp & Email Order Form */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-[#DCE5DF] bg-white p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              {/* Product Category Switcher */}
              <div>
                <p className="mb-2 text-xs font-semibold text-[#0B2C52]">
                  {lang === 'en' ? 'Select Product Line' : 'پروڈکٹ منتخب کریں'}
                </p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {(
                    [
                      { key: 'ointment', en: 'Ointment', ur: 'سکن آئنٹمنٹ' },
                      { key: 'capsule', en: 'Dorma-PF®', ur: 'ڈورما پی ایف' },
                      { key: 'salt', en: 'Pink Salt', ur: 'ہمالیائی نمک' },
                      { key: 'pinenuts', en: 'Pine-Nuts', ur: 'چلغوزے' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => {
                        onChangeProduct(item.key);
                        if (item.key === 'capsule') onToggleCapsules(true);
                      }}
                      className={`min-h-[42px] rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                        selectedProduct === item.key
                          ? 'border-[#2F6F1A] bg-[#F5F8F6] text-[#2F6F1A]'
                          : 'border-[#DCE5DF] bg-white text-[#4A5D70] hover:text-[#0B2C52]'
                      }`}
                    >
                      {item[lang]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Context-Specific Product Options */}
              {(selectedProduct === 'ointment' || selectedProduct === 'capsule') && (
                <div className="space-y-4 border-b border-[#E3EBE6] pb-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="font-display text-lg font-semibold text-[#0B2C52]">
                        {PRODUCTS_CATALOG.ointment.name[lang]}
                      </p>
                      <p className="text-xs text-[#4A5D70] tabular-nums">
                        {lang === 'en'
                          ? '50g Jar · One Month Supply · Rs. 2,000/- each'
                          : '50 گرام جار · ایک ماہ کا کورس · 2,000/- روپے فی جار'}
                      </p>
                    </div>

                    <div className="inline-flex items-center rounded-lg border border-[#DCE5DF] bg-white">
                      <button
                        type="button"
                        onClick={() => onChangeQuantity(Math.max(1, ointmentQuantity - 1))}
                        aria-label="Decrease quantity"
                        className="flex h-11 w-11 items-center justify-center text-[#0B2C52] hover:bg-[#F5F8F6]"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-10 text-center text-sm font-bold text-[#0B2C52] tabular-nums">
                        {ointmentQuantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onChangeQuantity(Math.min(10, ointmentQuantity + 1))}
                        aria-label="Increase quantity"
                        className="flex h-11 w-11 items-center justify-center text-[#0B2C52] hover:bg-[#F5F8F6]"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#DCE5DF] bg-[#F8FBF9] p-4 transition-colors hover:bg-[#F0F6F2]">
                    <input
                      type="checkbox"
                      checked={includeCapsules || selectedProduct === 'capsule'}
                      onChange={(e) => onToggleCapsules(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-[#DCE5DF] accent-[#2F6F1A]"
                    />
                    <div className="flex-1">
                      <span className="block text-sm font-semibold text-[#0B2C52]">
                        {lang === 'en'
                          ? 'Include Dorma-PF® Herbal Capsules (H.M. Eczedermate)'
                          : 'ڈورما پی ایف کپسول (H.M. ایگزیڈرمیٹ) بھی آرڈر / مشورے میں شامل کریں'}
                      </span>
                      <span className="mt-0.5 block text-xs text-[#4A5D70]">
                        {lang === 'en'
                          ? 'Recommended for chronic Psoriasis, Eczema & Dermatitis.'
                          : 'پرانے چنبل، ایگزیما اور ڈرماٹائٹس کے لیے تجویز کردہ۔'}
                      </span>
                    </div>
                  </label>
                </div>
              )}

              {selectedProduct === 'salt' && (
                <div className="grid grid-cols-1 gap-4 border-b border-[#E3EBE6] pb-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="salt-item"
                      className="mb-1.5 block text-xs font-semibold text-[#0B2C52]"
                    >
                      {lang === 'en' ? 'Himalayan Salt Items' : 'ہمالیائی نمک کی مصنوعات'}
                    </label>
                    <select
                      id="salt-item"
                      value={saltItem}
                      onChange={(e) => setSaltItem(e.target.value)}
                      className="min-h-[44px] w-full rounded-lg border border-[#DCE5DF] bg-white px-3.5 py-2 text-sm text-[#0A2540]"
                    >
                      <option value="Salt Lamps & Home Décor">
                        Salt Lamps &amp; Home Décor
                      </option>
                      <option value="Himalayan Salt Tiles">Himalayan Salt Tiles</option>
                      <option value="Salt Lamps + Tiles + Décor (Mixed)">
                        Salt Lamps + Tiles + Décor (Mixed)
                      </option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="salt-scale"
                      className="mb-1.5 block text-xs font-semibold text-[#0B2C52]"
                    >
                      {lang === 'en' ? 'Supply / Export Type' : 'سپلائی / ایکسپورٹ کی نوعیت'}
                    </label>
                    <select
                      id="salt-scale"
                      value={tradeScale}
                      onChange={(e) => setTradeScale(e.target.value)}
                      className="min-h-[44px] w-full rounded-lg border border-[#DCE5DF] bg-white px-3.5 py-2 text-sm text-[#0A2540]"
                    >
                      <option value="Retail / Personal">Retail / Personal</option>
                      <option value="Wholesale (Pakistan)">Wholesale (Pakistan)</option>
                      <option value="International Export (USA/UK/UAE/EU/AU/CA)">
                        International Export (USA / UK / UAE / EU / AU / CA)
                      </option>
                    </select>
                  </div>
                </div>
              )}

              {selectedProduct === 'pinenuts' && (
                <div className="grid grid-cols-1 gap-4 border-b border-[#E3EBE6] pb-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="pinenut-variety"
                      className="mb-1.5 block text-xs font-semibold text-[#0B2C52]"
                    >
                      {lang === 'en' ? 'Pine-Nut Variety' : 'چلغوزے کی قسم'}
                    </label>
                    <select
                      id="pinenut-variety"
                      value={pineNutVariety}
                      onChange={(e) => setPineNutVariety(e.target.value)}
                      className="min-h-[44px] w-full rounded-lg border border-[#DCE5DF] bg-white px-3.5 py-2 text-sm text-[#0A2540]"
                    >
                      <option value="Fresh Peeled Pine Nuts">Fresh Peeled Pine Nuts</option>
                      <option value="Brown Pine Nuts">Brown Pine Nuts</option>
                      <option value="White Pine Nuts">White Pine Nuts</option>
                      <option value="All Varieties (Assorted)">All Varieties (Assorted)</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="pinenut-scale"
                      className="mb-1.5 block text-xs font-semibold text-[#0B2C52]"
                    >
                      {lang === 'en' ? 'Order Type' : 'آرڈر کی نوعیت'}
                    </label>
                    <select
                      id="pinenut-scale"
                      value={tradeScale}
                      onChange={(e) => setTradeScale(e.target.value)}
                      className="min-h-[44px] w-full rounded-lg border border-[#DCE5DF] bg-white px-3.5 py-2 text-sm text-[#0A2540]"
                    >
                      <option value="Retail / Personal">Retail / Personal</option>
                      <option value="Wholesale Trader">Wholesale Trader</option>
                      <option value="International Export">International Export</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Customer Details Grid */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="order-name"
                    className="mb-1.5 block text-xs font-semibold text-[#0B2C52]"
                  >
                    {lang === 'en' ? 'Full Name *' : 'مکمل نام *'}
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={lang === 'en' ? 'e.g., Muhammad Usman' : 'اپنا نام لکھیں'}
                    className="min-h-[44px] w-full rounded-lg border border-[#DCE5DF] bg-white px-3.5 py-2 text-sm text-[#0A2540] outline-hidden transition-colors focus:border-[#2F6F1A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="order-phone"
                    className="mb-1.5 block text-xs font-semibold text-[#0B2C52]"
                  >
                    {lang === 'en' ? 'Mobile / WhatsApp Number *' : 'موبائل / واٹس ایپ نمبر *'}
                  </label>
                  <input
                    id="order-phone"
                    type="tel"
                    required
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="03XX-XXXXXXX"
                    className="min-h-[44px] w-full rounded-lg border border-[#DCE5DF] bg-white px-3.5 py-2 text-sm text-[#0A2540] tabular-nums outline-hidden transition-colors focus:border-[#2F6F1A]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="order-city"
                    className="mb-1.5 block text-xs font-semibold text-[#0B2C52]"
                  >
                    {lang === 'en' ? 'City / Country *' : 'شہر / ملک کا نام *'}
                  </label>
                  <input
                    id="order-city"
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? 'e.g., Bahawalnagar, Lahore, Dubai'
                        : 'مثلاً بہاولنگر، لاہور، دبئی'
                    }
                    className="min-h-[44px] w-full rounded-lg border border-[#DCE5DF] bg-white px-3.5 py-2 text-sm text-[#0A2540] outline-hidden transition-colors focus:border-[#2F6F1A]"
                  />
                </div>

                {(selectedProduct === 'ointment' || selectedProduct === 'capsule') && (
                  <div>
                    <label
                      htmlFor="order-condition"
                      className="mb-1.5 block text-xs font-semibold text-[#0B2C52]"
                    >
                      {lang === 'en' ? 'Primary Skin Concern' : 'جلد کا مسئلہ منتخب کریں'}
                    </label>
                    <select
                      id="order-condition"
                      value={selectedConditionId}
                      onChange={(e) => onChangeConditionId(e.target.value)}
                      className="min-h-[44px] w-full rounded-lg border border-[#DCE5DF] bg-white px-3.5 py-2 text-sm text-[#0A2540] outline-hidden transition-colors focus:border-[#2F6F1A]"
                    >
                      {SKIN_CONDITIONS.map((item) => (
                        <option key={item.id} value={item.id}>
                          {lang === 'en'
                            ? `${item.nameEn} (${item.nameUr})`
                            : `${item.nameUr} (${item.nameEn})`}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="sm:col-span-2">
                  <label
                    htmlFor="order-address"
                    className="mb-1.5 block text-xs font-semibold text-[#0B2C52]"
                  >
                    {lang === 'en' ? 'Complete Delivery / Shipping Address *' : 'مکمل ڈلیوری / شپنگ پتہ *'}
                  </label>
                  <textarea
                    id="order-address"
                    required
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? 'House / Street, Colony, City, or Port / Warehouse details'
                        : 'مکان نمبر، گلی، محلہ یا شپنگ پتہ'
                    }
                    className="w-full rounded-lg border border-[#DCE5DF] bg-white px-3.5 py-2.5 text-sm text-[#0A2540] outline-hidden transition-colors focus:border-[#2F6F1A]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="order-notes"
                    className="mb-1.5 block text-xs font-semibold text-[#0B2C52]"
                  >
                    {lang === 'en'
                      ? 'Quantity / Weight / Symptom Details (Optional)'
                      : 'وزن، مقدار یا بیماری کی مزید تفصیل (اختیاری)'}
                  </label>
                  <input
                    id="order-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={
                      lang === 'en'
                        ? 'e.g., 5kg fresh pine nuts, 20 salt lamps, or 6-month eczema'
                        : 'مثلاً مقدار، وزن یا کوئی خاص ہدایت'
                    }
                    className="min-h-[44px] w-full rounded-lg border border-[#DCE5DF] bg-white px-3.5 py-2 text-sm text-[#0A2540] outline-hidden transition-colors focus:border-[#2F6F1A]"
                  />
                </div>
              </div>

              {/* Error Banner */}
              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-lg border border-[#B91C1C]/30 bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#991B1B]"
                >
                  {errorMsg}
                </div>
              )}

              {/* Total / Summary & Submit */}
              <div className="flex flex-col justify-between gap-4 border-t border-[#E3EBE6] pt-5 sm:flex-row sm:items-center">
                <div>
                  {selectedProduct === 'ointment' || selectedProduct === 'capsule' ? (
                    <>
                      <p className="text-xs font-medium text-[#4A5D70]">
                        {lang === 'en'
                          ? 'Ointment Total (Cash on Delivery)'
                          : 'کل رقم (کیش آن ڈیلیوری)'}
                      </p>
                      <p className="font-display text-2xl font-bold text-[#0B2C52] tabular-nums">
                        Rs. {subtotal.toLocaleString()}/-
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-xs font-medium text-[#4A5D70]">
                        {lang === 'en' ? 'Selected Division' : 'منتخب شعبہ'}
                      </p>
                      <p className="font-display text-lg font-bold text-[#0B2C52]">
                        {selectedProduct === 'salt'
                          ? lang === 'en'
                            ? 'Himalayan Pink Salt Export'
                            : 'ہمالیائی پنک سالٹ ایکسپورٹ'
                          : lang === 'en'
                          ? 'Ajmal Pine-Nuts (Dry Fruits)'
                          : 'اجمل چلغوزے و ڈرائی فروٹس'}
                      </p>
                    </>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#2F6F1A] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#255A14] whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {lang === 'en'
                      ? 'Send Directly to WhatsApp'
                      : 'سیدھا واٹس ایپ پر بھیجیں'}
                  </span>
                </button>
              </div>
            </form>

            {/* Post-Submission Order Confirmation with WhatsApp, Email, and Copy Actions */}
            {orderSubmitted && (
              <div
                role="status"
                className="mt-6 rounded-xl border border-[#2F6F1A]/35 bg-[#F5F8F6] p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-display text-base font-semibold text-[#0B2C52]">
                    {lang === 'en'
                      ? `Inquiry Prepared (${orderSubmitted.refCode})`
                      : `تفصیلات تیار ہیں (${orderSubmitted.refCode})`}
                  </p>
                  <span className="text-xs font-semibold text-[#2F6F1A]">
                    {lang === 'en' ? 'Ready to Send' : 'بھیجنے کے لیے تیار'}
                  </span>
                </div>

                <p className="mt-1.5 text-xs leading-relaxed text-[#425466]">
                  {lang === 'en'
                    ? 'Send directly via WhatsApp (0334-7113589) or email to majmalkhan40@gmail.com.'
                    : 'واٹس ایپ (0334-7113589) یا ای میل (majmalkhan40@gmail.com) کے ذریعے سیدھا بھیجیں۔'}
                </p>

                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={orderSubmitted.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#2F6F1A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#255A14]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {lang === 'en'
                        ? 'Open WhatsApp (0334-7113589)'
                        : 'واٹس ایپ کھولیں'}
                    </span>
                  </a>

                  <a
                    href={orderSubmitted.mailtoUrl}
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#0B2C52] px-4 py-2 text-xs font-semibold text-white hover:bg-[#071D38]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{lang === 'en' ? 'Send via Email' : 'ای میل کریں'}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-[#DCE5DF] bg-white px-4 py-2 text-xs font-semibold text-[#0B2C52] hover:bg-[#FAFBFA]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#2F6F1A]" aria-hidden="true" />
                        <span>{lang === 'en' ? 'Copied' : 'کاپی ہو گیا'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>{lang === 'en' ? 'Copy Text' : 'کاپی کریں'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
