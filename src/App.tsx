import { useEffect, useState } from 'react';
import { ConditionsAndRegimen } from './components/ConditionsAndRegimen';
import { CursorGlow } from './components/CursorGlow';
import { FaqAndFooter } from './components/FaqAndFooter';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OrderAndContactSection } from './components/OrderAndContactSection';
import { ProductDetailPage } from './components/ProductDetailPage';
import { ProductsSection } from './components/ProductsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { VideoShowcaseSection } from './components/VideoShowcaseSection';
import { Language, ProductKey } from './data/content';

function parseProductFromHash(): ProductKey | null {
  const hash = window.location.hash;
  if (hash === '#product/ointment') return 'ointment';
  if (hash === '#product/capsule') return 'capsule';
  if (hash === '#product/salt') return 'salt';
  if (hash === '#product/pinenuts') return 'pinenuts';
  return null;
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeProductPage, setActiveProductPage] = useState<ProductKey | null>(() =>
    parseProductFromHash()
  );
  const [selectedProduct, setSelectedProduct] = useState<ProductKey>('ointment');
  const [selectedConditionId, setSelectedConditionId] = useState<string>('psoriasis');
  const [includeCapsules, setIncludeCapsules] = useState<boolean>(false);
  const [ointmentQuantity, setOintmentQuantity] = useState<number>(1);

  useEffect(() => {
    const onHashChange = () => {
      setActiveProductPage(parseProductFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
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

  const handleNavigateHome = (sectionId?: string) => {
    if (activeProductPage !== null) {
      setActiveProductPage(null);
      window.history.replaceState(null, '', sectionId ? `#${sectionId}` : '#top');
    }
    scrollToSection(sectionId);
  };

  const handleOpenProductPage = (product: ProductKey) => {
    setActiveProductPage(product);
    window.location.hash = `product/${product}`;
  };

  const handleOrderFromProductPage = (product: ProductKey, quantity: number) => {
    setSelectedProduct(product);
    if (product === 'ointment') {
      setOintmentQuantity(quantity);
    } else if (product === 'capsule') {
      setIncludeCapsules(true);
    }
    setActiveProductPage(null);
    window.history.replaceState(null, '', '#order');
    scrollToSection('order');
  };

  const handleOrderForCondition = (conditionId: string, recommendBoth: boolean) => {
    setSelectedProduct('ointment');
    setSelectedConditionId(conditionId);
    setIncludeCapsules(recommendBoth);
    scrollToSection('order');
  };

  return (
    <div className="relative min-h-screen bg-white text-[#0A2540]">
      <CursorGlow />
      <Navbar lang={lang} onNavigateHome={handleNavigateHome} />

      {activeProductPage ? (
        <main>
          <ProductDetailPage
            lang={lang}
            productKey={activeProductPage}
            onChangeLang={setLang}
            onBackHome={handleNavigateHome}
            onSelectProductPage={handleOpenProductPage}
            onOrderProduct={handleOrderFromProductPage}
          />
        </main>
      ) : (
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
        showFaq={activeProductPage === null}
        onNavigateHome={handleNavigateHome}
        onOpenProductPage={handleOpenProductPage}
      />

      <FloatingWhatsAppButton />
    </div>
  );
}
