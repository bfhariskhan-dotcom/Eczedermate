import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppLink,
  Language,
  ProductKey,
  PRODUCTS_CATALOG,
  UI_COPY,
} from '../data/content';
import { ResilientImage } from './ResilientImage';

interface ProductsSectionProps {
  lang: Language;
  onOpenProductPage: (product: ProductKey) => void;
}

type ProductFilter = 'all' | 'herbal' | 'salt' | 'pinenuts';

export function ProductsSection({ lang, onOpenProductPage }: ProductsSectionProps) {
  const [activeTab, setActiveTab] = useState<ProductFilter>('all');
  const isUrdu = lang === 'ur';

  const visibleKeys: ProductKey[] =
    activeTab === 'all'
      ? ['ointment', 'capsule', 'salt', 'pinenuts']
      : activeTab === 'herbal'
      ? ['ointment', 'capsule']
      : activeTab === 'salt'
      ? ['salt']
      : ['pinenuts'];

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
              {lang === 'en' ? '01. Product Catalogue' : '01. تمام پروڈکٹس کی تفصیلات'}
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
            aria-label="Filter product categories"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-lg border border-[#C7DCF2] bg-[#EFF6FD] p-1 lg:self-auto"
          >
            {(['all', 'herbal', 'salt', 'pinenuts'] as const).map((tabKey) => (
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

        {/* Product Showcase Grid */}
        <div
          className={`mt-10 grid gap-8 ${
            visibleKeys.length > 1
              ? 'grid-cols-1 lg:grid-cols-2'
              : 'mx-auto max-w-2xl grid-cols-1'
          }`}
        >
          {visibleKeys.map((key, index) => {
            const product = PRODUCTS_CATALOG[key];
            const isHerbalReal = key === 'ointment' || key === 'capsule';

            return (
              <motion.article
                key={key}
                layout
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.35,
                  delay: (index % 2) * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#CFE0F2] bg-white shadow-xs transition-transform duration-200 hover:-translate-y-0.5"
              >
                <button
                  type="button"
                  onClick={() => onOpenProductPage(key)}
                  aria-label={`Open ${product.name[lang]} page`}
                  className="aspect-4/3 w-full overflow-hidden border-b border-[#DCE7F3] bg-gradient-to-br from-[#F4FAF6] to-[#EFF6FD] text-start"
                >
                  <ResilientImage
                    src={product.primaryImage}
                    alt={product.name[lang]}
                    className={`h-full w-full transition-transform duration-300 hover:scale-[1.02] ${
                      isHerbalReal ? 'object-contain p-3' : 'object-cover'
                    }`}
                    fallbackTitle={product.name[lang]}
                  />
                </button>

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
                        {product.name[lang]}
                      </h3>
                      <span
                        className={
                          key === 'ointment'
                            ? 'font-display text-xl font-bold text-[#2F6F1A] tabular-nums'
                            : 'text-xs font-semibold text-[#0B2C52]'
                        }
                      >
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

                  {/* Open Full Product Page + Direct WhatsApp Inquiry */}
                  <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#E3EBE6] pt-5">
                    <button
                      type="button"
                      onClick={() => onOpenProductPage(key)}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#0B2C52] to-[#1D6FE8] px-4 py-2.5 text-sm font-semibold text-white transition-opacity duration-150 hover:opacity-95 whitespace-nowrap shrink-0"
                    >
                      <span>{product.ctaLabel[lang]}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <a
                      href={buildWhatsAppLink(product.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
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
      </div>
    </section>
  );
}
