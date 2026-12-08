import { ChevronRight, Home } from 'lucide-react';
import { Language } from '../data/content';
import { AppRoute, getRoutePath } from '../seo/routes';

export interface BreadcrumbItem {
  label: string;
  route?: AppRoute;
}

interface BreadcrumbsProps {
  lang: Language;
  items: BreadcrumbItem[];
  onNavigate: (route: AppRoute) => void;
}

export function Breadcrumbs({ lang, items, onNavigate }: BreadcrumbsProps) {
  const isUrdu = lang === 'ur';

  return (
    <nav
      aria-label="Breadcrumb"
      dir={isUrdu ? 'rtl' : 'ltr'}
      className="border-b border-[#DCE7F3] bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6 lg:px-8">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#4A5D70]">
          <li className="inline-flex items-center">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'home' });
              }}
              className="inline-flex items-center gap-1 font-medium text-[#0B2C52] hover:text-[#2F6F1A] hover:underline"
            >
              <Home className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'en' ? 'Home' : 'ہوم'}</span>
            </a>
          </li>

          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={idx} className="inline-flex items-center gap-1.5">
                <ChevronRight
                  className={`h-3.5 w-3.5 text-[#7B8FA3] ${isUrdu ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
                {item.route && !isLast ? (
                  <a
                    href={getRoutePath(item.route)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.route!);
                    }}
                    className="font-medium text-[#0B2C52] hover:text-[#2F6F1A] hover:underline"
                  >
                    {item.label}
                  </a>
                ) : (
                  <span aria-current="page" className="font-semibold text-[#2F6F1A]">
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
