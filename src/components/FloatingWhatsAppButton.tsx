import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '../data/content';

export function FloatingWhatsAppButton() {
  return (
    <a
      href={buildWhatsAppLink(
        'Assalam-o-Alaikum Dr. Mohammad Ajmal Khan, I would like to inquire about your products.'
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Dr. Mohammad Ajmal Khan (0334-7113589)"
      title="WhatsApp: 0334-7113589"
      className="fixed right-5 bottom-5 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#25D366] to-[#2F6F1A] text-white shadow-lg shadow-[#0B2C52]/20 ring-2 ring-white transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D6FE8]"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
    </a>
  );
}
