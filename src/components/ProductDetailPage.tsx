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
  PlayCircle,
  Plus,
} from 'lucide-react';
import {
  buildWhatsAppLink,
  CLINIC_INFO,
  Language,
  ProductKey,
  PRODUCTS_CATALOG,
} from '../data/content';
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
  const [quantity, setQuantity] = useState(1);
  const [saltOption, setSaltOption] = useState('Salt Lamps & Home Décor');
  const [pineNutOption, setPineNutOption] = useState('Fresh Peeled Pine Nuts');
  const isUrdu = lang === 'ur';

  useEffect(() => {
    setActiveMediaIndex(0);
    setShowVideo(false);
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [productKey]);

  const currentPhoto = product.gallery[activeMediaIndex] ?? product.gallery[0];
  const relatedProducts = (Object.keys(PRODUCTS_CATALOG) as ProductKey[]).filter(
    (k) => k !== productKey
  );

  const buildDynamicWhatsAppHref = () => {
    if (productKey === 'ointment') {
      const total = quantity * CLINIC_INFO.ointmentPricePkr;
      return buildWhatsAppLink(
        `Assalam-o-Alaikum Dr. Mohammad Ajmal Khan, I want to order ${quantity}x Eczedermate® Advanced Ointment (50g) = Rs. ${total.toLocaleString()}/- (COD).`
      );
    }
    if (productKey === 'capsule') {
      return buildWhatsAppLink(
        `Assalam-o-Alaikum Dr. Mohammad Ajmal Khan, I want to inquire/order ${quantity} bottle(s) of Dorma-PF® Herbal Capsules.`
      );
    }
    if (productKey === 'salt') {
      return buildWhatsAppLink(
        `Assalam-o-Alaikum Dr. Mohammad Ajmal Khan, I want export/supply details for Himalayan Pink Salt — ${saltOption}.`
      );
    }
    return buildWhatsAppLink(
      `Assalam-o-Alaikum Dr. Ajmal Khan, I want today’s rate & availability for ${pineNutOption}.`
    );
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-[#F4FAF6] via-white to-[#F2F7FD]"
      dir={isUrdu ? 'rtl' : 'ltr'}
    >
      {/* Top Breadcrumb + Language Bar */}
      <div className="border-b border-[#DCE7F3] bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onBackHome('products')}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#DCE5DF] bg-white px-3.5 py-2 text-xs font-semibold text-[#0B2C52] transition-colors hover:bg-[#F5F8F6] whitespace-nowrap"
            >
              {isUrdu ? (
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{lang === 'en' ? 'Back to Home' : 'واپس ہوم پیج'}</span>
            </button>

            <div className="hidden items-center gap-2 text-xs text-[#4A5D70] sm:flex">
              <span>{lang === 'en' ? 'Products' : 'پروڈکٹس'}</span>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-[#0B2C52]">{product.name[lang]}</span>
            </div>
          </div>

          <div
            role="group"
            aria-label="Language Selector"
            className="inline-flex items-center rounded-lg border border-[#DCE5DF] bg-[#F5F8F6] p-1"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                lang === 'en' ? 'bg-white text-[#0B2C52] shadow-xs' : 'text-[#4A5D70]'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('ur')}
              className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                lang === 'ur' ? 'bg-white text-[#0B2C52] shadow-xs' : 'text-[#4A5D70]'
              }`}
            >
              اردو
            </button>
          </div>
        </div>
      </div>

      {/* Quick Product Page Switcher */}
      <div className="border-b border-[#DCE7F3] bg-gradient-to-r from-[#EEF9F1] via-white to-[#EFF6FD]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 py-3 sm:px-6 lg:px-8">
          {(Object.keys(PRODUCTS_CATALOG) as ProductKey[]).map((key) => {
            const p = PRODUCTS_CATALOG[key];
            const isActive = key === productKey;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelectProductPage(key)}
                className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-gradient-to-r from-[#0B2C52] to-[#1D6FE8] text-white'
                    : 'border border-[#DCE5DF] bg-white text-[#4A5D70] hover:text-[#0B2C52]'
                }`}
              >
                {p.name[lang]}
              </button>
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
            <div className="overflow-hidden rounded-2xl border border-[#DCE5DF] bg-white">
              {showVideo ? (
                <div className="flex justify-center bg-[#071D38]">
                  <div className="aspect-[9/16] w-full max-w-[340px]">
                    <video
                      key={product.videoUrl}
                      src={product.videoUrl}
                      controls
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>
              ) : (
                <div className="aspect-4/3 w-full bg-[#F7FAF8]">
                  <ResilientImage
                    src={currentPhoto.src}
                    alt={currentPhoto.alt}
                    className={`h-full w-full ${
                      productKey === 'salt' || productKey === 'pinenuts'
                        ? activeMediaIndex === 0
                          ? 'object-cover'
                          : 'object-contain bg-white p-2'
                        : 'object-contain bg-[#F7FAF8] p-2'
                    }`}
                    fallbackTitle={product.name[lang]}
                  />
                </div>
              )}
            </div>

            {/* Thumbnail Strip (Photos + Product Video Toggle) */}
            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
              {product.gallery.map((photo, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setShowVideo(false);
                    setActiveMediaIndex(idx);
                  }}
                  className={`overflow-hidden rounded-xl border bg-white p-1.5 text-start transition-colors ${
                    !showVideo && activeMediaIndex === idx
                      ? 'border-[#2F6F1A] ring-1 ring-[#2F6F1A]'
                      : 'border-[#DCE5DF] hover:border-[#9EB8A6]'
                  }`}
                >
                  <div className="aspect-4/3 w-full overflow-hidden rounded-lg bg-[#F7FAF8]">
                    <ResilientImage
                      src={photo.src}
                      alt={photo.alt}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <p className="mt-1 truncate text-center text-[11px] font-semibold text-[#0B2C52]">
                    {photo.label[lang]}
                  </p>
                </button>
              ))}

              <button
                type="button"
                onClick={() => setShowVideo(true)}
                className={`flex flex-col items-center justify-center overflow-hidden rounded-xl border bg-white p-1.5 transition-colors ${
                  showVideo
                    ? 'border-[#2F6F1A] ring-1 ring-[#2F6F1A]'
                    : 'border-[#DCE5DF] hover:border-[#9EB8A6]'
                }`}
              >
                <div className="flex aspect-4/3 w-full items-center justify-center rounded-lg bg-[#F5F8F6] text-[#2F6F1A]">
                  <PlayCircle className="h-7 w-7" aria-hidden="true" />
                </div>
                <p className="mt-1 truncate text-center text-[11px] font-semibold text-[#0B2C52]">
                  {lang === 'en' ? 'Watch Video' : 'ویڈیو دیکھیں'}
                </p>
              </button>
            </div>
          </div>

          {/* Right Column: Contiguous Purchase & Specification Module */}
          <div className="space-y-6 rounded-2xl border border-[#DCE5DF] bg-white p-6 sm:p-8 lg:col-span-6">
            <div>
              <p className="text-xs font-semibold text-[#2F6F1A]">{product.code}</p>
              <h1
                className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0A2540] sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                {product.name[lang]}
              </h1>
              <p className="mt-1.5 text-sm font-medium text-[#4A5D70]">
                {product.subtitle[lang]}
              </p>

              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-y border-[#E3EBE6] py-4">
                <span className="font-display text-2xl font-bold text-[#2F6F1A] tabular-nums">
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

            {/* Product Option Selector */}
            <div className="rounded-xl border border-[#DCE5DF] bg-[#FAFDFB] p-4">
              {(productKey === 'ointment' || productKey === 'capsule') && (
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#0B2C52]">
                      {lang === 'en' ? 'Quantity' : 'مقدار'}
                    </p>
                    {productKey === 'ointment' && (
                      <p className="mt-0.5 text-xs font-semibold text-[#2F6F1A] tabular-nums">
                        {lang === 'en' ? 'Total: ' : 'کل رقم: '}Rs.{' '}
                        {(quantity * CLINIC_INFO.ointmentPricePkr).toLocaleString()}/-
                      </p>
                    )}
                  </div>

                  <div className="inline-flex items-center rounded-lg border border-[#DCE5DF] bg-white">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="flex h-10 w-10 items-center justify-center text-[#0B2C52] hover:bg-[#F5F8F6]"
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
                      className="flex h-10 w-10 items-center justify-center text-[#0B2C52] hover:bg-[#F5F8F6]"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {productKey === 'salt' && (
                <div>
                  <label
                    htmlFor="pdp-salt-opt"
                    className="mb-1.5 block text-xs font-semibold text-[#0B2C52]"
                  >
                    {lang === 'en' ? 'Select Himalayan Salt Item' : 'مطلوبہ آئٹم منتخب کریں'}
                  </label>
                  <select
                    id="pdp-salt-opt"
                    value={saltOption}
                    onChange={(e) => setSaltOption(e.target.value)}
                    className="min-h-[42px] w-full rounded-lg border border-[#DCE5DF] bg-white px-3 text-sm text-[#0A2540]"
                  >
                    <option value="Salt Lamps & Home Décor">Salt Lamps &amp; Home Décor</option>
                    <option value="Himalayan Salt Tiles">Himalayan Salt Tiles</option>
                    <option value="Bulk Export Shipment (Mixed)">
                      Bulk Export Shipment (Mixed)
                    </option>
                  </select>
                </div>
              )}

              {productKey === 'pinenuts' && (
                <div>
                  <label
                    htmlFor="pdp-pinenut-opt"
                    className="mb-1.5 block text-xs font-semibold text-[#0B2C52]"
                  >
                    {lang === 'en' ? 'Select Pine-Nut Variety' : 'چلغوزے کی قسم منتخب کریں'}
                  </label>
                  <select
                    id="pdp-pinenut-opt"
                    value={pineNutOption}
                    onChange={(e) => setPineNutOption(e.target.value)}
                    className="min-h-[42px] w-full rounded-lg border border-[#DCE5DF] bg-white px-3 text-sm text-[#0A2540]"
                  >
                    <option value="Fresh Peeled Pine Nuts">Fresh Peeled Pine Nuts</option>
                    <option value="Brown Pine Nuts">Brown Pine Nuts</option>
                    <option value="White Pine Nuts">White Pine Nuts</option>
                    <option value="Wholesale Assortment">Wholesale Assortment</option>
                  </select>
                </div>
              )}
            </div>

            {/* Direct Action CTAs */}
            <div className="space-y-3">
              <a
                href={buildDynamicWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#2F6F1A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#255A14]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>
                  {lang === 'en'
                    ? 'Order on WhatsApp (0334-7113589)'
                    : 'واٹس ایپ پر آرڈر کریں (0334-7113589)'}
                </span>
              </a>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => onOrderProduct(productKey, quantity)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#0B2C52] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#071D38]"
                >
                  {lang === 'en' ? 'Fill COD / Export Form' : 'آرڈر فارم پُر کریں'}
                </button>

                <a
                  href={CLINIC_INFO.callTelHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#DCE5DF] bg-white px-4 py-2.5 text-xs font-semibold text-[#0B2C52] transition-colors hover:bg-[#F5F8F6] tabular-nums"
                >
                  <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                  <span dir="ltr">{CLINIC_INFO.callSecondaryDisplay}</span>
                </a>
              </div>
            </div>

            {/* Direct Contact Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E3EBE6] pt-4 text-xs text-[#4A5D70]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#2F6F1A]" aria-hidden="true" />
                <span>{CLINIC_INFO.address[lang]}</span>
              </span>
              <a
                href={`mailto:${CLINIC_INFO.email}`}
                dir="ltr"
                className="inline-flex items-center gap-1.5 font-semibold text-[#0B2C52] hover:underline"
              >
                <Mail className="h-3.5 w-3.5 text-[#2F6F1A]" aria-hidden="true" />
                <span>{CLINIC_INFO.email}</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Detailed Specifications & Usage Protocol */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#E3EBE6] pt-12 lg:grid-cols-12">
          <div className="rounded-2xl border border-[#DCE5DF] bg-white p-6 sm:p-8 lg:col-span-6">
            <h2 className="font-display text-xl font-semibold text-[#0B2C52]">
              {lang === 'en' ? 'Specifications' : 'پروڈکٹ کی تفصیلات'}
            </h2>
            <dl className="mt-5 divide-y divide-[#E3EBE6]">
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

          <div className="rounded-2xl border border-[#DCE5DF] bg-white p-6 sm:p-8 lg:col-span-6">
            <h2 className="font-display text-xl font-semibold text-[#0B2C52]">
              {productKey === 'ointment' || productKey === 'capsule'
                ? lang === 'en'
                  ? 'Usage Guide'
                  : 'استعمال کا طریقہ'
                : lang === 'en'
                ? 'Supply & Export'
                : 'آرڈر اور سپلائی'}
            </h2>
            <ol className="mt-5 space-y-4">
              {product.usageSteps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F5F8F6] font-display text-xs font-bold text-[#2F6F1A] tabular-nums">
                    0{idx + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-[#425466]">{step[lang]}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Explore Other Products */}
        <div className="mt-14 border-t border-[#E3EBE6] pt-12">
          <h2 className="font-display text-xl font-semibold text-[#0B2C52]">
            {lang === 'en' ? 'Other Products' : 'دیگر پروڈکٹس دیکھیں'}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {relatedProducts.map((key) => {
              const rel = PRODUCTS_CATALOG[key];
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onSelectProductPage(key)}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#DCE5DF] bg-white text-start transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <div className="aspect-4/3 w-full overflow-hidden border-b border-[#E3EBE6] bg-[#F7FAF8]">
                    <ResilientImage
                      src={rel.primaryImage}
                      alt={rel.name[lang]}
                      className={`h-full w-full ${
                        key === 'salt' || key === 'pinenuts'
                          ? 'object-cover'
                          : 'object-contain p-2'
                      }`}
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs font-semibold text-[#2F6F1A]">
                      {rel.priceLabel[lang]}
                    </p>
                    <h3 className="mt-1 font-display text-base font-semibold text-[#0B2C52]">
                      {rel.name[lang]}
                    </h3>
                    <p className="mt-1 text-xs text-[#4A5D70]">{rel.packDetails[lang]}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
