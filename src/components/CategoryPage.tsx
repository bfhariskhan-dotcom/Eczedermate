import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppLink,
  CLINIC_INFO,
  Language,
  ProductKey,
  PRODUCTS_CATALOG,
} from '../data/content';
import { trackConversionEvent } from '../seo/analytics';
import { AppRoute, ROUTE_PATHS } from '../seo/routes';
import { Breadcrumbs } from './Breadcrumbs';
import { ResilientImage } from './ResilientImage';

interface CategoryPageProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onNavigate: (route: AppRoute) => void;
}

export function CategoryPage({ lang, onChangeLang, onNavigate }: CategoryPageProps) {
  const isUrdu = lang === 'ur';
  const productKeys: ProductKey[] = ['ointment', 'capsule'];
  const dualTotal = CLINIC_INFO.ointmentPricePkr + CLINIC_INFO.capsulePricePkr;

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-[#EDF9F1] via-white to-[#EFF6FD]"
      dir={isUrdu ? 'rtl' : 'ltr'}
    >
      <Breadcrumbs
        lang={lang}
        items={[
          {
            label: lang === 'en' ? 'Herbal Skin Medicines' : 'ہربل جلدی ادویات',
          },
        ]}
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DCE7F3] pb-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#1D6FE8]">
              {lang === 'en'
                ? 'Category Store · Steroid-Free Herbal Dermatology'
                : 'کیٹیگری اسٹور · سٹیرائڈ سے پاک ہربل جلدی علاج'}
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0A2540] sm:text-4xl">
              {lang === 'en'
                ? 'Herbal Skin Care Medicines by Dr. Mohammad Ajmal Khan'
                : 'ڈاکٹر محمد اجمل خان کی مستند ہربل جلدی ادویات'}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#425466] sm:text-base">
              {lang === 'en'
                ? 'Browse our two specialized skin medicines: Eczedermate® Advanced Skin Ointment (Rs. 2,000/-) for external relief and Dorma-PF® Herbal Capsules (Rs. 2,500/-) for internal blood detoxification in Psoriasis, Eczema, Vitiligo, Tinea & Scabies.'
                : 'ہماری دو مخصوص جلدی ادویات دیکھیں: بیرونی آرام کے لیے ایگزیڈرمیٹ آئنٹمنٹ (2,000 روپے) اور اندرونی خون کی صفائی کے لیے ڈورما پی ایف کپسول (2,500 روپے)۔'}
            </p>
          </div>

          <div
            role="group"
            aria-label="Language Selector"
            className="inline-flex items-center rounded-lg border border-[#DCE5DF] bg-white p-1"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                lang === 'en'
                  ? 'bg-gradient-to-r from-[#0B2C52] to-[#1D6FE8] text-white'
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
                  ? 'bg-gradient-to-r from-[#0B2C52] to-[#1D6FE8] text-white'
                  : 'text-[#4A5D70]'
              }`}
            >
              اردو
            </button>
          </div>
        </div>

        {/* Two Products Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {productKeys.map((key) => {
            const product = PRODUCTS_CATALOG[key];
            const productHref =
              key === 'ointment' ? ROUTE_PATHS.ointment : ROUTE_PATHS.capsule;

            return (
              <article
                key={key}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#CFE0F2] bg-white shadow-xs"
              >
                <a
                  href={productHref}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: 'product', productKey: key });
                  }}
                  title={product.name[lang]}
                  className="aspect-4/3 w-full overflow-hidden border-b border-[#DCE7F3] bg-gradient-to-br from-[#F4FAF6] to-[#EFF6FD]"
                >
                  <ResilientImage
                    src={product.primaryImage}
                    alt={`${product.name.en} — ${product.priceLabel.en}`}
                    title={product.name[lang]}
                    priority
                    className="h-full w-full object-contain p-4"
                  />
                </a>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h2 className="font-display text-2xl font-semibold text-[#0B2C52]">
                        <a
                          href={productHref}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate({ page: 'product', productKey: key });
                          }}
                          className="hover:text-[#2F6F1A] hover:underline"
                        >
                          {product.name[lang]}
                        </a>
                      </h2>
                      <span className="font-display text-2xl font-bold text-[#2F6F1A] tabular-nums">
                        {product.priceLabel[lang]}
                      </span>
                    </div>

                    <p className="mt-1 text-xs font-medium text-[#1D6FE8]">
                      {product.packDetails[lang]}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#425466]">
                      {product.description[lang]}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#E3EBE6] pt-4">
                      {product.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-sm text-[#0A2540]"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2F6F1A]" aria-hidden="true" />
                          <span>{item[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3 border-t border-[#E3EBE6] pt-5">
                    <a
                      href={productHref}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate({ page: 'product', productKey: key });
                      }}
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#0B2C52] to-[#1D6FE8] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-95"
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
                          `Category-${key}`,
                          product.pricePkr
                        )
                      }
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2F6F1A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#255A14]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>{lang === 'en' ? 'Order COD' : 'آرڈر کریں'}</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Side-by-Side Comparison + Internal Links */}
        <section className="mt-12 rounded-2xl border border-[#C6DEC9] bg-white p-6 shadow-xs sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-[#0B2C52]">
            {lang === 'en'
              ? 'Which Medicine Do You Need? (Ointment vs. Dorma-PF®)'
              : 'آپ کو کون سی دوا درکار ہے؟ (آئنٹمنٹ بمقابلہ ڈورما پی ایف)'}
          </h2>
          <p className="mt-2 text-sm text-[#425466]">
            {lang === 'en'
              ? `For simple fungal ringworm or acute itching, Eczedermate® Ointment (Rs. 2,000/-) works fast. For chronic Psoriasis (all 5 types), recurring Eczema (all 5 types), Vitiligo, or Urticaria, pair it with Dorma-PF® Capsules (Rs. 2,500/-) for complete Rs. ${dualTotal.toLocaleString()}/- Dual Therapy.`
              : `سادہ داد یا وقتی خارش کے لیے ایگزیڈرمیٹ آئنٹمنٹ (2,000 روپے) کافی ہے، جبکہ پرانے چنبل، ایگزیما، برص اور چھپاکی میں ڈورما پی ایف کپسول (2,500 روپے) کے ساتھ کل ${dualTotal.toLocaleString()}/- روپے کا مکمل کورس بہترین نتائج دیتا ہے۔`}
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={ROUTE_PATHS.conditions}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'conditions' });
              }}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#C7DCF2] bg-[#EFF6FD] px-4 py-2 text-xs font-semibold text-[#0B2C52] hover:bg-[#DCEBFA]"
            >
              <span>
                {lang === 'en'
                  ? 'Explore 5 Types of Psoriasis & 5 Types of Eczema'
                  : 'سورائسس اور ایگزیما کی 5،5 اقسام دیکھیں'}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={ROUTE_PATHS.blog}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'blog' });
              }}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#C6DEC9] bg-[#ECF9F0] px-4 py-2 text-xs font-semibold text-[#2F6F1A] hover:bg-[#DFF4E6]"
            >
              <span>
                {lang === 'en' ? 'Read Clinical Dermatology Guides' : 'جلدی امراض کے مضامین پڑھیں'}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
