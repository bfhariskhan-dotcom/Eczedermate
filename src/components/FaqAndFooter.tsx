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
  UI_COPY,
} from '../data/content';
import { ResilientImage } from './ResilientImage';

interface FaqAndFooterProps {
  lang: Language;
  showFaq?: boolean;
  onNavigateHome: (sectionId?: string) => void;
  onOpenProductPage: (product: ProductKey) => void;
}

export function FaqAndFooter({
  lang,
  showFaq = true,
  onNavigateHome,
  onOpenProductPage,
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

      {/* Pure White Footer matching the white logo canvas */}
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
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#E3EBE6] bg-white p-1">
                  <ResilientImage
                    src={logoImg}
                    alt="Eczedermate Official Logo"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <p className="font-display text-xl font-bold tracking-tight text-[#0B2C52]">
                    {CLINIC_INFO.brandName}®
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

            <div className="md:col-span-4">
              <p className="text-xs font-semibold text-[#4A5D70]">
                {lang === 'en' ? 'Product Pages & Navigation' : 'پروڈکٹ پیجز اور لنکس'}
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                {(Object.keys(PRODUCTS_CATALOG) as ProductKey[]).map((key) => (
                  <li key={key}>
                    <button
                      type="button"
                      onClick={() => onOpenProductPage(key)}
                      className="text-start text-[#0B2C52] hover:text-[#2F6F1A] hover:underline"
                    >
                      {PRODUCTS_CATALOG[key].name[lang]}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigateHome('order')}
                    className="text-start text-[#0B2C52] hover:text-[#2F6F1A] hover:underline"
                  >
                    {UI_COPY.nav.order[lang]}
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold text-[#4A5D70]">
                {lang === 'en' ? 'Direct Contact & Export Desk' : 'براہ راست رابطہ اور ایکسپورٹ'}
              </p>
              <div className="mt-3 space-y-2 text-sm tabular-nums">
                <p>
                  <span className="text-[#4A5D70]">
                    {lang === 'en' ? 'WhatsApp: ' : 'واٹس ایپ: '}
                  </span>
                  <a
                    href={buildWhatsAppLink(
                      'Assalam-o-Alaikum Dr. Mohammad Ajmal Khan, I want to inquire about your products.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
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
                    className="font-semibold text-[#0B2C52] hover:underline"
                  >
                    {CLINIC_INFO.callSecondaryDisplay}
                  </a>
                </p>
                <p>
                  <span className="text-[#4A5D70]">
                    {lang === 'en' ? 'Pine-Nuts Desk: ' : 'چلغوزہ ڈیسک: '}
                  </span>
                  <a
                    href={`https://wa.me/${CLINIC_INFO.pineNutLineRaw}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="font-semibold text-[#0B2C52] hover:underline"
                  >
                    {CLINIC_INFO.pineNutLineDisplay}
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
              © {new Date().getFullYear()} {CLINIC_INFO.brandName}® · {CLINIC_INFO.practitioner.en}
            </p>
            <p>{CLINIC_INFO.tagline[lang]}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
