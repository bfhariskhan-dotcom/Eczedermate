import { ProductKey } from '../data/content';

export const SITE_CANONICAL_ORIGIN = 'https://www.psoriasisandeczemaskincare.site';

export type AppRoute =
  | { page: 'home'; sectionId?: string }
  | { page: 'category' }
  | { page: 'product'; productKey: ProductKey }
  | { page: 'conditions' }
  | { page: 'blog' }
  | { page: 'blog-post'; slug: string }
  | { page: 'about' }
  | { page: 'location' }
  | { page: 'not-found'; attemptedPath: string };

export const ROUTE_PATHS = {
  home: '/',
  category: '/category/herbal-skin-medicines',
  ointment: '/products/eczedermate-skin-ointment',
  capsule: '/products/dorma-pf-herbal-capsule',
  conditions: '/conditions/psoriasis-and-eczema',
  blog: '/blog',
  about: '/about-dr-ajmal-khan',
  location: '/bahawalnagar-skin-clinic',
} as const;

const LEGACY_PATH_REDIRECTS: Record<string, string> = {
  '/ointment': ROUTE_PATHS.ointment,
  '/eczedermate': ROUTE_PATHS.ointment,
  '/capsule': ROUTE_PATHS.capsule,
  '/dorma-pf': ROUTE_PATHS.capsule,
  '/products': ROUTE_PATHS.category,
  '/medicines': ROUTE_PATHS.category,
  '/conditions': ROUTE_PATHS.conditions,
  '/psoriasis': ROUTE_PATHS.conditions,
  '/eczema': ROUTE_PATHS.conditions,
  '/articles': ROUTE_PATHS.blog,
  '/about': ROUTE_PATHS.about,
  '/clinic': ROUTE_PATHS.location,
  '/bahawalnagar': ROUTE_PATHS.location,
  '/contact': '/#order',
};

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned || '/';
}

export function getRoutePath(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return route.sectionId && route.sectionId !== 'top' ? `/#${route.sectionId}` : '/';
    case 'category':
      return ROUTE_PATHS.category;
    case 'product':
      return route.productKey === 'ointment' ? ROUTE_PATHS.ointment : ROUTE_PATHS.capsule;
    case 'conditions':
      return ROUTE_PATHS.conditions;
    case 'blog':
      return ROUTE_PATHS.blog;
    case 'blog-post':
      return `${ROUTE_PATHS.blog}/${route.slug}`;
    case 'about':
      return ROUTE_PATHS.about;
    case 'location':
      return ROUTE_PATHS.location;
    case 'not-found':
      return route.attemptedPath || '/';
  }
}

export function parseCurrentRoute(validBlogSlugs: string[]): AppRoute {
  const hash = window.location.hash;
  if (hash === '#product/ointment') {
    window.history.replaceState(null, '', ROUTE_PATHS.ointment);
    return { page: 'product', productKey: 'ointment' };
  }
  if (hash === '#product/capsule') {
    window.history.replaceState(null, '', ROUTE_PATHS.capsule);
    return { page: 'product', productKey: 'capsule' };
  }

  let pathname = normalizePathname(window.location.pathname);

  if (LEGACY_PATH_REDIRECTS[pathname]) {
    const redirectTarget = LEGACY_PATH_REDIRECTS[pathname];
    window.history.replaceState(null, '', redirectTarget);
    if (redirectTarget.startsWith('/#')) {
      return { page: 'home', sectionId: redirectTarget.slice(2) };
    }
    pathname = redirectTarget;
  }

  if (pathname === '/') {
    const cleanSection = hash.startsWith('#') ? hash.slice(1) : undefined;
    return { page: 'home', sectionId: cleanSection };
  }
  if (pathname === ROUTE_PATHS.category) {
    return { page: 'category' };
  }
  if (pathname === ROUTE_PATHS.ointment) {
    return { page: 'product', productKey: 'ointment' };
  }
  if (pathname === ROUTE_PATHS.capsule) {
    return { page: 'product', productKey: 'capsule' };
  }
  if (pathname === ROUTE_PATHS.conditions) {
    return { page: 'conditions' };
  }
  if (pathname === ROUTE_PATHS.blog) {
    return { page: 'blog' };
  }
  if (pathname.startsWith(`${ROUTE_PATHS.blog}/`)) {
    const slug = pathname.slice(ROUTE_PATHS.blog.length + 1);
    if (validBlogSlugs.includes(slug)) {
      return { page: 'blog-post', slug };
    }
    return { page: 'not-found', attemptedPath: pathname };
  }
  if (pathname === ROUTE_PATHS.about) {
    return { page: 'about' };
  }
  if (pathname === ROUTE_PATHS.location) {
    return { page: 'location' };
  }

  return { page: 'not-found', attemptedPath: pathname };
}
