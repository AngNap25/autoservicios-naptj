import {WHY_CHOOSE_US} from '../data/infinitiData';

export function WhyChooseUsSection() {
  const [featured, ...rest] = WHY_CHOOSE_US;

  return (
    <section
      id="por-que-elegirnos"
      className="py-20 lg:py-28 bg-[#171717] border-b border-[#393939]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl pb-10 border-b border-[#393939]">
          <p className="text-xs font-mono tracking-wider text-[#E32636] mb-3">
            ¿POR QUÉ ELEGIRNOS?
          </p>
          <h2
            className="font-display font-semibold text-white tracking-tight text-balance"
            style={{fontSize: 'clamp(1.75rem, 3vw, 2.5rem)'}}
          >
            Un taller independiente pensado para propietarios exigentes de Infiniti
          </h2>
          <p className="mt-3 text-base text-[#BFC3C7] leading-relaxed">
            Trabajamos bajo principios claros de diagnóstico honesto, especialización técnica y
            cuidado responsable en cada intervención.
          </p>
        </div>

        {/* Asymmetric Architectural Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Featured Pillar (spans 2 columns on lg) */}
          <article className="md:col-span-2 bg-[#1F1F1F] border border-[#393939] rounded-sm p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-[#BFC3C7] pb-4 border-b border-[#393939]">
                <span className="text-white font-semibold font-tabular">
                  {featured.number}.
                </span>
                <span className="text-[#E32636]">ESPECIALIDAD PRINCIPAL</span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-semibold text-white tracking-tight">
                {featured.title}
              </h3>
              <p className="mt-3 text-base text-[#BFC3C7] leading-relaxed max-w-2xl">
                {featured.description}
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-[#393939]/70 flex flex-wrap items-center gap-3 text-xs font-mono text-[#BFC3C7]">
              <span>G35 · G37 · Q50 · Q60 · FX35 · QX60</span>
              <span aria-hidden="true">/</span>
              <span>Taller independiente en Tijuana, B.C.</span>
            </div>
          </article>

          {/* Remaining 4 Pillars */}
          {rest.map((item) => (
            <article
              key={item.number}
              className="bg-[#1F1F1F] border border-[#393939] rounded-sm p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-[#BFC3C7] pb-4 border-b border-[#393939]">
                  <span className="text-white font-semibold font-tabular">
                    {item.number}.
                  </span>
                  <span>AUTOSERVICIOS NAPTJ</span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-white tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#BFC3C7] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
