import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  PhoneCall,
  Play,
  PlayCircle,
  Plus,
} from 'lucide-react';
import {
  buildWhatsAppLink,
  CHALLENGE_HEADLINES,
  CLINIC_INFO,
  DORMA_ORAL_PROTOCOL,
  ECZEMA_FIVE_TYPES,
  IMG_DORMA_BOTANICALS,
  Language,
  ProductKey,
  PRODUCTS_CATALOG,
  PSORIASIS_FIVE_TYPES,
} from '../data/content';
import { AppRoute, ROUTE_PATHS } from '../seo/routes';
import { Breadcrumbs } from './Breadcrumbs';
import { ResilientImage } from './ResilientImage';

interface ProductDetailPageProps {
  lang: Language;
  productKey: ProductKey;
  onChangeLang: (lang: Language) => void;
  onBackHome: (scrollToId?: string) => void;
  onSelectProductPage: (product: ProductKey) => void;
  onOrderProduct: (product: ProductKey, quantity: number) => void;
}

export function ProductDetailPage({
  lang,
  productKey,
  onChangeLang,
  onBackHome,
  onSelectProductPage,
  onOrderProduct,
}: ProductDetailPageProps) {
  const product = PRODUCTS_CATALOG[productKey];
  const [activeMediaIndex, setActiveMediaIndex] = useState<number>(0);
  const [showVideo, setShowVideo] = useState<boolean>(false);
  const [videoStarted, setVideoStarted] = useState<boolean>(false);
  const [quantity, setQuantity] = useState(1);
  const isUrdu = lang === 'ur';

  useEffect(() => {
    setActiveMediaIndex(0);
    setShowVideo(false);
    setVideoStarted(false);
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [productKey]);

  const currentPhoto = product.gallery[activeMediaIndex] ?? product.gallery[0];
  const otherProductKey: ProductKey = productKey === 'ointment' ? 'capsule' : 'ointment';
  const otherProduct = PRODUCTS_CATALOG[otherProductKey];
  const unitTotal = quantity * product.pricePkr;
  const dualCourseTotal = CLINIC_INFO.ointmentPricePkr + CLINIC_INFO.capsulePricePkr;

  const isRealPackagingSlide = activeMediaIndex <= 1 || activeMediaIndex === 3 || activeMediaIndex === 5;

  const buildDynamicWhatsAppHref = () => {
    return buildWhatsAppLink(
      `Assalam-o-Alaikum Dr. Mohammad Ajmal Khan, I want to order ${quantity}x ${product.name.en} = Rs. ${unitTotal.toLocaleString()}/- (Cash on Delivery).`
    );
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-[#F4FAF6] via-white to-[#F2F7FD]"
      dir={isUrdu ? 'rtl' : 'ltr'}
    >
      {/* Semantic Breadcrumb Navigation + Language Bar */}
      <Breadcrumbs
        lang={lang}
        items={[
          {
            label: lang === 'en' ? 'Herbal Skin Medicines' : 'ہربل جلدی ادویات',
            route: { page: 'category' },
          },
          { label: product.name[lang] },
        ]}
        onNavigate={(r: AppRoute) => {
          if (r.page === 'home') onBackHome(r.sectionId);
          else if (r.page === 'product') onSelectProductPage(r.productKey);
          else if (r.page === 'category') onBackHome('products');
          else onBackHome();
        }}
      />

      <div className="border-b border-[#DCE7F3] bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackHome('products');
            }}
            className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[#DCE5DF] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0B2C52] transition-colors hover:bg-[#F5F8F6] whitespace-nowrap"
          >
            {isUrdu ? (
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{lang === 'en' ? 'Back to Store' : 'واپس ہوم پیج'}</span>
          </a>

          <div
            role="group"
            aria-label="Language Selector"
            className="inline-flex items-center rounded-lg border border-[#DCE5DF] bg-[#F5F8F6] p-1"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                lang === 'en'
                  ? 'bg-gradient-to-r from-[#0B2C52] to-[#1D6FE8] text-white shadow-xs'
                  : 'text-[#4A5D70]'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('ur')}
              className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                lang === 'ur'
                  ? 'bg-gradient-to-r from-[#0B2C52] to-[#1D6FE8] text-white shadow-xs'
                  : 'text-[#4A5D70]'
              }`}
            >
              اردو
            </button>
          </div>
        </div>
      </div>

      {/* Quick Medicine Page Switcher */}
      <div className="border-b border-[#DCE7F3] bg-gradient-to-r from-[#EEF9F1] via-white to-[#EFF6FD]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
          {(Object.keys(PRODUCTS_CATALOG) as ProductKey[]).map((key) => {
            const p = PRODUCTS_CATALOG[key];
            const isActive = key === productKey;
            const href = key === 'ointment' ? ROUTE_PATHS.ointment : ROUTE_PATHS.capsule;
            return (
              <a
                key={key}
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectProductPage(key);
                }}
                className={`inline-flex min-h-[38px] items-center rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-gradient-to-r from-[#0B2C52] to-[#1D6FE8] text-white shadow-xs'
                    : 'border border-[#DCE5DF] bg-white text-[#4A5D70] hover:text-[#0B2C52]'
                }`}
              >
                {p.name[lang]} · {p.priceLabel[lang]}
              </a>
            );
          })}
        </div>
      </div>

      {/* Main PDP Contiguous Gallery + Purchase Module */}
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <motion.div
          key={productKey}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12"
        >
          {/* Left Column: Multi-Image + Tall Portrait Video Gallery */}
          <div className="space-y-4 lg:sticky lg:top-28 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#CFE0F2] bg-white shadow-xs">
              {showVideo ? (
                <div className="flex justify-center bg-[#071D38]">
                  <div className="relative aspect-[9/16] w-full max-w-[340px]">
                    {!videoStarted ? (
                      <button
                        type="button"
                        onClick={() => setVideoStarted(true)}
                        aria-label={`Play ${product.name[lang]} video`}
                        className="group relative block h-full w-full overflow-hidden"
                      >
                        <ResilientImage
                          src={product.videoPoster}
                          alt={product.name[lang]}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-[#071D38]/30" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/95 shadow-lg ring-4 ring-white/30 transition-transform group-hover:scale-110">
                            <Play className="ml-0.5 h-7 w-7 fill-[#2F6F1A] text-[#2F6F1A]" />
                          </span>
                        </div>
                      </button>
                    ) : (
                      <video
                        key={product.videoUrl}
                        src={product.videoUrl}
                        poster={product.videoPoster}
                        controls
                        autoPlay
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-contain"
                      />
                    )}
                  </div>
                </div>
              ) : (
                <div className="aspect-4/3 w-full bg-[#F7FAF8]">
                  <ResilientImage
                    src={currentPhoto.src}
                    alt={currentPhoto.alt}
                    title={`${product.name[lang]} — ${currentPhoto.label[lang]}`}
                    priority
                    className={`h-full w-full ${
                      isRealPackagingSlide ? 'object-contain p-3' : 'object-cover'
                    }`}
                    fallbackTitle={product.name[lang]}
                  />
                </div>
              )}
            </div>

            {/* Rich Thumbnail Strip (6 Photos + Video Thumbnail Poster) */}
            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
              {product.gallery.map((photo, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setShowVideo(false);
                    setVideoStarted(false);
                    setActiveMediaIndex(idx);
                  }}
                  className={`overflow-hidden rounded-xl border bg-white p-1.5 text-start transition-colors ${
                    !showVideo && activeMediaIndex === idx
                      ? 'border-[#2F6F1A] ring-1 ring-[#2F6F1A]'
                      : 'border-[#DCE5DF] hover:border-[#7BB0EC]'
                  }`}
                >
                  <div className="aspect-4/3 w-full overflow-hidden rounded-lg bg-[#F7FAF8]">
                    <ResilientImage
                      src={photo.src}
                      alt={photo.alt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-1 truncate text-center text-[11px] font-semibold text-[#0B2C52]">
                    {photo.label[lang]}
                  </p>
                </button>
              ))}

              <button
                type="button"
                onClick={() => {
                  setShowVideo(true);
                  setVideoStarted(false);
                }}
                className={`overflow-hidden rounded-xl border bg-white p-1.5 transition-colors ${
                  showVideo
                    ? 'border-[#2F6F1A] ring-1 ring-[#2F6F1A]'
                    : 'border-[#DCE5DF] hover:border-[#7BB0EC]'
                }`}
              >
                <div className="relative aspect-4/3 w-full overflow-hidden rounded-lg bg-[#071D38]">
                  <ResilientImage
                    src={product.videoPoster}
                    alt="Medicine Video Thumbnail"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-[#071D38]/30">
                    <PlayCircle className="h-6 w-6 text-white" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-1 truncate text-center text-[11px] font-semibold text-[#2F6F1A]">
                  {lang === 'en' ? 'Watch Video' : 'ویڈیو دیکھیں'}
                </p>
              </button>
            </div>
          </div>

          {/* Right Column: Contiguous Purchase & Specification Module */}
          <div className="space-y-6 rounded-2xl border border-[#CFE0F2] bg-white p-6 shadow-xs sm:p-8 lg:col-span-6">
            <div>
              <p className="text-xs font-semibold text-[#1D6FE8]">{product.code}</p>
              <h1
                className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0A2540] sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                {product.name[lang]}
              </h1>
              <p className="mt-1.5 text-sm font-medium text-[#4A5D70]">
                {product.subtitle[lang]}
              </p>

              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-y border-[#DCE7F3] py-4">
                <span className="font-display text-3xl font-bold text-[#2F6F1A] tabular-nums">
                  {product.priceLabel[lang]}
                </span>
                <span className="text-xs font-semibold text-[#0B2C52]">
                  {product.packDetails[lang]}
                </span>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#425466]">
              {product.longOverview[lang]}
            </p>

            {/* Highlights List */}
            <ul className="space-y-2.5">
              {product.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#0A2540]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2F6F1A]" aria-hidden="true" />
                  <span>{item[lang]}</span>
                </li>
              ))}
            </ul>

            {/* Live Quantity + Rupees Price Calculator */}
            <div className="rounded-xl border border-[#C6DEC9] bg-gradient-to-r from-[#ECF9F0] to-[#EFF6FD] p-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#0B2C52]">
                    {lang === 'en' ? 'Select Quantity (COD)' : 'مقدار منتخب کریں (COD)'}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#2F6F1A] tabular-nums">
                    {lang === 'en' ? 'Total: ' : 'کل رقم: '}Rs. {unitTotal.toLocaleString()}/-
                  </p>
                </div>

                <div className="inline-flex items-center rounded-lg border border-[#C7DCF2] bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-10 w-10 items-center justify-center text-[#0B2C52] hover:bg-[#EFF6FD]"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-bold text-[#0B2C52] tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-10 w-10 items-center justify-center text-[#0B2C52] hover:bg-[#EFF6FD]"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Direct Action CTAs */}
            <div className="space-y-3">
              <a
                href={buildDynamicWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#2F6F1A] to-[#23934B] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-95"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>
                  {lang === 'en'
                    ? `Order ${quantity}x on WhatsApp (Rs. ${unitTotal.toLocaleString()}/-)`
                    : `واٹس ایپ پر آرڈر کریں (${unitTotal.toLocaleString()}/- روپے)`}
                </span>
              </a>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => onOrderProduct(productKey, quantity)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-gradient-to-r from-[#0B2C52] to-[#1D6FE8] px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-95"
                >
                  {lang === 'en' ? 'Fill COD Order Form' : 'کیش آن ڈیلیوری فارم پُر کریں'}
                </button>

                <a
                  href={CLINIC_INFO.callTelHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#C7DCF2] bg-white px-4 py-2.5 text-xs font-semibold text-[#0B2C52] transition-colors hover:bg-[#EFF6FD] tabular-nums"
                >
                  <PhoneCall className="h-3.5 w-3.5 text-[#1D6FE8]" aria-hidden="true" />
                  <span dir="ltr">{CLINIC_INFO.callSecondaryDisplay}</span>
                </a>
              </div>
            </div>

            {/* Direct Contact Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE7F3] pt-4 text-xs text-[#4A5D70]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#2F6F1A]" aria-hidden="true" />
                <span>{CLINIC_INFO.address[lang]}</span>
              </span>
              <a
                href={`mailto:${CLINIC_INFO.email}`}
                dir="ltr"
                className="inline-flex items-center gap-1.5 font-semibold text-[#0B2C52] hover:underline"
              >
                <Mail className="h-3.5 w-3.5 text-[#1D6FE8]" aria-hidden="true" />
                <span>{CLINIC_INFO.email}</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Detailed Oral Medicine Protocol Card (Voice 1 Highlight) */}
        <div className="mt-14 rounded-2xl border border-[#CFE0F2] bg-gradient-to-r from-[#EFF6FD] via-white to-[#ECF9F0] p-6 shadow-xs sm:p-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="overflow-hidden rounded-xl border border-[#DCE7F3] bg-white lg:col-span-4">
              <div className="aspect-4/3 w-full">
                <ResilientImage
                  src={IMG_DORMA_BOTANICALS}
                  alt={DORMA_ORAL_PROTOCOL.title[lang]}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-wide text-[#1D6FE8]">
                {DORMA_ORAL_PROTOCOL.eyebrow[lang]}
              </p>
              <h2 className="mt-1.5 font-display text-xl font-semibold text-[#0B2C52] sm:text-2xl">
                {DORMA_ORAL_PROTOCOL.title[lang]}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#425466]">
                {DORMA_ORAL_PROTOCOL.intro[lang]}
              </p>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {DORMA_ORAL_PROTOCOL.points.map((pt, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#DCE5DF] bg-white p-4"
                  >
                    <p className="text-xs font-bold text-[#0B2C52]">{pt.title[lang]}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#425466]">
                      {pt.detail[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Dedicated Headline 1 on Product Page: 5 Types of Psoriasis */}
        <div className="mt-14 border-t border-[#DCE7F3] pt-12">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#1D6FE8]">
              {CHALLENGE_HEADLINES.psoriasis.eyebrow[lang]}
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#0B2C52]">
              {CHALLENGE_HEADLINES.psoriasis.title[lang]}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#425466]">
              {CHALLENGE_HEADLINES.psoriasis.subtitle[lang]}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {PSORIASIS_FIVE_TYPES.map((item) => (
              <div
                key={item.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#CFE0F2] bg-white shadow-xs sm:flex-row"
              >
                <div className="aspect-4/3 w-full shrink-0 overflow-hidden border-b border-[#DCE7F3] bg-[#F5F8F6] sm:aspect-auto sm:w-44 sm:border-e sm:border-b-0">
                  <ResilientImage
                    src={item.src}
                    alt={item.name[lang]}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#0B2C52]">
                      {item.name[lang]}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#425466]">
                      {item.summary[lang]}
                    </p>
                  </div>
                  <p className="mt-3 border-t border-[#E3EBE6] pt-2 text-[11px] font-semibold text-[#2F6F1A]">
                    {item.medicineNote[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dedicated Headline 2 on Product Page: 5 Types of Eczema */}
        <div className="mt-14 border-t border-[#DCE7F3] pt-12">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#2F6F1A]">
              {CHALLENGE_HEADLINES.eczema.eyebrow[lang]}
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#0B2C52]">
              {CHALLENGE_HEADLINES.eczema.title[lang]}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#425466]">
              {CHALLENGE_HEADLINES.eczema.subtitle[lang]}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {ECZEMA_FIVE_TYPES.map((item) => (
              <div
                key={item.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#C6DEC9] bg-white shadow-xs sm:flex-row"
              >
                <div className="aspect-4/3 w-full shrink-0 overflow-hidden border-b border-[#DCE7F3] bg-[#F5F8F6] sm:aspect-auto sm:w-44 sm:border-e sm:border-b-0">
                  <ResilientImage
                    src={item.src}
                    alt={item.name[lang]}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#0B2C52]">
                      {item.name[lang]}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#425466]">
                      {item.summary[lang]}
                    </p>
                  </div>
                  <p className="mt-3 border-t border-[#E3EBE6] pt-2 text-[11px] font-semibold text-[#1D6FE8]">
                    {item.medicineNote[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Clinical Skin Conditions Visual Gallery */}
        <div className="mt-14 border-t border-[#DCE7F3] pt-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#1D6FE8]">
              {lang === 'en' ? 'Additional Skin Disorders Treated' : 'دیگر جلدی امراض جن میں یہ دوا مفید ہے'}
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#0B2C52]">
              {lang === 'en'
                ? 'Fungal Infections, Scabies & Allergic Relief'
                : 'فنگل انفیکشن، خارش، سکیبیز اور الرجی'}
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {product.conditionVisuals.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-[#CFE0F2] bg-white shadow-xs"
              >
                <div className="aspect-4/3 w-full overflow-hidden border-b border-[#DCE7F3] bg-[#F5F8F6]">
                  <ResilientImage
                    src={item.src}
                    alt={item.title[lang]}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-display text-base font-semibold text-[#0B2C52]">
                    {item.title[lang]}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#425466]">
                    {item.caption[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Rich Botanical Formulation & Recovery Gallery */}
        <div className="mt-14 border-t border-[#DCE7F3] pt-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#2F6F1A]">
              {lang === 'en' ? 'Formulation & Daily Care Visuals' : 'قدرتی اجزاء اور روزانہ استعمال'}
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#0B2C52]">
              {lang === 'en'
                ? 'Herbal Quality & Recovery Process'
                : 'خالص ہربل تیاری اور صحت یابی'}
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {product.careVisuals.map((card) => (
              <div
                key={card.id}
                className="overflow-hidden rounded-2xl border border-[#C6DEC9] bg-gradient-to-b from-white to-[#F4FAF6] shadow-xs"
              >
                <div className="aspect-4/3 w-full overflow-hidden border-b border-[#DCE7F3] bg-white">
                  <ResilientImage
                    src={card.src}
                    alt={card.title[lang]}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold text-[#0B2C52]">
                    {card.title[lang]}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#425466]">
                    {card.caption[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Specifications & Usage Protocol */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#DCE7F3] pt-12 lg:grid-cols-12">
          <div className="rounded-2xl border border-[#CFE0F2] bg-white p-6 sm:p-8 lg:col-span-6">
            <h2 className="font-display text-xl font-semibold text-[#0B2C52]">
              {lang === 'en' ? 'Medicine Specifications' : 'دوا کی تفصیلات'}
            </h2>
            <dl className="mt-5 divide-y divide-[#DCE7F3]">
              {product.specs.map((row, idx) => (
                <div key={idx} className="flex flex-wrap items-baseline justify-between gap-2 py-3">
                  <dt className="text-xs font-semibold text-[#4A5D70]">{row.label[lang]}</dt>
                  <dd className="text-sm font-medium text-[#0A2540] tabular-nums">
                    {row.value[lang]}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-2xl border border-[#C6DEC9] bg-white p-6 sm:p-8 lg:col-span-6">
            <h2 className="font-display text-xl font-semibold text-[#0B2C52]">
              {lang === 'en' ? 'Usage & Dosage Protocol' : 'استعمال کا طریقہ'}
            </h2>
            <ol className="mt-5 space-y-4">
              {product.usageSteps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#ECF9F0] font-display text-xs font-bold text-[#2F6F1A] tabular-nums">
                    0{idx + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-[#425466]">{step[lang]}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Companion Medicine Cross-Sell Banner */}
        <div className="mt-14 border-t border-[#DCE7F3] pt-12">
          <h2 className="font-display text-xl font-semibold text-[#0B2C52]">
            {lang === 'en' ? 'Companion Herbal Medicine' : 'مکمل علاج کے لیے دوسری دوا'}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
            <button
              type="button"
              onClick={() => onSelectProductPage(otherProductKey)}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#CFE0F2] bg-white text-start transition-transform duration-150 hover:-translate-y-0.5 sm:flex-row md:col-span-12"
            >
              <div className="aspect-4/3 w-full shrink-0 overflow-hidden border-b border-[#DCE7F3] bg-[#F7FAF8] sm:w-64 sm:border-e sm:border-b-0">
                <ResilientImage
                  src={otherProduct.primaryImage}
                  alt={otherProduct.name[lang]}
                  className="h-full w-full object-contain p-3"
                />
              </div>
              <div className="flex flex-1 flex-col justify-center p-6">
                <p className="text-xs font-semibold text-[#2F6F1A]">
                  {otherProduct.priceLabel[lang]} · {otherProduct.packDetails[lang]}
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#0B2C52]">
                  {otherProduct.name[lang]}
                </h3>
                <p className="mt-2 max-w-2xl text-sm text-[#425466]">
                  {otherProduct.description[lang]}
                </p>
                <p className="mt-3 text-xs font-semibold text-[#1D6FE8] tabular-nums">
                  {lang === 'en'
                    ? `Pair both medicines together = Rs. ${dualCourseTotal.toLocaleString()}/- COD`
                    : `دونوں ادویات ایک ساتھ = کل ${dualCourseTotal.toLocaleString()}/- روپے`}
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
