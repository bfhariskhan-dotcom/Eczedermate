declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let analyticsInitialized = false;

export function initGoogleServices(): void {
  if (analyticsInitialized) return;
  analyticsInitialized = true;

  const gscToken = import.meta.env.VITE_GSC_VERIFICATION?.trim();
  if (gscToken) {
    let meta = document.querySelector<HTMLMetaElement>(
      'meta[name="google-site-verification"]'
    );
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'google-site-verification';
      document.head.appendChild(meta);
    }
    meta.content = gscToken;
  }

  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();
  if (gaId) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', gaId, { send_page_view: false });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(script);
  }
}

export function trackPageView(pagePath: string, pageTitle: string): void {
  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();
  if (!gaId || typeof window.gtag !== 'function') return;

  window.gtag('event', 'page_view', {
    page_path: pagePath,
    page_title: pageTitle,
    page_location: `${window.location.origin}${pagePath}`,
  });
}

export function trackProductView(
  sku: string,
  name: string,
  pricePkr: number
): void {
  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();
  if (!gaId || typeof window.gtag !== 'function') return;

  window.gtag('event', 'view_item', {
    currency: 'PKR',
    value: pricePkr,
    items: [
      {
        item_id: sku,
        item_name: name,
        item_brand: 'Eczedermate',
        item_category: 'Herbal Skin Medicine',
        price: pricePkr,
      },
    ],
  });
}

export function trackConversionEvent(
  eventName: 'whatsapp_inquiry' | 'phone_call_click' | 'cod_order_submitted',
  label: string,
  valuePkr?: number
): void {
  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();
  if (!gaId || typeof window.gtag !== 'function') return;

  window.gtag('event', eventName, {
    event_category: 'engagement',
    event_label: label,
    currency: 'PKR',
    ...(valuePkr ? { value: valuePkr } : {}),
  });
}
