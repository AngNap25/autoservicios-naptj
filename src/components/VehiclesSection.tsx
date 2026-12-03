import {useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {INFINITI_MODELS, type InfinitiModelItem} from '../data/infinitiData';
import {SafeImage} from './SafeImage';

interface VehiclesSectionProps {
  onSelectModel: (modelName: string) => void;
}

type VehicleFilter = 'Todos' | 'Sedanes y Coupés' | 'SUVs y Crossovers';

export function VehiclesSection({onSelectModel}: VehiclesSectionProps) {
  const [filter, setFilter] = useState<VehicleFilter>('Todos');

  const visibleModels = INFINITI_MODELS.filter((model) => {
    if (filter === 'Todos') return true;
    if (filter === 'Sedanes y Coupés') {
      return ['g35', 'g37', 'q50', 'q60'].includes(model.id);
    }
    return ['fx35', 'qx60'].includes(model.id);
  });

  return (
    <section
      id="vehiculos"
      className="py-20 lg:py-28 bg-[#141414] border-b border-[#393939]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Model Type Segmented Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#393939]">
          <div className="max-w-2xl">
            <p className="text-xs font-mono tracking-wider text-[#E32636] mb-3">
              VEHÍCULOS
            </p>
            <h2
              className="font-display font-semibold text-white tracking-tight text-balance"
              style={{fontSize: 'clamp(1.75rem, 3vw, 2.5rem)'}}
            >
              Modelos Infiniti que atendemos
            </h2>
            <p className="mt-3 text-base text-[#BFC3C7] leading-relaxed">
              Desde sedanes y coupés con plataforma FM hasta crossovers y SUVs familiares. Conoce
              el enfoque técnico que aplicamos a cada generación.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar modelos Infiniti"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#1F1F1F] border border-[#393939] rounded-sm self-start lg:self-auto"
          >
            {(['Todos', 'Sedanes y Coupés', 'SUVs y Crossovers'] as VehicleFilter[]).map(
              (tab) => {
                const isActive = filter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setFilter(tab)}
                    className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E32636] ${
                      isActive
                        ? 'bg-[#E32636] text-white'
                        : 'text-[#BFC3C7] hover:text-white hover:bg-[#262626]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              },
            )}
          </div>
        </div>

        {/* 6 Infiniti Models Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleModels.map((model: InfinitiModelItem) => (
            <article
              key={model.id}
              className="group bg-[#1F1F1F] border border-[#393939] hover:border-[#BFC3C7]/60 rounded-sm overflow-hidden flex flex-col justify-between transition-colors duration-200"
            >
              <div>
                {/* 4:3 Representative Infiniti Image */}
                <div className="relative aspect-[4/3] bg-[#171717] overflow-hidden border-b border-[#393939]">
                  <SafeImage
                    src={model.image}
                    alt={model.imageAlt}
                    fallbackLabel={model.name}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#1F1F1F]/80 to-transparent"
                  />
                </div>

                {/* Model Info */}
                <div className="p-6">
                  {/* Unboxed Metadata with Clean Separators */}
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#BFC3C7] font-tabular">
                    <span>{model.chassis}</span>
                    <span aria-hidden="true">·</span>
                    <span>{model.engines}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-semibold text-white tracking-tight">
                    {model.name}
                  </h3>
                  <p className="text-xs text-[#BFC3C7] mt-0.5">{model.segment}</p>

                  <p className="mt-3 text-sm text-[#BFC3C7] leading-relaxed">
                    {model.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-[#393939]/70">
                    <p className="text-xs font-mono text-[#BFC3C7] mb-2">
                      SERVICIOS FRECUENTES
                    </p>
                    <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                      {model.commonServices.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={() => onSelectModel(model.name)}
                  className="inline-flex items-center justify-between w-full min-h-[44px] px-4 py-2.5 text-sm font-medium text-white bg-[#171717] hover:bg-[#E32636] border border-[#393939] hover:border-[#E32636] rounded-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E32636]"
                >
                  <span>Agendar para {model.name}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
