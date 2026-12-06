import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  Language,
  REGIMEN_STEPS,
  SKIN_CONDITIONS,
  SkinConditionItem,
  UI_COPY,
} from '../data/content';

interface ConditionsAndRegimenProps {
  lang: Language;
  onOrderForCondition: (conditionId: string, includeCapsules: boolean) => void;
}

type CategoryFilter = 'all' | 'chronic' | 'infectious' | 'allergic';

export function ConditionsAndRegimen({
  lang,
  onOrderForCondition,
}: ConditionsAndRegimenProps) {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [selectedConditionId, setSelectedConditionId] = useState<string>('psoriasis');
  const isUrdu = lang === 'ur';

  const filteredConditions =
    filter === 'all'
      ? SKIN_CONDITIONS
      : SKIN_CONDITIONS.filter((c) => c.category === filter);

  const activeCondition: SkinConditionItem =
    SKIN_CONDITIONS.find((c) => c.id === selectedConditionId) ?? SKIN_CONDITIONS[0];

  return (
    <>
      {/* Section 3: Targeted Skin Conditions Explorer */}
      <section
        id="conditions"
        className="border-b border-[#DCE7F3] bg-gradient-to-b from-[#EFF6FD] via-white to-[#F2FAF4] py-14 lg:py-20"
        dir={isUrdu ? 'rtl' : 'ltr'}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[#DCE7F3] pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#1D6FE8]">
                {lang === 'en' ? '03. Targeted Skin Care' : '03. جلدی امراض کا علاج'}
              </p>
              <h2
                className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0A2540] sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                {UI_COPY.conditions.title[lang]}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#425466] sm:text-base">
                {UI_COPY.conditions.subtitle[lang]}
              </p>
            </div>

            {/* Category Filter Buttons */}
            <div
              role="tablist"
              aria-label="Filter skin conditions"
              className="inline-flex flex-wrap items-center gap-1 self-start rounded-lg border border-[#C7DCF2] bg-white p-1 lg:self-auto"
            >
              {(['all', 'chronic', 'infectious', 'allergic'] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={filter === key}
                  onClick={() => {
                    setFilter(key);
                    const nextList =
                      key === 'all'
                        ? SKIN_CONDITIONS
                        : SKIN_CONDITIONS.filter((item) => item.category === key);
                    if (nextList.length > 0 && !nextList.some((c) => c.id === selectedConditionId)) {
                      setSelectedConditionId(nextList[0].id);
                    }
                  }}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    filter === key
                      ? 'bg-gradient-to-r from-[#0B2C52] to-[#1D6FE8] text-white shadow-xs'
                      : 'text-[#4A5D70] hover:text-[#0B2C52]'
                  }`}
                >
                  {UI_COPY.conditions.filters[key][lang]}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Condition Selector Grid */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
              {filteredConditions.map((condition) => {
                const isSelected = condition.id === activeCondition.id;
                return (
                  <button
                    key={condition.id}
                    type="button"
                    onClick={() => setSelectedConditionId(condition.id)}
                    className={`flex min-h-[72px] items-center justify-between gap-3 rounded-xl border p-4 text-start transition-all duration-150 ${
                      isSelected
                        ? 'border-[#2F6F1A] bg-gradient-to-r from-[#ECF9F0] to-[#EFF6FD] shadow-xs'
                        : 'border-[#DCE5DF] bg-white hover:border-[#7BB0EC]'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="font-display text-base font-semibold text-[#0B2C52]">
                        {lang === 'en' ? condition.nameEn : condition.nameUr}
                      </p>
                      <p className="mt-0.5 text-xs text-[#4A5D70]">
                        {lang === 'en' ? condition.nameUr : condition.nameEn}
                      </p>
                    </div>
                    <CheckCircle2
                      className={`h-5 w-5 shrink-0 transition-colors ${
                        isSelected ? 'text-[#2F6F1A]' : 'text-[#C8D6CD]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Condition Guidance Panel */}
            <motion.div
              key={activeCondition.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-2xl border border-[#C7DCF2] bg-gradient-to-br from-white via-[#F6FBF7] to-[#EFF6FD] p-6 sm:p-8 lg:col-span-5"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#1D6FE8]">
                  <span>
                    {activeCondition.recommendedBoth
                      ? lang === 'en'
                        ? 'Recommended: Ointment + Dorma-PF® Capsules'
                        : 'تجویز کردہ: آئنٹمنٹ + ڈورما پی ایف کپسول'
                      : lang === 'en'
                      ? 'Recommended: Eczedermate® Ointment'
                      : 'تجویز کردہ: ایگزیڈرمیٹ آئنٹمنٹ'}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-semibold text-[#0B2C52]">
                  {lang === 'en' ? activeCondition.nameEn : activeCondition.nameUr}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#2F6F1A]">
                  {lang === 'en' ? activeCondition.nameUr : activeCondition.nameEn}
                </p>

                <div className="mt-5 space-y-4 border-t border-[#DCE7F3] pt-5">
                  <div>
                    <p className="text-xs font-semibold text-[#4A5D70]">
                      {lang === 'en' ? 'Symptom Overview' : 'علامات کا تعارف'}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#0A2540]">
                      {lang === 'en' ? activeCondition.summaryEn : activeCondition.summaryUr}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-[#4A5D70]">
                      {lang === 'en' ? 'Herbal Care Guidance' : 'ہربل طریقہ علاج'}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#425466]">
                      {lang === 'en' ? activeCondition.protocolEn : activeCondition.protocolUr}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 border-t border-[#DCE7F3] pt-5">
                <button
                  type="button"
                  onClick={() =>
                    onOrderForCondition(activeCondition.id, activeCondition.recommendedBoth)
                  }
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#2F6F1A] to-[#23934B] px-5 py-2.5 text-sm font-semibold text-white transition-opacity duration-150 hover:opacity-95"
                >
                  <span>
                    {lang === 'en'
                      ? `Order Care for ${activeCondition.nameEn}`
                      : `${activeCondition.nameUr} کے لیے آرڈر کریں`}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 4: 4-Step Daily Recovery Protocol */}
      <section
        id="regimen"
        className="border-b border-[#DCE7F3] bg-gradient-to-br from-[#ECF9F0] via-white to-[#EAF2FD] py-14 lg:py-20"
        dir={isUrdu ? 'rtl' : 'ltr'}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#2F6F1A]">
              {lang === 'en' ? '04. Daily Care Protocol' : '04. روزانہ استعمال کا طریقہ'}
            </p>
            <h2
              className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0A2540] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              {UI_COPY.regimen.title[lang]}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#425466] sm:text-base">
              {UI_COPY.regimen.subtitle[lang]}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {REGIMEN_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`flex flex-col justify-between rounded-2xl border p-6 ${
                  idx % 2 === 0
                    ? 'border-[#C6DEC9] bg-gradient-to-b from-white to-[#F2FAF4]'
                    : 'border-[#C7DCF2] bg-gradient-to-b from-white to-[#EFF6FD]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-[#DCE7F3] pb-4">
                    <span
                      className={`font-display text-2xl font-bold tabular-nums ${
                        idx % 2 === 0 ? 'text-[#2F6F1A]' : 'text-[#1D6FE8]'
                      }`}
                    >
                      {step.number}
                    </span>
                    <span className="text-xs font-medium text-[#4A5D70]">
                      {step.timing[lang]}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-semibold text-[#0B2C52]">
                    {step.title[lang]}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#425466]">
                    {step.description[lang]}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
