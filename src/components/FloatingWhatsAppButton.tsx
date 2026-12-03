import {buildWhatsAppUrl} from '../config/businessInfo';
import {WhatsAppIcon} from './WhatsAppIcon';

export function FloatingWhatsAppButton() {
  const href = buildWhatsAppUrl();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp a AutoServicios NapTJ"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 min-h-[44px] h-11 sm:h-12 px-4 sm:px-5 bg-[#E32636] hover:bg-[#c81e2d] text-white border border-white/15 rounded-sm shadow-lg transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <WhatsAppIcon className="w-5 h-5 shrink-0" />
      <span className="font-display text-sm font-medium whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
