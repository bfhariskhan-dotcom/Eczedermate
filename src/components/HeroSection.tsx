import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  PhoneCall,
} from 'lucide-react';
import {
  buildWhatsAppLink,
  CLINIC_INFO,
  HERO_BANNERS,
  Language,
  ProductKey,
  UI_COPY,
} from '../data/content';
import { trackConversionEvent } from '../seo/analytics';
import { ROUTE_PATHS } from '../seo/routes';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onOpenProductPage: (product: ProductKey) => void;
}

export function HeroSection({
  lang,
  onChangeLang,
  onOpenProductPage,
}: HeroSectionProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const isUrdu = lang === 'ur';

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_BANNERS.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused]);

  const currentBanner = HERO_BANNERS[slideIndex];
  const isHerbalRealPhoto =
    currentBanner.id === 'banner-ointment' ||
    currentBanner.id === 'banner-capsule';
  const targetHref =
    currentBanner.targetProduct === 'ointment'
      ? ROUTE_PATHS.ointment
      : ROUTE_PATHS.capsule;

  const handlePrev = () => {
    setSlideIndex((prev) => (prev - 1 + HERO_BANNERS.length) % HERO_BANNERS.length);
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % HERO_BANNERS.length);
  };

  return (
    <section
      id="top"
      className="border-b border-[#DCE7F3] bg-gradient-to-br from-[#EDF9F1] via-white to-[#EAF2FD]"
      dir={isUrdu ? 'rtl' : 'ltr'}
    >
      <div className="mx-auto max-w-6xl px-4 pt-6 pb-12 sm:px-6 lg:px-8 lg:pt-8 lg:pb-16">
        {/* Kicker & Language Switcher Row */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE7F3] pb-4">
          <p className="text-xs font-medium tracking-wide text-[#4A5D70]">
            {UI_COPY.hero.kicker[lang]}
          </p>

          <div
            role="group"
            aria-label="Language Selector"
            className="inline-flex items-center rounded-lg border border-[#DCE5DF] bg-white/80 p-1"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                lang === 'en'
                  ? 'bg-gradient-to-r from-[#0B2C52] to-[#1D6FE8] text-white shadow-xs'
                  : 'text-[#4A5D70] hover:text-[#0B2C52]'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('ur')}
              className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                lang === 'ur'
                  ? 'bg-gradient-to-r from-[#0B2C52] to-[#1D6FE8] text-white shadow-xs'
                  : 'text-[#4A5D70] hover:text-[#0B2C52]'
              }`}
            >
              اردو
            </button>
          </div>
        </div>

        {/* Clean Auto-Sliding Product Banner Carousel */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentBanner.id}
              initial={{ opacity: 0, x: isUrdu ? -14 : 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isUrdu ? 14 : -14 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12"
            >
              {/* Left Column: Clean Banner Copy & Actions */}
              <div className="flex flex-col justify-between py-2 lg:col-span-6">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#1D6FE8]">
                    {currentBanner.tag[lang]}
                  </p>

                  <h1
                    className="mt-3 font-display font-semibold tracking-tight text-[#0A2540]"
                    style={{
                      fontSize: 'clamp(2.1rem, 3.7vw, 3.25rem)',
                      lineHeight: isUrdu ? 1.38 : 1.12,
                      textWrap: 'balance',
                    }}
                  >
                    {currentBanner.title[lang]}
                  </h1>

                  <p className="mt-4 max-w-xl text-base leading-relaxed text-[#425466]">
                    {currentBanner.subtitle[lang]}
                  </p>

                  <p className="mt-5 text-sm font-semibold text-[#2F6F1A] tabular-nums">
                    {currentBanner.priceHighlight[lang]}
                  </p>
                </div>

                {/* Primary WhatsApp Inquiry + Open Product Page + Direct Call */}
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <a
                    href={buildWhatsAppLink(currentBanner.whatsappPrefill)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackConversionEvent('whatsapp_inquiry', `Hero-${currentBanner.id}`)
                    }
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#2F6F1A] to-[#23934B] px-5 py-3 text-sm font-semibold text-white transition-opacity duration-150 hover:opacity-95 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2C52]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{UI_COPY.hero.primaryCta[lang]}</span>
                  </a>

                  <a
                    href={targetHref}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenProductPage(currentBanner.targetProduct);
                    }}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#0B2C52] to-[#1D6FE8] px-5 py-3 text-sm font-semibold text-white transition-opacity duration-150 hover:opacity-95 whitespace-nowrap shrink-0"
                  >
                    <span>{UI_COPY.hero.secondaryPage[lang]}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href={CLINIC_INFO.callTelHref}
                    onClick={() => trackConversionEvent('phone_call_click', 'Hero-Call')}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#C7DCF2] bg-white px-5 py-3 text-sm font-semibold text-[#0B2C52] transition-colors duration-150 hover:bg-[#EFF6FD] tabular-nums whitespace-nowrap shrink-0"
                  >
                    <PhoneCall className="h-4 w-4 text-[#1D6FE8]" aria-hidden="true" />
                    <span dir="ltr">{UI_COPY.hero.secondaryCall[lang]}</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Real Medicine Packaging / Clinical Studio Photo */}
              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-[#C7DCF2] bg-white shadow-sm sm:min-h-[360px]">
                  <ResilientImage
                    src={currentBanner.imagePath}
                    alt={currentBanner.imageAlt}
                    title={currentBanner.title[lang]}
                    priority
                    className={`h-full w-full lg:h-full ${
                      isHerbalRealPhoto ? 'object-contain p-3' : 'object-cover'
                    }`}
                    fallbackTitle={currentBanner.title[lang]}
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071D38]/85 via-[#0B2C52]/30 to-transparent p-5 sm:p-6">
                    <p className="text-xs font-medium text-white/95">
                      {CLINIC_INFO.practitioner[lang]} · {CLINIC_INFO.address[lang]}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom Controls: Indicator Bars + Prev/Next Arrows at the Bottom */}
          <div className="mt-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2" role="tablist" aria-label="Banner slides">
              {HERO_BANNERS.map((banner, idx) => (
                <button
                  key={banner.id}
                  type="button"
                  role="tab"
                  aria-selected={slideIndex === idx}
                  aria-label={`Slide ${idx + 1}: ${banner.title[lang]}`}
                  onClick={() => setSlideIndex(idx)}
                  className="flex h-8 items-center px-1"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-200 ${
                      slideIndex === idx
                        ? 'w-8 bg-gradient-to-r from-[#2F6F1A] to-[#1D6FE8]'
                        : 'w-3 bg-[#C9DAEC] hover:bg-[#7BB0EC]'
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={lang === 'en' ? 'Previous banner' : 'پچھلا بینر'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#C7DCF2] bg-white text-[#0B2C52] transition-colors hover:bg-[#EFF6FD]"
              >
                {isUrdu ? (
                  <ChevronRight className="h-4 w-4" />
                ) : (
                  <ChevronLeft className="h-4 w-4" />
                )}
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={lang === 'en' ? 'Next banner' : 'اگلا بینر'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#C7DCF2] bg-white text-[#0B2C52] transition-colors hover:bg-[#EFF6FD]"
              >
                {isUrdu ? (
                  <ChevronLeft className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Summary Strip */}
        <div className="mt-8 grid grid-cols-2 divide-y divide-[#DCE7F3] rounded-xl border border-[#C7DCF2] bg-gradient-to-r from-white via-[#F6FBF7] to-[#EFF6FD] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {UI_COPY.hero.metrics.map((metric, index) => (
            <div key={index} className="p-4 sm:p-5">
              <p
                className={`text-xs font-semibold ${
                  index % 2 === 0 ? 'text-[#2F6F1A]' : 'text-[#1D6FE8]'
                }`}
              >
                {metric.label[lang]}
              </p>
              <p className="mt-1 font-display text-base font-semibold text-[#0B2C52] tabular-nums sm:text-lg">
                {metric.value[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
