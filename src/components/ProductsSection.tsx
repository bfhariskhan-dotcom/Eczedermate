import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppLink,
  CLINIC_INFO,
  Language,
  ProductKey,
  PRODUCTS_CATALOG,
  UI_COPY,
} from '../data/content';
import { trackConversionEvent } from '../seo/analytics';
import { ROUTE_PATHS } from '../seo/routes';
import { ResilientImage } from './ResilientImage';

interface ProductsSectionProps {
  lang: Language;
  onOpenProductPage: (product: ProductKey) => void;
}

type ProductFilter = 'all' | 'ointment' | 'capsule';

export function ProductsSection({ lang, onOpenProductPage }: ProductsSectionProps) {
  const [activeTab, setActiveTab] = useState<ProductFilter>('all');
  const isUrdu = lang === 'ur';

  const visibleKeys: ProductKey[] =
    activeTab === 'all'
      ? ['ointment', 'capsule']
      : [activeTab];

  const dualTotal = CLINIC_INFO.ointmentPricePkr + CLINIC_INFO.capsulePricePkr;

  return (
    <section
      id="products"
      className="border-b border-[#DCE7F3] bg-gradient-to-b from-white via-[#F1F7FE] to-white py-14 lg:py-20"
      dir={isUrdu ? 'rtl' : 'ltr'}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Segmented Filter Tabs */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#DCE7F3] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#1D6FE8]">
              {lang === 'en' ? '01. Official Medicine Store' : '01. مستند جلدی ادویات'}
            </p>
            <h2
              className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0A2540] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              {UI_COPY.products.sectionTitle[lang]}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#425466] sm:text-base">
              {UI_COPY.products.sectionSubtitle[lang]}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter medicines"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-lg border border-[#C7DCF2] bg-[#EFF6FD] p-1 lg:self-auto"
          >
            {(['all', 'ointment', 'capsule'] as const).map((tabKey) => (
              <button
                key={tabKey}
                type="button"
                role="tab"
                aria-selected={activeTab === tabKey}
                onClick={() => setActiveTab(tabKey)}
                className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  activeTab === tabKey
                    ? 'bg-gradient-to-r from-[#0B2C52] to-[#1D6FE8] text-white shadow-xs'
                    : 'text-[#4A5D70] hover:text-[#0B2C52]'
                }`}
              >
                {UI_COPY.products.tabs[tabKey][lang]}
              </button>
            ))}
          </div>
        </div>

        {/* 2 Flagship Medicines Grid */}
        <div
          className={`mt-10 grid gap-8 ${
            visibleKeys.length > 1
              ? 'grid-cols-1 lg:grid-cols-2'
              : 'mx-auto max-w-2xl grid-cols-1'
          }`}
        >
          {visibleKeys.map((key, index) => {
            const product = PRODUCTS_CATALOG[key];
            const secondaryThumbs = product.gallery.slice(1, 5);
            const productHref =
              key === 'ointment' ? ROUTE_PATHS.ointment : ROUTE_PATHS.capsule;

            return (
              <motion.article
                key={key}
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#CFE0F2] bg-white shadow-xs transition-transform duration-200 hover:-translate-y-0.5"
              >
                <a
                  href={productHref}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenProductPage(key);
                  }}
                  aria-label={`Open ${product.name[lang]} page`}
                  title={product.name[lang]}
                  className="aspect-4/3 w-full overflow-hidden border-b border-[#DCE7F3] bg-gradient-to-br from-[#F4FAF6] to-[#EFF6FD] text-start"
                >
                  <ResilientImage
                    src={product.primaryImage}
                    alt={`${product.name.en} — ${product.priceLabel.en}`}
                    title={product.name[lang]}
                    className="h-full w-full object-contain p-3 transition-transform duration-300 hover:scale-[1.02]"
                    fallbackTitle={product.name[lang]}
                  />
                </a>

                {/* Preview Strip of Clinical & Botanical Photos */}
                <div className="grid grid-cols-4 gap-2 border-b border-[#E3EBE6] bg-[#FAFDFB] px-4 py-3">
                  {secondaryThumbs.map((thumb, tIdx) => (
                    <a
                      key={tIdx}
                      href={productHref}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenProductPage(key);
                      }}
                      title={thumb.label[lang]}
                      className="aspect-4/3 overflow-hidden rounded-lg border border-[#DCE5DF] bg-white transition-transform hover:scale-105"
                    >
                      <ResilientImage
                        src={thumb.src}
                        alt={thumb.alt}
                        title={thumb.label[lang]}
                        className="h-full w-full object-cover"
                      />
                    </a>
                  ))}
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A5D70]">
                      <span className="font-medium text-[#1D6FE8]">{product.code}</span>
                      <span className="font-semibold text-[#2F6F1A]">
                        {product.packDetails[lang]}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-baseline justify-between gap-3">
                      <h3 className="font-display text-xl font-semibold text-[#0B2C52] sm:text-2xl">
                        <a
                          href={productHref}
                          onClick={(e) => {
                            e.preventDefault();
                            onOpenProductPage(key);
                          }}
                          className="hover:text-[#2F6F1A] hover:underline"
                        >
                          {product.name[lang]}
                        </a>
                      </h3>
                      <span className="font-display text-2xl font-bold text-[#2F6F1A] tabular-nums">
                        {product.priceLabel[lang]}
                      </span>
                    </div>

                    <p className="mt-1 text-xs font-medium text-[#4A5D70]">
                      {product.subtitle[lang]}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#425466]">
                      {product.description[lang]}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-[#E3EBE6] pt-5">
                      {product.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-[#0A2540]"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#2F6F1A]"
                            aria-hidden="true"
                          />
                          <span>{item[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Open Full Medicine Page + Direct WhatsApp Order */}
                  <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#E3EBE6] pt-5">
                    <a
                      href={productHref}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenProductPage(key);
                      }}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#0B2C52] to-[#1D6FE8] px-4 py-2.5 text-sm font-semibold text-white transition-opacity duration-150 hover:opacity-95 whitespace-nowrap shrink-0"
                    >
                      <span>{product.ctaLabel[lang]}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <a
                      href={buildWhatsAppLink(product.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackConversionEvent(
                          'whatsapp_inquiry',
                          `ProductsCard-${key}`,
                          product.pricePkr
                        )
                      }
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#2F6F1A] to-[#23934B] px-4 py-2.5 text-sm font-semibold text-white transition-opacity duration-150 hover:opacity-95 whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>{UI_COPY.products.whatsappInquiry[lang]}</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Complete Inside + Outside Dual Therapy Highlight Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#C6DEC9] bg-gradient-to-r from-[#ECF9F0] via-white to-[#EFF6FD] p-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold text-[#1D6FE8]">
              {lang === 'en'
                ? 'Recommended Dual Course (Psoriasis · Eczema · Allergies)'
                : 'مکمل ڈوئل کورس (چنبل، ایگزیما اور دائمی الرجی کے لیے)'}
            </p>
            <h3 className="mt-1 font-display text-lg font-semibold text-[#0B2C52]">
              {lang === 'en'
                ? `Eczedermate® Ointment (Rs. 2,000) + Dorma-PF® Capsules (Rs. 2,500) = Rs. ${dualTotal.toLocaleString()}/-`
                : `ایگزیڈرمیٹ آئنٹمنٹ (2,000) + ڈورما پی ایف کپسول (2,500) = کل ${dualTotal.toLocaleString()}/- روپے`}
            </h3>
          </div>
          <a
            href={buildWhatsAppLink(
              `Assalam-o-Alaikum Dr. Mohammad Ajmal Khan, I want to order both medicines (Eczedermate Ointment Rs. 2,000/- + Dorma-PF Capsules Rs. 2,500/- = Rs. ${dualTotal.toLocaleString()}/- COD).`
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackConversionEvent('whatsapp_inquiry', 'DualCourse-Products', dualTotal)
            }
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#2F6F1A] to-[#23934B] px-5 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-95 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>
              {lang === 'en'
                ? 'Order Both Medicines on WhatsApp'
                : 'دونوں ادویات واٹس ایپ پر آرڈر کریں'}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
