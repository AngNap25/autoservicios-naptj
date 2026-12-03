import {useState} from 'react';
import {Menu, X} from 'lucide-react';

interface NavbarProps {
  onNavigate?: () => void;
}

const NAV_LINKS = [
  {label: 'Inicio', href: '#inicio'},
  {label: 'Nosotros', href: '#nosotros'},
  {label: 'Servicios', href: '#servicios'},
  {label: 'Vehículos', href: '#vehiculos'},
  {label: 'Contacto', href: '#contacto'},
];

export function Navbar({onNavigate}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
    onNavigate?.();
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#171717]/95 backdrop-blur-md border-b border-[#393939]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark (single line, no descriptor/chips) */}
        <a
          href="#inicio"
          onClick={handleLinkClick}
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E32636]"
        >
          AutoServicios NapTJ
        </a>

        {/* Zone 2: Primary Navigation Links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#BFC3C7]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-white transition-colors duration-150 after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#E32636] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E32636]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contacto"
            onClick={handleLinkClick}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#E32636] hover:bg-[#c81e2d] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Agendar cita
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#BFC3C7] hover:text-white border border-[#393939] rounded-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E32636]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Menú móvil"
          className="md:hidden bg-[#171717] border-b border-[#393939] px-4 py-4 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleLinkClick}
              className="flex items-center min-h-[44px] px-3 text-base font-medium text-[#BFC3C7] hover:text-white hover:bg-[#1F1F1F] rounded-sm transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#contacto"
              onClick={handleLinkClick}
              className="flex items-center justify-center min-h-[44px] w-full px-4 py-2.5 text-sm font-medium text-white bg-[#E32636] hover:bg-[#c81e2d] rounded-sm transition-colors duration-150"
            >
              Agendar cita
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
