import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {
  INFINITI_SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategory,
} from '../data/infinitiData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({onSelectService}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('Todos');

  const filteredServices =
    activeCategory === 'Todos'
      ? INFINITI_SERVICES
      : INFINITI_SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section
      id="servicios"
      className="py-20 lg:py-28 bg-[#171717] border-b border-[#393939]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#393939]">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-wider text-[#E32636] mb-3">
              SERVICIOS ESPECIALIZADOS
            </p>
            <h2
              className="font-display font-semibold text-white tracking-tight text-balance"
              style={{fontSize: 'clamp(1.75rem, 3vw, 2.5rem)'}}
            >
              Mantenimiento, diagnóstico y reparación para tu Infiniti
            </h2>
            <p className="mt-3 text-base text-[#BFC3C7] leading-relaxed">
              Cada servicio está orientado a las especificaciones mecánicas y electrónicas de la
              marca. Selecciona una especialidad para consultar disponibilidad.
            </p>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filtrar servicios por especialidad"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#1F1F1F] border border-[#393939] rounded-sm self-start lg:self-auto"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E32636] ${
                    isActive
                      ? 'bg-[#E32636] text-white'
                      : 'text-[#BFC3C7] hover:text-white hover:bg-[#262626]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 9 Services Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="group bg-[#1F1F1F] border border-[#393939] hover:border-[#BFC3C7]/60 rounded-sm p-6 flex flex-col justify-between transition-colors duration-200"
            >
              <div>
                {/* Editorial Index & Unboxed Category Metadata */}
                <div className="flex items-center justify-between gap-4 text-xs text-[#BFC3C7] pb-4 border-b border-[#393939]">
                  <span className="font-mono font-semibold text-white font-tabular">
                    {service.number}.
                  </span>
                  <span className="truncate">{service.category}</span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold text-white tracking-tight">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm text-[#BFC3C7] leading-relaxed">
                  {service.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#393939]/70 pt-4">
                  {service.focusPoints.map((point) => (
                    <li
                      key={point}
                      className="text-xs sm:text-sm text-[#BFC3C7] flex items-start gap-2.5"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 w-2 h-[1.5px] bg-[#E32636] shrink-0"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-[#393939]/70">
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex items-center justify-between w-full min-h-[40px] text-sm font-medium text-white hover:text-[#E32636] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E32636]"
                >
                  <span>Consultar este servicio</span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#BFC3C7] group-hover:text-[#E32636] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
