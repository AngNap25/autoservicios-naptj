import {BUSINESS_CONFIG} from '../config/businessInfo';

export function Footer() {
  return (
    <footer className="bg-[#171717] border-t border-[#393939] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#393939]">
          <div>
            <a
              href="#inicio"
              className="font-display text-lg font-semibold text-white tracking-tight"
            >
              {BUSINESS_CONFIG.nombre}
            </a>
            <p className="mt-1 text-sm text-[#BFC3C7]">
              Servicio, mantenimiento y diagnóstico para vehículos Infiniti ·{' '}
              {BUSINESS_CONFIG.ciudad}
            </p>
          </div>

          <nav aria-label="Navegación de pie de página" className="flex flex-wrap gap-6 text-sm text-[#BFC3C7]">
            <a href="#inicio" className="hover:text-white transition-colors">
              Inicio
            </a>
            <a href="#nosotros" className="hover:text-white transition-colors">
              Nosotros
            </a>
            <a href="#servicios" className="hover:text-white transition-colors">
              Servicios
            </a>
            <a href="#vehiculos" className="hover:text-white transition-colors">
              Vehículos
            </a>
            <a href="#contacto" className="hover:text-white transition-colors">
              Contacto
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#BFC3C7]">
          <p>
            © {new Date().getFullYear()} {BUSINESS_CONFIG.nombre}. Todos los derechos reservados.
          </p>
          <p className="max-w-xl sm:text-right leading-relaxed">
            Taller independiente especializado en vehículos Infiniti. No somos distribuidor oficial
            ni estamos afiliados con Infiniti Motor Company.
          </p>
        </div>
      </div>
    </footer>
  );
}
