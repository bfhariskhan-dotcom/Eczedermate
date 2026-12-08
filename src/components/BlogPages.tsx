import { ArrowLeft, ArrowRight, BookOpen, Calendar, Clock, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppLink,
  CLINIC_INFO,
  Language,
  PRODUCTS_CATALOG,
} from '../data/content';
import { BLOG_POSTS } from '../data/seoContent';
import { trackConversionEvent } from '../seo/analytics';
import { AppRoute, ROUTE_PATHS } from '../seo/routes';
import { Breadcrumbs } from './Breadcrumbs';
import { ResilientImage } from './ResilientImage';

interface BlogPagesProps {
  lang: Language;
  activeSlug?: string;
  onChangeLang: (lang: Language) => void;
  onNavigate: (route: AppRoute) => void;
}

export function BlogPages({
  lang,
  activeSlug,
  onChangeLang,
  onNavigate,
}: BlogPagesProps) {
  const isUrdu = lang === 'ur';
  const activeArticle = activeSlug
    ? BLOG_POSTS.find((a) => a.slug === activeSlug)
    : undefined;

  if (activeArticle) {
    const recommended = PRODUCTS_CATALOG[activeArticle.recommendedProduct];
    const recommendedHref =
      activeArticle.recommendedProduct === 'ointment'
        ? ROUTE_PATHS.ointment
        : ROUTE_PATHS.capsule;

    return (
      <div
        className="min-h-screen bg-gradient-to-b from-[#F4FAF6] via-white to-[#EFF6FD]"
        dir={isUrdu ? 'rtl' : 'ltr'}
      >
        <Breadcrumbs
          lang={lang}
          items={[
            {
              label: lang === 'en' ? 'Dermatology Blog' : 'جلدی امراض بلاگ',
              route: { page: 'blog' },
            },
            { label: activeArticle.category[lang] },
          ]}
          onNavigate={onNavigate}
        />

        <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <a
              href={ROUTE_PATHS.blog}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'blog' });
              }}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B2C52] hover:text-[#2F6F1A] hover:underline"
            >
              {isUrdu ? (
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{lang === 'en' ? 'All Clinical Guides' : 'تمام مضامین دیکھیں'}</span>
            </a>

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

          <p className="text-xs font-semibold text-[#1D6FE8]">
            {activeArticle.category[lang]}
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0A2540] sm:text-4xl">
            {activeArticle.title[lang]}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-4 border-b border-[#DCE7F3] pb-5 text-xs text-[#4A5D70]">
            <span className="font-semibold text-[#0B2C52]">
              {CLINIC_INFO.practitioner[lang]}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {activeArticle.publishedDate}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {activeArticle.readTime[lang]}
            </span>
          </div>

          <div className="mt-6 aspect-16/9 w-full overflow-hidden rounded-2xl border border-[#CFE0F2] bg-white shadow-xs">
            <ResilientImage
              src={activeArticle.coverImage}
              alt={activeArticle.coverAlt}
              title={activeArticle.title[lang]}
              priority
              className="h-full w-full object-cover"
            />
          </div>

          <p className="mt-6 rounded-xl border border-[#C6DEC9] bg-[#F5FBF6] p-5 text-sm font-medium leading-relaxed text-[#0B2C52] sm:text-base">
            {activeArticle.excerpt[lang]}
          </p>

          <div className="mt-8 space-y-8">
            {activeArticle.sections.map((section, idx) => (
              <section key={idx} className="space-y-2.5">
                <h2 className="font-display text-xl font-semibold text-[#0B2C52] sm:text-2xl">
                  {section.heading[lang]}
                </h2>
                <p className="text-sm leading-relaxed text-[#425466] sm:text-base">
                  {section.body[lang]}
                </p>
              </section>
            ))}
          </div>

          {/* Contextual Recommended Medicine CTA */}
          <div className="mt-10 rounded-2xl border border-[#CFE0F2] bg-white p-6 shadow-xs sm:p-8">
            <p className="text-xs font-semibold text-[#2F6F1A]">
              {lang === 'en' ? 'Recommended Clinical Medicine' : 'تجویز کردہ ہربل دوا'}
            </p>
            <div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#0B2C52]">
                  {recommended.name[lang]} — {recommended.priceLabel[lang]}
                </h3>
                <p className="mt-1 text-xs text-[#425466]">{recommended.subtitle[lang]}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={recommendedHref}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({
                      page: 'product',
                      productKey: activeArticle.recommendedProduct,
                    });
                  }}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#0B2C52] to-[#1D6FE8] px-4 py-2 text-xs font-semibold text-white hover:opacity-95"
                >
                  <span>{recommended.ctaLabel[lang]}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={buildWhatsAppLink(recommended.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackConversionEvent(
                      'whatsapp_inquiry',
                      `Blog-${activeArticle.slug}`,
                      recommended.pricePkr
                    )
                  }
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#2F6F1A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#255A14]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Consult on WhatsApp' : 'واٹس ایپ مشورہ'}</span>
                </a>
              </div>
            </div>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-[#EDF9F1] via-white to-[#EFF6FD]"
      dir={isUrdu ? 'rtl' : 'ltr'}
    >
      <Breadcrumbs
        lang={lang}
        items={[
          {
            label: lang === 'en' ? 'Herbal Dermatology Guides' : 'جلدی امراض گائیڈز',
          },
        ]}
        onNavigate={onNavigate}
      />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DCE7F3] pb-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#2F6F1A]">
              {lang === 'en'
                ? 'Patient Education & Dermatology Guides'
                : 'مریضوں کی آگاہی اور ہربل علاج گائیڈز'}
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0A2540] sm:text-4xl">
              {lang === 'en'
                ? 'Herbal Skin Care Blog & Clinical Articles'
                : 'ہربل جلدی امراض بلاگ اور رہنما مضامین'}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#425466] sm:text-base">
              {lang === 'en'
                ? 'Evidence-grounded herbal dermatology guides by Dr. Mohammad Ajmal Khan covering Psoriasis subtypes, Eczema care, Dorma-PF® blood detoxification, and steroid-free healing.'
                : 'ڈاکٹر محمد اجمل خان کے تحریر کردہ مضامین جن میں سورائسس کی اقسام، ایگزیما کی دیکھ بھال، ڈورما پی ایف سے خون کی صفائی اور سٹیرائڈ سے پاک علاج کی مکمل تفصیل موجود ہے۔'}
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

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {BLOG_POSTS.map((post) => {
            const postHref = `${ROUTE_PATHS.blog}/${post.slug}`;
            return (
              <article
                key={post.slug}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#CFE0F2] bg-white shadow-xs transition-transform duration-200 hover:-translate-y-0.5"
              >
                <a
                  href={postHref}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: 'blog-post', slug: post.slug });
                  }}
                  className="aspect-16/9 w-full overflow-hidden border-b border-[#DCE7F3] bg-[#F5F8F6]"
                >
                  <ResilientImage
                    src={post.coverImage}
                    alt={post.coverAlt}
                    title={post.title[lang]}
                    className="h-full w-full object-cover"
                  />
                </a>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#4A5D70]">
                      <span className="font-semibold text-[#1D6FE8]">
                        {post.category[lang]}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        {post.readTime[lang]}
                      </span>
                    </div>
                    <h2 className="mt-2 font-display text-xl font-semibold text-[#0B2C52]">
                      <a
                        href={postHref}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate({ page: 'blog-post', slug: post.slug });
                        }}
                        className="hover:text-[#2F6F1A] hover:underline"
                      >
                        {post.title[lang]}
                      </a>
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#425466]">
                      {post.excerpt[lang]}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#E3EBE6] pt-4">
                    <a
                      href={postHref}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate({ page: 'blog-post', slug: post.slug });
                      }}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#2F6F1A] hover:underline"
                    >
                      <span>{lang === 'en' ? 'Read Full Guide' : 'مکمل مضمون پڑھیں'}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
