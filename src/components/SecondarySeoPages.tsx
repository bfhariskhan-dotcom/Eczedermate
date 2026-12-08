import { ArrowRight, CheckCircle2, Mail, MapPin, MessageCircle, PhoneCall, ShieldCheck, Truck } from 'lucide-react';
import {
  buildWhatsAppLink,
  CLINIC_INFO,
  Language,
} from '../data/content';
import { ABOUT_CLINIC_CONTENT, LOCAL_CLINIC_SEO } from '../data/seoContent';
import { trackConversionEvent } from '../seo/analytics';
import { AppRoute, ROUTE_PATHS } from '../seo/routes';
import { Breadcrumbs } from './Breadcrumbs';
import { ResilientImage } from './ResilientImage';

interface SecondaryPageProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onNavigate: (route: AppRoute) => void;
}

export function AboutClinicPage({ lang, onChangeLang, onNavigate }: SecondaryPageProps) {
  const isUrdu = lang === 'ur';

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-[#EDF9F1] via-white to-[#EFF6FD]"
      dir={isUrdu ? 'rtl' : 'ltr'}
    >
      <Breadcrumbs
        lang={lang}
        items={[
          { label: lang === 'en' ? 'About Dr. Ajmal Khan' : 'ڈاکٹر محمد اجمل خان' },
        ]}
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DCE7F3] pb-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#1D6FE8]">
              {ABOUT_CLINIC_CONTENT.eyebrow[lang]}
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0A2540] sm:text-4xl">
              {ABOUT_CLINIC_CONTENT.title[lang]}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#425466] sm:text-base">
              {ABOUT_CLINIC_CONTENT.subtitle[lang]}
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
              className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-semibold ${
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
              className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-semibold ${
                lang === 'ur'
                  ? 'bg-gradient-to-r from-[#0B2C52] to-[#1D6FE8] text-white'
                  : 'text-[#4A5D70]'
              }`}
            >
              اردو
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="overflow-hidden rounded-2xl border border-[#CFE0F2] bg-white lg:col-span-6">
            <div className="aspect-4/3 w-full">
              <ResilientImage
                src={ABOUT_CLINIC_CONTENT.clinicImage}
                alt="Dr. Mohammad Ajmal Khan herbal skin medicine clinic formulation table"
                title="Eczedermate Herbal Clinic Laboratory"
                priority
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 lg:col-span-6">
            {ABOUT_CLINIC_CONTENT.pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[#C6DEC9] bg-white p-5 shadow-xs"
              >
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#2F6F1A]" aria-hidden="true" />
                  <div>
                    <h2 className="font-display text-lg font-semibold text-[#0B2C52]">
                      {pillar.title[lang]}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#425466]">
                      {pillar.body[lang]}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Consistent NAP & Cross-Links */}
        <div className="mt-12 grid grid-cols-1 gap-6 rounded-2xl border border-[#CFE0F2] bg-white p-6 shadow-xs sm:p-8 md:grid-cols-3">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#2F6F1A]" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold text-[#4A5D70]">
                {lang === 'en' ? 'Clinic Address' : 'کلینک کا پتہ'}
              </p>
              <p className="mt-1 text-sm font-semibold text-[#0B2C52]">
                {CLINIC_INFO.address[lang]}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-[#1D6FE8]" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold text-[#4A5D70]">
                {lang === 'en' ? 'WhatsApp & Call' : 'واٹس ایپ اور کال'}
              </p>
              <p className="mt-1 text-sm font-semibold text-[#0B2C52] tabular-nums" dir="ltr">
                WhatsApp: {CLINIC_INFO.whatsappPrimaryDisplay}
              </p>
              <p className="text-sm font-semibold text-[#0B2C52] tabular-nums" dir="ltr">
                Call: {CLINIC_INFO.callSecondaryDisplay}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0B2C52]" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold text-[#4A5D70]">
                {lang === 'en' ? 'Official Email' : 'آفیشل ای میل'}
              </p>
              <a
                href={`mailto:${CLINIC_INFO.email}`}
                dir="ltr"
                className="mt-1 inline-block text-sm font-semibold text-[#2F6F1A] hover:underline"
              >
                {CLINIC_INFO.email}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={ROUTE_PATHS.category}
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ page: 'category' });
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#0B2C52] to-[#1D6FE8] px-5 py-2.5 text-sm font-semibold text-white"
          >
            <span>{lang === 'en' ? 'View Both Herbal Medicines' : 'دونوں ادویات دیکھیں'}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={ROUTE_PATHS.location}
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ page: 'location' });
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#C6DEC9] bg-white px-5 py-2.5 text-sm font-semibold text-[#2F6F1A] hover:bg-[#ECF9F0]"
          >
            <span>{lang === 'en' ? 'Bahawalnagar Clinic & COD Areas' : 'بہاولنگر کلینک اور ڈلیوری شہر'}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function BahawalnagarClinicPage({ lang, onChangeLang, onNavigate }: SecondaryPageProps) {
  const isUrdu = lang === 'ur';

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-[#EFF6FD] via-white to-[#EDF9F1]"
      dir={isUrdu ? 'rtl' : 'ltr'}
    >
      <Breadcrumbs
        lang={lang}
        items={[
          { label: lang === 'en' ? 'Bahawalnagar Skin Clinic' : 'بہاولنگر سکن کلینک' },
        ]}
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DCE7F3] pb-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#2F6F1A]">
              {LOCAL_CLINIC_SEO.eyebrow[lang]}
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0A2540] sm:text-4xl">
              {LOCAL_CLINIC_SEO.title[lang]}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#425466] sm:text-base">
              {LOCAL_CLINIC_SEO.subtitle[lang]}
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
              className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-semibold ${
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
              className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-semibold ${
                lang === 'ur'
                  ? 'bg-gradient-to-r from-[#0B2C52] to-[#1D6FE8] text-white'
                  : 'text-[#4A5D70]'
              }`}
            >
              اردو
            </button>
          </div>
        </div>

        {/* NAP Card + Nationwide Delivery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-[#CFE0F2] bg-white p-6 shadow-xs sm:p-8 lg:col-span-5">
            <h2 className="font-display text-xl font-semibold text-[#0B2C52]">
              {CLINIC_INFO.brandName}
            </h2>
            <p className="mt-1 text-sm font-medium text-[#2F6F1A]">
              {CLINIC_INFO.practitioner[lang]}
            </p>

            <dl className="mt-5 space-y-4 border-t border-[#E3EBE6] pt-5 text-sm">
              <div>
                <dt className="text-xs font-semibold text-[#4A5D70]">
                  {lang === 'en' ? 'Clinic Address (NAP)' : 'کلینک کا مکمل پتہ'}
                </dt>
                <dd className="mt-1 font-medium text-[#0A2540]">
                  {CLINIC_INFO.address[lang]}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#4A5D70]">
                  {lang === 'en' ? 'Primary WhatsApp Orders' : 'مرکزی واٹس ایپ'}
                </dt>
                <dd className="mt-1 font-semibold text-[#2F6F1A]" dir="ltr">
                  {CLINIC_INFO.whatsappPrimaryDisplay}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#4A5D70]">
                  {lang === 'en' ? 'Direct Call & WhatsApp' : 'کال و واٹس ایپ'}
                </dt>
                <dd className="mt-1 font-semibold text-[#0B2C52]" dir="ltr">
                  {CLINIC_INFO.callSecondaryDisplay}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-[#4A5D70]">
                  {lang === 'en' ? 'Clinic Email' : 'ای میل'}
                </dt>
                <dd className="mt-1 font-medium text-[#0B2C52]" dir="ltr">
                  {CLINIC_INFO.email}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppLink(
                  'Assalam-o-Alaikum Dr. Mohammad Ajmal Khan, I want clinic directions / COD order from Bahawalnagar.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent('whatsapp_inquiry', 'Bahawalnagar-Clinic')}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#2F6F1A] px-4 py-2 text-xs font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'en' ? 'WhatsApp Clinic' : 'واٹس ایپ کلینک'}</span>
              </a>
              <a
                href={CLINIC_INFO.callTelHref}
                onClick={() => trackConversionEvent('phone_call_click', 'Bahawalnagar-Clinic')}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#0B2C52] px-4 py-2 text-xs font-semibold text-white"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'en' ? 'Call 0312-6433515' : 'کال کریں'}</span>
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-[#C6DEC9] bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1D6FE8]">
              <Truck className="h-4 w-4" aria-hidden="true" />
              <span>
                {lang === 'en'
                  ? 'Cash on Delivery Dispatch Cities Across Pakistan'
                  : 'پاکستان بھر میں کیش آن ڈیلیوری کی سہولت'}
              </span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[#0B2C52]">
              {lang === 'en'
                ? 'Fast Herbal Skin Medicine Delivery From Bahawalnagar'
                : 'بہاولنگر سے ملک بھر میں محفوظ پارسل سروس'}
            </h2>
            <p className="mt-2 text-sm text-[#425466]">
              {lang === 'en'
                ? 'Order Eczedermate® Ointment (Rs. 2,000/-) or Dorma-PF® Capsules (Rs. 2,500/-) with zero advance payment required.'
                : 'ایگزیڈرمیٹ آئنٹمنٹ (2,000 روپے) یا ڈورما پی ایف کپسول (2,500 روپے) بغیر پیشگی ادائیگی کے منگوائیں۔'}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {LOCAL_CLINIC_SEO.serviceCities.map((city, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 rounded-xl border border-[#DCE5DF] bg-[#FAFDFB] px-4 py-3 text-sm font-medium text-[#0B2C52]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2F6F1A]" aria-hidden="true" />
                  <span>{city[lang]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface NotFoundPageProps {
  lang: Language;
  attemptedPath: string;
  onNavigate: (route: AppRoute) => void;
}

export function NotFoundPage({ lang, attemptedPath, onNavigate }: NotFoundPageProps) {
  const isUrdu = lang === 'ur';
  return (
    <section
      className="flex min-h-[60vh] items-center justify-center bg-gradient-to-b from-[#EDF9F1] via-white to-[#EFF6FD] px-4 py-16"
      dir={isUrdu ? 'rtl' : 'ltr'}
    >
      <div className="max-w-xl rounded-2xl border border-[#CFE0F2] bg-white p-8 text-center shadow-xs">
        <p className="text-xs font-semibold text-[#1D6FE8]">404</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-[#0B2C52]">
          {lang === 'en' ? 'Page Not Found' : 'مطلوبہ صفحہ دستیاب نہیں ہے'}
        </h1>
        <p className="mt-3 text-sm text-[#425466]">
          {lang === 'en'
            ? `The requested URL (${attemptedPath}) does not exist. Explore our verified herbal skin medicines or Psoriasis & Eczema care guides below.`
            : `درخواست کردہ لنک (${attemptedPath}) موجود نہیں ہے۔ نیچے دیے گئے لنکس سے ہماری ادویات یا جلدی امراض کی رہنمائی دیکھیں۔`}
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ page: 'home' });
            }}
            className="inline-flex min-h-[42px] items-center rounded-lg bg-gradient-to-r from-[#2F6F1A] to-[#23934B] px-5 py-2 text-xs font-semibold text-white"
          >
            {lang === 'en' ? 'Back to Store Home' : 'ہوم پیج پر جائیں'}
          </a>
          <a
            href={ROUTE_PATHS.ointment}
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ page: 'product', productKey: 'ointment' });
            }}
            className="inline-flex min-h-[42px] items-center rounded-lg border border-[#C7DCF2] bg-white px-4 py-2 text-xs font-semibold text-[#0B2C52]"
          >
            {lang === 'en' ? 'Ointment (Rs. 2,000)' : 'آئنٹمنٹ دیکھیں'}
          </a>
          <a
            href={ROUTE_PATHS.capsule}
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ page: 'product', productKey: 'capsule' });
            }}
            className="inline-flex min-h-[42px] items-center rounded-lg border border-[#C7DCF2] bg-white px-4 py-2 text-xs font-semibold text-[#0B2C52]"
          >
            {lang === 'en' ? 'Dorma-PF® (Rs. 2,500)' : 'کپسول دیکھیں'}
          </a>
        </div>
      </div>
    </section>
  );
}
