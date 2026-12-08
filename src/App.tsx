import { useEffect, useState } from 'react';
import { BlogPages } from './components/BlogPages';
import { CategoryPage } from './components/CategoryPage';
import { ConditionsAndRegimen } from './components/ConditionsAndRegimen';
import { CursorGlow } from './components/CursorGlow';
import { FaqAndFooter } from './components/FaqAndFooter';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OrderAndContactSection } from './components/OrderAndContactSection';
import { ProductDetailPage } from './components/ProductDetailPage';
import { ProductsSection } from './components/ProductsSection';
import {
  AboutClinicPage,
  BahawalnagarClinicPage,
  NotFoundPage,
} from './components/SecondarySeoPages';
import { TestimonialsSection } from './components/TestimonialsSection';
import { VideoShowcaseSection } from './components/VideoShowcaseSection';
import { Language, ProductKey } from './data/content';
import { BLOG_POSTS } from './data/seoContent';
import { initGoogleServices } from './seo/analytics';
import { AppRoute, getRoutePath, parseCurrentRoute } from './seo/routes';
import { SeoHeadManager } from './seo/SeoHeadManager';

const VALID_BLOG_SLUGS = BLOG_POSTS.map((p) => p.slug);

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [route, setRoute] = useState<AppRoute>(() =>
    parseCurrentRoute(VALID_BLOG_SLUGS)
  );
  const [selectedProduct, setSelectedProduct] = useState<ProductKey>('ointment');
  const [selectedConditionId, setSelectedConditionId] = useState<string>('psoriasis');
  const [includeCapsules, setIncludeCapsules] = useState<boolean>(false);
  const [ointmentQuantity, setOintmentQuantity] = useState<number>(1);

  useEffect(() => {
    initGoogleServices();
  }, []);

  useEffect(() => {
    const syncRoute = () => {
      setRoute(parseCurrentRoute(VALID_BLOG_SLUGS));
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const scrollToSection = (sectionId?: string) => {
    if (!sectionId || sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const navigateRoute = (nextRoute: AppRoute) => {
    const targetUrl = getRoutePath(nextRoute);
    window.history.pushState(null, '', targetUrl);
    setRoute(nextRoute);

    if (nextRoute.page === 'home') {
      scrollToSection(nextRoute.sectionId);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateHome = (sectionId?: string) => {
    navigateRoute({ page: 'home', sectionId });
  };

  const handleOpenProductPage = (product: ProductKey) => {
    navigateRoute({ page: 'product', productKey: product });
  };

  const handleOrderFromProductPage = (product: ProductKey, quantity: number) => {
    setSelectedProduct(product);
    if (product === 'ointment') {
      setOintmentQuantity(quantity);
    } else if (product === 'capsule') {
      setIncludeCapsules(true);
    }
    navigateRoute({ page: 'home', sectionId: 'order' });
  };

  const handleOrderForCondition = (conditionId: string, recommendBoth: boolean) => {
    setSelectedProduct('ointment');
    setSelectedConditionId(conditionId);
    setIncludeCapsules(recommendBoth);
    navigateRoute({ page: 'home', sectionId: 'order' });
  };

  return (
    <div className="relative min-h-screen bg-white text-[#0A2540]">
      <SeoHeadManager route={route} lang={lang} />
      <CursorGlow />
      <Navbar lang={lang} onNavigateRoute={navigateRoute} />

      {route.page === 'product' && (
        <main>
          <ProductDetailPage
            lang={lang}
            productKey={route.productKey}
            onChangeLang={setLang}
            onBackHome={handleNavigateHome}
            onSelectProductPage={handleOpenProductPage}
            onOrderProduct={handleOrderFromProductPage}
          />
        </main>
      )}

      {route.page === 'category' && (
        <main>
          <CategoryPage
            lang={lang}
            onChangeLang={setLang}
            onNavigate={navigateRoute}
          />
        </main>
      )}

      {route.page === 'conditions' && (
        <main>
          <ConditionsAndRegimen
            lang={lang}
            standalonePage
            onChangeLang={setLang}
            onNavigateRoute={navigateRoute}
            onOrderForCondition={handleOrderForCondition}
          />
        </main>
      )}

      {(route.page === 'blog' || route.page === 'blog-post') && (
        <main>
          <BlogPages
            lang={lang}
            activeSlug={route.page === 'blog-post' ? route.slug : undefined}
            onChangeLang={setLang}
            onNavigate={navigateRoute}
          />
        </main>
      )}

      {route.page === 'about' && (
        <main>
          <AboutClinicPage
            lang={lang}
            onChangeLang={setLang}
            onNavigate={navigateRoute}
          />
        </main>
      )}

      {route.page === 'location' && (
        <main>
          <BahawalnagarClinicPage
            lang={lang}
            onChangeLang={setLang}
            onNavigate={navigateRoute}
          />
        </main>
      )}

      {route.page === 'not-found' && (
        <main>
          <NotFoundPage
            lang={lang}
            attemptedPath={route.attemptedPath}
            onNavigate={navigateRoute}
          />
        </main>
      )}

      {route.page === 'home' && (
        <main>
          <HeroSection
            lang={lang}
            onChangeLang={setLang}
            onOpenProductPage={handleOpenProductPage}
          />
          <ProductsSection
            lang={lang}
            onOpenProductPage={handleOpenProductPage}
          />
          <VideoShowcaseSection
            lang={lang}
            onOpenProductPage={handleOpenProductPage}
          />
          <ConditionsAndRegimen
            lang={lang}
            onOrderForCondition={handleOrderForCondition}
          />
          <TestimonialsSection lang={lang} />
          <OrderAndContactSection
            lang={lang}
            selectedProduct={selectedProduct}
            selectedConditionId={selectedConditionId}
            includeCapsules={includeCapsules}
            ointmentQuantity={ointmentQuantity}
            onChangeProduct={setSelectedProduct}
            onChangeConditionId={setSelectedConditionId}
            onToggleCapsules={setIncludeCapsules}
            onChangeQuantity={setOintmentQuantity}
          />
        </main>
      )}

      <FaqAndFooter
        lang={lang}
        showFaq={route.page === 'home' || route.page === 'conditions'}
        onNavigateRoute={navigateRoute}
      />

      <FloatingWhatsAppButton />
    </div>
  );
}
