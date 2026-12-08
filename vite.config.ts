import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const CANONICAL_ORIGIN = 'https://www.psoriasisandeczemaskincare.site';

interface StaticRouteMeta {
  routePath: string;
  title: string;
  description: string;
  robots?: string;
}

const STATIC_ROUTE_PAGES: StaticRouteMeta[] = [
  {
    routePath: '/category/herbal-skin-medicines',
    title: 'Herbal Skin Medicines Store | Psoriasis & Eczema Care',
    description:
      'Compare steroid-free Eczedermate Advanced Skin Ointment (Rs. 2,000) and Dorma-PF Herbal Capsules (Rs. 2,500) for Psoriasis, Eczema, Tinea & Scabies.',
  },
  {
    routePath: '/products/eczedermate-skin-ointment',
    title: 'Eczedermate® Skin Ointment (Rs. 2,000) | Eczema & Psoriasis Care',
    description:
      'Steroid-free herbal topical medicine (50g Jar, Rs. 2,000/- COD) for Eczema, Psoriasis, Tinea Ringworm, Pruritus Scabies & Dermatitis by Dr. Ajmal Khan.',
  },
  {
    routePath: '/products/dorma-pf-herbal-capsule',
    title: 'Dorma-PF® Herbal Capsule (Rs. 2,500) | Psoriasis Blood Detox',
    description:
      'Oral herbal blood detox & immune balance capsules (Rs. 2,500/- COD) for all 5 types of Psoriasis, Eczema, Vitiligo, Pemphigus & Urticaria.',
  },
  {
    routePath: '/conditions/psoriasis-and-eczema',
    title: '5 Types of Psoriasis & 5 Types of Eczema | Herbal Treatment Guide',
    description:
      'Complete clinical guide to Plaque, Guttate, Inverse, Pustular & Erythrodermic Psoriasis plus 5 Eczema subtypes treated naturally without steroids.',
  },
  {
    routePath: '/blog',
    title: 'Psoriasis & Eczema Dermatology Blog | Herbal Care Guides',
    description:
      'Read herbal dermatology articles by Dr. Mohammad Ajmal Khan covering Psoriasis 5 types, Eczema care, Dorma-PF capsules with milk, and steroid-free healing.',
  },
  {
    routePath: '/blog/5-types-of-psoriasis-herbal-treatment-pakistan',
    title: '5 Types of Psoriasis Herbal Treatment Pakistan | Eczedermate',
    description:
      'Learn Plaque, Guttate, Inverse, Pustular & Erythrodermic Psoriasis symptoms and why Dorma-PF Capsules (Rs. 2,500) + Eczedermate Ointment heal from inside out.',
  },
  {
    routePath: '/blog/5-types-of-eczema-steroid-free-relief',
    title: '5 Types of Eczema Steroid-Free Care | Eczedermate Store',
    description:
      'Understand Atopic, Contact, Dyshidrotic, Nummular & Seborrheic Eczema. Steroid-free herbal treatment with Eczedermate Ointment & Dorma-PF Capsules.',
  },
  {
    routePath: '/blog/dorma-pf-capsule-blood-purification-guide',
    title: 'Dorma-PF Herbal Capsule Usage & Blood Detox Guide | Rs. 2,500',
    description:
      'How oral Dorma-PF Herbal Capsules purify blood toxins, balance T-Helper immune cells, and treat Psoriasis, Eczema, Vitiligo & Urticaria when taken with milk.',
  },
  {
    routePath: '/blog/herbal-vs-steroid-creams-skin-care',
    title: 'Steroid-Free Herbal Skin Care vs Chemical Creams | Eczedermate',
    description:
      'Avoid steroid rebound rashes and skin thinning. Discover how Dr. Ajmal Khan’s herbal Eczedermate Ointment restores barrier health safely.',
  },
  {
    routePath: '/about-dr-ajmal-khan',
    title: 'Dr. Mohammad Ajmal Khan | Psoriasis & Eczema Herbal Clinic',
    description:
      'Meet Dr. Mohammad Ajmal Khan in Bahawalnagar. Learn about steroid-free Eczedermate Ointment & Dorma-PF Capsules prepared for chronic Psoriasis & Eczema.',
  },
  {
    routePath: '/bahawalnagar-skin-clinic',
    title: 'Bahawalnagar Skin Clinic | Madni Colony St 14 & COD Pakistan',
    description:
      'Visit Dr. Mohammad Ajmal Khan at Madni Colony Street 14, Bahawalnagar or order Eczedermate Ointment & Dorma-PF Capsules COD across Pakistan.',
  },
  {
    routePath: '/404',
    title: 'Page Not Found (404) | Psoriasis & Eczema Skin Care',
    description:
      'The requested page could not be found. Browse Eczedermate Skin Ointment, Dorma-PF Capsules, or Psoriasis & Eczema care guides.',
    robots: 'noindex, nofollow',
  },
];

function escapeHtmlAttr(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ AND pre-generates SEO route HTML snapshots
      // so every clean URL returns 200 OK with route-specific canonical, title,
      // description, and OG tags immediately before JS hydration.
      {
        name: 'copy-assets-and-static-seo-routes',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const distIndexPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(distIndexPath)) {
            return;
          }
          const baseHtml = fs.readFileSync(distIndexPath, 'utf-8');

          for (const page of STATIC_ROUTE_PAGES) {
            const canonicalUrl = `${CANONICAL_ORIGIN}${page.routePath === '/404' ? '/' : page.routePath}`;
            const escapedTitle = escapeHtmlAttr(page.title);
            const escapedDesc = escapeHtmlAttr(page.description);
            const robotsVal =
              page.robots ??
              'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

            let html = baseHtml
              .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapedTitle}</title>`)
              .replace(
                /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/i,
                `<meta name="description" content="${escapedDesc}" />`
              )
              .replace(
                /<meta\s+name="robots"\s+content="[\s\S]*?"\s*\/>/i,
                `<meta name="robots" content="${robotsVal}" />`
              )
              .replace(
                /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/i,
                `<link rel="canonical" href="${canonicalUrl}" />`
              )
              .replace(
                /<link\s+rel="alternate"\s+hreflang="en-PK"\s+href="[\s\S]*?"\s*\/>/i,
                `<link rel="alternate" hreflang="en-PK" href="${canonicalUrl}" />`
              )
              .replace(
                /<link\s+rel="alternate"\s+hreflang="ur-PK"\s+href="[\s\S]*?"\s*\/>/i,
                `<link rel="alternate" hreflang="ur-PK" href="${canonicalUrl}" />`
              )
              .replace(
                /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[\s\S]*?"\s*\/>/i,
                `<link rel="alternate" hreflang="x-default" href="${canonicalUrl}" />`
              )
              .replace(
                /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/i,
                `<meta property="og:url" content="${canonicalUrl}" />`
              )
              .replace(
                /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/i,
                `<meta property="og:title" content="${escapedTitle}" />`
              )
              .replace(
                /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/i,
                `<meta property="og:description" content="${escapedDesc}" />`
              )
              .replace(
                /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/i,
                `<meta name="twitter:title" content="${escapedTitle}" />`
              )
              .replace(
                /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/i,
                `<meta name="twitter:description" content="${escapedDesc}" />`
              );

            if (page.routePath === '/404') {
              fs.writeFileSync(path.join(distDir, '404.html'), html, 'utf-8');
            } else {
              const targetDir = path.join(distDir, page.routePath.replace(/^\//, ''));
              fs.mkdirSync(targetDir, {recursive: true});
              fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf-8');
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
