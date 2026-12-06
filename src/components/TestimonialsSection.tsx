import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Language, PATIENT_TESTIMONIALS, UI_COPY } from '../data/content';

interface TestimonialsSectionProps {
  lang: Language;
}

export function TestimonialsSection({ lang }: TestimonialsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const isUrdu = lang === 'ur';

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PATIENT_TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const current = PATIENT_TESTIMONIALS[activeIndex];
  const nextIndex = (activeIndex + 1) % PATIENT_TESTIMONIALS.length;
  const secondary = PATIENT_TESTIMONIALS[nextIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + PATIENT_TESTIMONIALS.length) % PATIENT_TESTIMONIALS.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % PATIENT_TESTIMONIALS.length);
  };

  return (
    <section
      id="testimonials"
      className="border-b border-[#DCE7F3] bg-gradient-to-r from-[#EFF6FD] via-white to-[#ECF9F0] py-14 lg:py-20"
      dir={isUrdu ? 'rtl' : 'ltr'}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#DCE7F3] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#1D6FE8]">
              {lang === 'en' ? '05. Verified Recovery Stories' : '05. مریضوں کے تاثرات'}
            </p>
            <h2
              className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0A2540] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              {UI_COPY.testimonials.title[lang]}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#425466] sm:text-base">
              {UI_COPY.testimonials.subtitle[lang]}
            </p>
          </div>

          {/* Slide Navigation Controls */}
          <div className="flex items-center gap-3 self-start lg:self-auto">
            <span className="text-xs font-semibold text-[#4A5D70] tabular-nums">
              0{activeIndex + 1} / 0{PATIENT_TESTIMONIALS.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={lang === 'en' ? 'Previous testimonial' : 'پچھلا تجربہ'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#C7DCF2] bg-white text-[#0B2C52] transition-colors hover:bg-[#EFF6FD]"
              >
                {isUrdu ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={lang === 'en' ? 'Next testimonial' : 'اگلا تجربہ'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#C7DCF2] bg-white text-[#0B2C52] transition-colors hover:bg-[#EFF6FD]"
              >
                {isUrdu ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Sliding 2-Card Testimonial Carousel */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="mt-10"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-2"
            >
              {[current, secondary].map((item, idx) => (
                <article
                  key={item.id}
                  className={`flex flex-col justify-between rounded-2xl border border-[#CFE0F2] bg-white p-6 shadow-xs sm:p-8 ${
                    idx === 1 ? 'hidden lg:flex' : 'flex'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 border-b border-[#E3EBE6] pb-4">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A5D70]">
                        <span className="font-semibold text-[#2F6F1A]">
                          {item.condition[lang]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.duration[lang]}</span>
                      </div>
                      <Quote className="h-5 w-5 shrink-0 text-[#1D6FE8]/45" aria-hidden="true" />
                    </div>

                    <blockquote className="mt-5 text-sm leading-relaxed text-[#0A2540] sm:text-base">
                      “{item.quote[lang]}”
                    </blockquote>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#E3EBE6] pt-4">
                    <div>
                      <p className="font-display text-base font-semibold text-[#0B2C52]">
                        {item.name[lang]}
                      </p>
                      <p className="text-xs text-[#4A5D70]">{item.city[lang]}</p>
                    </div>
                    <p className="text-xs font-semibold text-[#1D6FE8]">
                      {item.productUsed[lang]}
                    </p>
                  </div>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Direct Slide Selector Tabs */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {PATIENT_TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                  idx === activeIndex
                    ? 'bg-gradient-to-r from-[#0B2C52] to-[#1D6FE8] text-white'
                    : 'border border-[#C7DCF2] bg-white text-[#4A5D70] hover:bg-[#EFF6FD] hover:text-[#0B2C52]'
                }`}
              >
                {item.name[lang]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
