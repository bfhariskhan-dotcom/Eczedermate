import { useEffect } from 'react';
import {
  CLINIC_INFO,
  FAQ_ITEMS,
  Language,
  PATIENT_TESTIMONIALS,
  PRODUCT_VIDEOS,
  PRODUCTS_CATALOG,
} from '../data/content';
import { BLOG_POSTS } from '../data/seoContent';
import {
  AppRoute,
  getRoutePath,
  ROUTE_PATHS,
  SITE_CANONICAL_ORIGIN,
} from './routes';
import { trackPageView, trackProductView } from './analytics';

interface SeoHeadManagerProps {
  route: AppRoute;
  lang: Language;
}

function upsertMetaTag(
  selector: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
): void {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLinkRel(rel: string, href: string, hreflang?: string): void {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]`;
  let link = document.querySelector<HTMLLinkElement>(selector);
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', rel);
    if (hreflang) {
      link.setAttribute('hreflang', hreflang);
    }
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function SeoHeadManager({ route, lang }: SeoHeadManagerProps) {
  useEffect(() => {
    const origin = SITE_CANONICAL_ORIGIN;
    const cleanPath = getRoutePath(route).split('#')[0] || '/';
    const canonicalUrl = `${origin}${cleanPath}`;
    const defaultOgImage = `${origin}/og-eczedermate.jpg`;

    document.documentElement.lang = lang === 'ur' ? 'ur' : 'en';

    let title = 'Psoriasis & Eczema Skin Care | Eczedermate® & Dorma-PF® Store';
    let description =
      'Official Psoriasis and Eczema Skin Care store by Dr. Mohammad Ajmal Khan. Order steroid-free Eczedermate Ointment (Rs. 2,000) & Dorma-PF Capsules (Rs. 2,500) COD.';
    let ogType = 'website';
    let robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
    let ogImage = defaultOgImage;

    const baseBusinessSchema = {
      '@type': 'MedicalBusiness',
      '@id': `${origin}/#clinic`,
      name: CLINIC_INFO.brandName,
      alternateName: 'ایگزیڈرمیٹ سکن کیئر اسٹور',
      url: origin,
      image: defaultOgImage,
      telephone: `+${CLINIC_INFO.callSecondaryRaw}`,
      email: CLINIC_INFO.email,
      priceRange: 'PKR 2,000 - PKR 4,500',
      founder: {
        '@type': 'Person',
        name: CLINIC_INFO.practitioner.en,
        jobTitle: 'Herbal Dermatology Specialist',
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Madni Colony, Street 14',
        addressLocality: 'Bahawalnagar',
        addressRegion: 'Punjab',
        postalCode: '62300',
        addressCountry: 'PK',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 29.9987,
        longitude: 73.2536,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          opens: '09:00',
          closes: '21:00',
        },
      ],
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: `+${CLINIC_INFO.whatsappPrimaryRaw}`,
          contactType: 'customer service',
          areaServed: 'PK',
          availableLanguage: ['English', 'Urdu'],
        },
        {
          '@type': 'ContactPoint',
          telephone: `+${CLINIC_INFO.callSecondaryRaw}`,
          contactType: 'sales',
          areaServed: 'PK',
          availableLanguage: ['English', 'Urdu'],
        },
      ],
      areaServed: {
        '@type': 'Country',
        name: 'Pakistan',
      },
    };

    const websiteSchema = {
      '@type': 'WebSite',
      '@id': `${origin}/#website`,
      name: CLINIC_INFO.brandName,
      url: origin,
      inLanguage: ['en-PK', 'ur-PK'],
      publisher: { '@id': `${origin}/#clinic` },
    };

    const reviewEntries = PATIENT_TESTIMONIALS.map((t) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: t.name.en },
      reviewBody: t.quote.en,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: '5',
        bestRating: '5',
      },
    }));

    const buildProductSchema = (key: 'ointment' | 'capsule') => {
      const p = PRODUCTS_CATALOG[key];
      const productPath = key === 'ointment' ? ROUTE_PATHS.ointment : ROUTE_PATHS.capsule;
      return {
        '@type': 'Product',
        name: p.name.en,
        sku: key === 'ointment' ? 'ECZ-OINT-50G' : 'DORMA-PF-CAP',
        mpn: key === 'ointment' ? 'ECZ-50G-PK' : 'DRMPF-PK',
        brand: {
          '@type': 'Brand',
          name: 'Eczedermate®',
        },
        category: 'Herbal Dermatology & Skin Medicine',
        description: p.description.en,
        image: [`${origin}/og-eczedermate.jpg`],
        url: `${origin}${productPath}`,
        offers: {
          '@type': 'Offer',
          url: `${origin}${productPath}`,
          priceCurrency: 'PKR',
          price: String(p.pricePkr),
          priceValidUntil: '2027-12-31',
          availability: 'https://schema.org/InStock',
          itemCondition: 'https://schema.org/NewCondition',
          seller: { '@id': `${origin}/#clinic` },
          shippingDetails: {
            '@type': 'OfferShippingDetails',
            shippingDestination: {
              '@type': 'DefinedRegion',
              addressCountry: 'PK',
            },
          },
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          reviewCount: String(PATIENT_TESTIMONIALS.length),
        },
        review: reviewEntries,
      };
    };

    const faqSchema = {
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((faq) => ({
        '@type': 'Question',
        name: faq.question[lang],
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer[lang],
        },
      })),
    };

    const videoSchemas = PRODUCT_VIDEOS.map((vid) => ({
      '@type': 'VideoObject',
      name: vid.title.en,
      description: vid.subtitle.en,
      contentUrl: vid.url,
      thumbnailUrl: `${origin}${vid.posterUrl}`,
      uploadDate: '2026-12-06T18:00:00+05:00',
    }));

    const buildBreadcrumb = (items: Array<{ name: string; path: string }>) => ({
      '@type': 'BreadcrumbList',
      itemListElement: items.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name,
        item: `${origin}${item.path}`,
      })),
    });

    const graphNodes: Record<string, unknown>[] = [websiteSchema, baseBusinessSchema];

    if (route.page === 'home') {
      title =
        lang === 'ur'
          ? 'سورائسس اور ایگزیما سکن کیئر | ایگزیڈرمیٹ® و ڈورما پی ایف® اسٹور'
          : 'Psoriasis & Eczema Skin Care | Eczedermate® & Dorma-PF® Store';
      description =
        lang === 'ur'
          ? 'ڈاکٹر محمد اجمل خان (بہاولنگر) کا آفیشل اسٹور: ایگزیڈرمیٹ آئنٹمنٹ (2,000 روپے) اور ڈورما پی ایف کپسول (2,500 روپے)۔ سورائسس و ایگزیما کا کیش آن ڈیلیوری علاج۔'
          : 'Official Psoriasis and Eczema Skin Care store by Dr. Mohammad Ajmal Khan. Order steroid-free Eczedermate Ointment (Rs. 2,000) & Dorma-PF Capsules (Rs. 2,500) COD.';
      graphNodes.push(
        {
          '@type': 'ItemList',
          name: 'Eczedermate Herbal Skin Care Medicines',
          itemListElement: [
            { '@type': 'ListItem', position: 1, item: buildProductSchema('ointment') },
            { '@type': 'ListItem', position: 2, item: buildProductSchema('capsule') },
          ],
        },
        faqSchema,
        ...videoSchemas
      );
    } else if (route.page === 'category') {
      title =
        lang === 'ur'
          ? 'جلدی امراض کی ہربل ادویات | ایگزیڈرمیٹ سکن کیئر اسٹور'
          : 'Herbal Skin Medicines Store | Ointment & Dorma-PF Capsules';
      description =
        'Compare steroid-free Eczedermate Advanced Skin Ointment (Rs. 2,000) and Dorma-PF Herbal Capsules (Rs. 2,500) for Psoriasis, Eczema, Tinea & Scabies.';
      graphNodes.push(
        buildBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Herbal Skin Medicines', path: ROUTE_PATHS.category },
        ]),
        {
          '@type': 'ItemList',
          name: 'Herbal Skin Care Medicines',
          itemListElement: [
            { '@type': 'ListItem', position: 1, item: buildProductSchema('ointment') },
            { '@type': 'ListItem', position: 2, item: buildProductSchema('capsule') },
          ],
        }
      );
    } else if (route.page === 'product') {
      const p = PRODUCTS_CATALOG[route.productKey];
      ogType = 'product';
      title =
        route.productKey === 'ointment'
          ? 'Eczedermate® Skin Ointment (Rs. 2,000) | Eczema & Fungal Cure'
          : 'Dorma-PF® Herbal Capsule (Rs. 2,500) | Psoriasis Blood Detox';
      description = `${p.description.en} Price: Rs. ${p.pricePkr.toLocaleString()}/- COD across Pakistan.`;
      const productSchema = buildProductSchema(route.productKey);
      graphNodes.push(
        buildBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Medicines', path: ROUTE_PATHS.category },
          { name: p.name.en, path: cleanPath },
        ]),
        productSchema,
        faqSchema
      );
      trackProductView(
        route.productKey === 'ointment' ? 'ECZ-OINT-50G' : 'DORMA-PF-CAP',
        p.name.en,
        p.pricePkr
      );
    } else if (route.page === 'conditions') {
      title = '5 Types of Psoriasis & 5 Types of Eczema | Herbal Treatment Guide';
      description =
        'Complete visual guide to all 5 Psoriasis types & 5 Eczema types treated with Dorma-PF Capsules (Rs. 2,500) & Eczedermate Ointment (Rs. 2,000).';
      graphNodes.push(
        buildBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Psoriasis & Eczema Guide', path: ROUTE_PATHS.conditions },
        ]),
        {
          '@type': 'MedicalWebPage',
          name: title,
          description,
          url: canonicalUrl,
          about: ['Psoriasis', 'Eczema', 'Dermatitis', 'Fungal Tinea', 'Scabies'],
        },
        faqSchema
      );
    } else if (route.page === 'blog') {
      title = 'Herbal Dermatology Guides & Skin Care Blog | Eczedermate®';
      description =
        'Read clinical herbal dermatology articles by Dr. Mohammad Ajmal Khan on Psoriasis 5 types, Eczema relief, blood purification, and steroid-free care.';
      graphNodes.push(
        buildBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Dermatology Guides', path: ROUTE_PATHS.blog },
        ]),
        {
          '@type': 'Blog',
          name: 'Eczedermate® Herbal Dermatology Blog',
          url: canonicalUrl,
        }
      );
    } else if (route.page === 'blog-post') {
      const article = BLOG_POSTS.find((a) => a.slug === route.slug) ?? BLOG_POSTS[0];
      ogType = 'article';
      title = article.metaTitle[lang];
      description = article.metaDescription[lang];
      ogImage = article.coverImage.startsWith('http')
        ? article.coverImage
        : `${origin}${article.coverImage}`;
      graphNodes.push(
        buildBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: ROUTE_PATHS.blog },
          { name: article.title.en, path: cleanPath },
        ]),
        {
          '@type': 'BlogPosting',
          headline: article.title.en,
          description: article.metaDescription.en,
          datePublished: article.publishedDate,
          dateModified: article.publishedDate,
          image: ogImage,
          author: {
            '@type': 'Person',
            name: CLINIC_INFO.practitioner.en,
          },
          publisher: { '@id': `${origin}/#clinic` },
          mainEntityOfPage: canonicalUrl,
        }
      );
    } else if (route.page === 'about') {
      title = 'Dr. Mohammad Ajmal Khan | Eczedermate® Herbal Skin Clinic';
      description =
        'Meet Dr. Mohammad Ajmal Khan in Bahawalnagar. Learn about steroid-free Eczedermate Ointment & Dorma-PF Capsules prepared for chronic Psoriasis & Eczema.';
      graphNodes.push(
        buildBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'About Dr. Ajmal Khan', path: ROUTE_PATHS.about },
        ])
      );
    } else if (route.page === 'location') {
      title = 'Bahawalnagar Skin Clinic | Madni Colony St 14 & COD Pakistan';
      description =
        'Visit Dr. Mohammad Ajmal Khan at Madni Colony Street 14, Bahawalnagar or order Eczedermate Ointment & Dorma-PF Capsules COD across Lahore, Karachi & Islamabad.';
      graphNodes.push(
        buildBreadcrumb([
          { name: 'Home', path: '/' },
          { name: 'Bahawalnagar Skin Clinic', path: ROUTE_PATHS.location },
        ])
      );
    } else if (route.page === 'not-found') {
      title = 'Page Not Found (404) | Eczedermate® Skin Care Store';
      description =
        'The requested page could not be found. Browse Eczedermate Skin Ointment, Dorma-PF Capsules, or Psoriasis & Eczema care guides.';
      robots = 'noindex, nofollow';
    }

    document.title = title;
    upsertMetaTag('meta[name="description"]', 'name', 'description', description);
    upsertMetaTag('meta[name="robots"]', 'name', 'robots', robots);
    upsertLinkRel('canonical', canonicalUrl);
    upsertLinkRel('alternate', canonicalUrl, 'en-PK');
    upsertLinkRel('alternate', canonicalUrl, 'ur-PK');
    upsertLinkRel('alternate', canonicalUrl, 'x-default');

    // OpenGraph updates
    upsertMetaTag('meta[property="og:type"]', 'property', 'og:type', ogType);
    upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImage);

    // Twitter updates
    upsertMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    upsertMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);

    // JSON-LD update
    let ldScript = document.getElementById('seo-structured-data') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'seo-structured-data';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graphNodes,
    });

    trackPageView(cleanPath, title);
  }, [route, lang]);

  return null;
}
