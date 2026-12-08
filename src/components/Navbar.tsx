import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import logoImg from '../assets/user_uploads/logo.jpg';
import { buildWhatsAppLink, CLINIC_INFO, Language, UI_COPY } from '../data/content';
import { trackConversionEvent } from '../seo/analytics';
import { AppRoute, getRoutePath, ROUTE_PATHS } from '../seo/routes';
import { ResilientImage } from './ResilientImage';

interface NavbarProps {
  lang: Language;
  onNavigateRoute: (route: AppRoute) => void;
}

export function Navbar({ lang, onNavigateRoute }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: Array<{ label: string; route: AppRoute }> = [
    {
      label: UI_COPY.nav.products[lang],
      route: { page: 'category' },
    },
    {
      label: UI_COPY.nav.conditions[lang],
      route: { page: 'conditions' },
    },
    {
      label: lang === 'en' ? 'Guides' : 'بلاگ',
      route: { page: 'blog' },
    },
    {
      label: lang === 'en' ? 'Clinic' : 'کلینک',
      route: { page: 'location' },
    },
    {
      label: UI_COPY.nav.order[lang],
      route: { page: 'home', sectionId: 'order' },
    },
  ];

  const handleLinkClick = (route: AppRoute) => {
    setMobileMenuOpen(false);
    onNavigateRoute(route);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCE7F3] bg-white">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-8 px-4 sm:h-24 sm:px-6 lg:px-8">
        {/* Zone 1: Enlarged Prominent Official Eczedermate Logo */}
        <a
          href={ROUTE_PATHS.home}
          onClick={(e) => {
            e.preventDefault();
            onNavigateRoute({ page: 'home', sectionId: 'top' });
          }}
          aria-label={CLINIC_INFO.brandName}
          title={CLINIC_INFO.brandName}
          className="flex shrink-0 items-center py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6F1A]"
        >
          <ResilientImage
            src={logoImg}
            alt="Eczedermate Skin Care Store Official Logo"
            title="Eczedermate® Skin Care Store — Dr. Mohammad Ajmal Khan"
            priority
            className="h-[68px] w-auto object-contain sm:h-[84px]"
            fallbackTitle="Eczedermate"
          />
        </a>

        {/* Zone 2: 5 concise crawlable single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={getRoutePath(item.route)}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.route);
              }}
              className="text-sm font-medium text-[#3B4E60] transition-colors duration-150 hover:text-[#0B2C52] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6F1A]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={buildWhatsAppLink(
              'Assalam-o-Alaikum Dr. Mohammad Ajmal Khan, I would like to inquire about Eczedermate products.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversionEvent('whatsapp_inquiry', 'Navbar-WhatsApp')}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#2F6F1A] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#255A14] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2C52]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{UI_COPY.nav.cta[lang]}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DCE5DF] bg-white text-[#0B2C52] transition-colors hover:bg-[#F5F8F6] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Clean mobile dropdown menu */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-[#E3EBE6] bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={getRoutePath(item.route)}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route);
                }}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#0B2C52] transition-colors hover:bg-[#F5F8F6]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
