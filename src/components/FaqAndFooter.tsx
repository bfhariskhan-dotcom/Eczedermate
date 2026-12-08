import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import logoImg from '../assets/user_uploads/logo.jpg';
import {
  buildWhatsAppLink,
  CLINIC_INFO,
  FAQ_ITEMS,
  Language,
  ProductKey,
  PRODUCTS_CATALOG,
} from '../data/content';
import { trackConversionEvent } from '../seo/analytics';
import { AppRoute, ROUTE_PATHS } from '../seo/routes';
import { ResilientImage } from './ResilientImage';

interface FaqAndFooterProps {
  lang: Language;
  showFaq?: boolean;
  onNavigateRoute: (route: AppRoute) => void;
}

export function FaqAndFooter({
  lang,
  showFaq = true,
  onNavigateRoute,
}: FaqAndFooterProps) {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
  const isUrdu = lang === 'ur';

  return (
    <>
      {/* Concise FAQ Accordion */}
      {showFaq && (
        <section
          className="border-b border-[#DCE7F3] bg-gradient-to-b from-white via-[#F4F9FE] to-[#F2FAF4] py-14 lg:py-20"
          dir={isUrdu ? 'rtl' : 'ltr'}
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-xs font-semibold tracking-wide text-[#1D6FE8]">
                {lang === 'en' ? '07. Common Questions' : '07. عام سوالات و جوابات'}
              </p>
              <h2
                className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0A2540] sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                {lang === 'en' ? 'Frequently Asked Questions' : 'اکثر پوچھے جانے والے سوالات'}
              </h2>
            </div>

            <div className="mt-8 divide-y divide-[#DCE7F3] rounded-2xl border border-[#CFE0F2] bg-white shadow-xs">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-start transition-colors hover:bg-[#EFF6FD] sm:px-6"
                    >
                      <span className="font-display text-base font-semibold text-[#0B2C52]">
                        {item.question[lang]}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#4A5D70] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#1D6FE8]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#DCE7F3] bg-[#F7FBF8] px-5 py-4 text-sm leading-relaxed text-[#425466] sm:px-6">
                        {item.answer[lang]}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Pure White Footer for Eczedermate Skin Care Store with Crawlable SEO Internal Links */}
      <footer
        className="relative bg-white text-[#0A2540]"
        dir={isUrdu ? 'rtl' : 'ltr'}
      >
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-[#2F6F1A] via-[#1D6FE8] to-[#0B2C52]"
        />
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 border-b border-[#E3EBE6] pb-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <div className="flex items-center gap-4">
                <a
                  href={ROUTE_PATHS.home}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute({ page: 'home', sectionId: 'top' });
                  }}
                  className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#E3EBE6] bg-white p-1"
                >
                  <ResilientImage
                    src={logoImg}
                    alt="Eczedermate Skin Care Official Logo"
                    title="Eczedermate® Skin Care Store"
                    className="h-full w-full object-contain"
                  />
                </a>
                <div>
                  <p className="font-display text-xl font-bold tracking-tight text-[#0B2C52]">
                    {CLINIC_INFO.brandName}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#2F6F1A]">
                    {CLINIC_INFO.practitioner[lang]}
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#425466]">
                {CLINIC_INFO.address[lang]}
              </p>
            </div>

            <div className="md:col-span-2">
              <p className="text-xs font-semibold text-[#4A5D70]">
                {lang === 'en' ? 'Herbal Medicines' : 'جلدی ادویات'}
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a
                    href={ROUTE_PATHS.category}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateRoute({ page: 'category' });
                    }}
                    className="text-[#0B2C52] hover:text-[#2F6F1A] hover:underline"
                  >
                    {lang === 'en' ? 'All Skin Medicines' : 'تمام ادویات'}
                  </a>
                </li>
                {(Object.keys(PRODUCTS_CATALOG) as ProductKey[]).map((key) => {
                  const href =
                    key === 'ointment' ? ROUTE_PATHS.ointment : ROUTE_PATHS.capsule;
                  return (
                    <li key={key}>
                      <a
                        href={href}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigateRoute({ page: 'product', productKey: key });
                        }}
                        className="text-[#0B2C52] hover:text-[#2F6F1A] hover:underline"
                      >
                        {PRODUCTS_CATALOG[key].name[lang]}
                      </a>
                    </li>
                  );
                })}
                <li>
                  <a
                    href="/#order"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateRoute({ page: 'home', sectionId: 'order' });
                    }}
                    className="text-[#0B2C52] hover:text-[#2F6F1A] hover:underline"
                  >
                    {lang === 'en' ? 'Order COD Form' : 'آن لائن آرڈر'}
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold text-[#4A5D70]">
                {lang === 'en' ? 'Clinical Guides & Clinic' : 'کلینک اور علاج گائیڈز'}
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a
                    href={ROUTE_PATHS.conditions}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateRoute({ page: 'conditions' });
                    }}
                    className="text-[#0B2C52] hover:text-[#2F6F1A] hover:underline"
                  >
                    {lang === 'en'
                      ? 'Psoriasis & Eczema (5+5 Types)'
                      : 'سورائسس اور ایگزیما کی اقسام'}
                  </a>
                </li>
                <li>
                  <a
                    href={ROUTE_PATHS.blog}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateRoute({ page: 'blog' });
                    }}
                    className="text-[#0B2C52] hover:text-[#2F6F1A] hover:underline"
                  >
                    {lang === 'en'
                      ? 'Herbal Dermatology Blog'
                      : 'ہربل جلدی امراض بلاگ'}
                  </a>
                </li>
                <li>
                  <a
                    href={ROUTE_PATHS.about}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateRoute({ page: 'about' });
                    }}
                    className="text-[#0B2C52] hover:text-[#2F6F1A] hover:underline"
                  >
                    {lang === 'en'
                      ? 'About Dr. Ajmal Khan'
                      : 'ڈاکٹر اجمل خان کا تعارف'}
                  </a>
                </li>
                <li>
                  <a
                    href={ROUTE_PATHS.location}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateRoute({ page: 'location' });
                    }}
                    className="text-[#0B2C52] hover:text-[#2F6F1A] hover:underline"
                  >
                    {lang === 'en'
                      ? 'Bahawalnagar Clinic & COD'
                      : 'بہاولنگر کلینک اور ڈلیوری'}
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold text-[#4A5D70]">
                {lang === 'en' ? 'Clinic Contact & Consultation' : 'کلینک رابطہ و مشورہ'}
              </p>
              <div className="mt-3 space-y-2 text-sm tabular-nums">
                <p>
                  <span className="text-[#4A5D70]">
                    {lang === 'en' ? 'WhatsApp: ' : 'واٹس ایپ: '}
                  </span>
                  <a
                    href={buildWhatsAppLink(
                      'Assalam-o-Alaikum Dr. Mohammad Ajmal Khan, I want skin care consultation/order.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    onClick={() => trackConversionEvent('whatsapp_inquiry', 'Footer-0334')}
                    className="font-semibold text-[#2F6F1A] hover:underline"
                  >
                    {CLINIC_INFO.whatsappPrimaryDisplay}
                  </a>
                </p>
                <p>
                  <span className="text-[#4A5D70]">
                    {lang === 'en' ? 'Call & WhatsApp: ' : 'کال اور واٹس ایپ: '}
                  </span>
                  <a
                    href={CLINIC_INFO.callTelHref}
                    dir="ltr"
                    onClick={() => trackConversionEvent('phone_call_click', 'Footer-0312')}
                    className="font-semibold text-[#0B2C52] hover:underline"
                  >
                    {CLINIC_INFO.callSecondaryDisplay}
                  </a>
                </p>
                <p>
                  <span className="text-[#4A5D70]">
                    {lang === 'en' ? 'Email: ' : 'ای میل: '}
                  </span>
                  <a
                    href={`mailto:${CLINIC_INFO.email}`}
                    dir="ltr"
                    className="font-semibold text-[#0B2C52] hover:underline"
                  >
                    {CLINIC_INFO.email}
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-[#4A5D70] sm:flex-row">
            <p>
              © {new Date().getFullYear()} {CLINIC_INFO.brandName} · {CLINIC_INFO.practitioner.en}
            </p>
            <p>{CLINIC_INFO.tagline[lang]}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
