import {ArrowRight} from 'lucide-react';
import {motion} from 'motion/react';
import {HERO_IMAGE} from '../data/infinitiData';
import {SafeImage} from './SafeImage';

export function HeroSection() {
  return (
    <section id="inicio" className="relative bg-[#171717] border-b border-[#393939]">
      {/* Main Architectural Hero Carrier */}
      <div className="relative min-h-[580px] lg:min-h-[680px] flex items-center overflow-hidden">
        {/* Background Infiniti Photography */}
        <div className="absolute inset-0">
          <SafeImage
            src={HERO_IMAGE.src}
            alt={HERO_IMAGE.alt}
            fallbackLabel="Infiniti Q50 · AutoServicios NapTJ"
            className="w-full h-full object-cover object-center lg:object-[68%_55%]"
          />
          {/* Measured Contrast Scrim (>= 4.5:1 text legibility across all screen sizes) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#171717] via-[#171717]/85 to-[#171717]/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#171717] via-transparent to-[#171717]/40"
          />
        </div>

        {/* Hero Copy Container */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <motion.div
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="max-w-2xl"
          >
            {/* Clean Unboxed Metadata */}
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#BFC3C7] tracking-wide mb-5">
              <span>Tijuana, Baja California</span>
              <span aria-hidden="true">·</span>
              <span>Taller independiente especializado en Infiniti</span>
            </div>

            <h1
              className="font-display font-semibold text-white tracking-tight leading-[1.08] text-balance"
              style={{fontSize: 'clamp(2.25rem, 4.4vw, 3.85rem)'}}
            >
              Especialistas en el cuidado de tu Infiniti
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#BFC3C7] leading-relaxed max-w-xl">
              Precisión, tecnología y atención especializada para tu vehículo
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#servicios"
                className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-3 text-sm sm:text-base font-medium text-white bg-[#E32636] hover:bg-[#c81e2d] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Conoce nuestros servicios</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#vehiculos"
                className="inline-flex items-center min-h-[44px] px-2 text-sm font-medium text-[#BFC3C7] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 underline underline-offset-4 decoration-[#393939] hover:decoration-[#BFC3C7]"
              >
                Ver modelos atendidos
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-Width 4-Column Architectural Strip */}
      <div className="bg-[#1B1B1B] border-t border-[#393939]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#393939]">
          <div className="py-5 sm:pr-6">
            <p className="font-mono text-xs text-[#BFC3C7] font-tabular">ENFOQUE TÉCNICO</p>
            <p className="mt-1 font-display text-sm font-medium text-white">
              Ingeniería japonesa Infiniti
            </p>
          </div>
          <div className="py-5 sm:px-6">
            <p className="font-mono text-xs text-[#BFC3C7] font-tabular">MOTORES CLAVE</p>
            <p className="mt-1 font-display text-sm font-medium text-white">
              Familia VQ35 · VQ37 · VR30
            </p>
          </div>
          <div className="py-5 sm:px-6">
            <p className="font-mono text-xs text-[#BFC3C7] font-tabular">DIAGNÓSTICO</p>
            <p className="mt-1 font-display text-sm font-medium text-white">
              Escaneo computarizado por módulos
            </p>
          </div>
          <div className="py-5 sm:pl-6">
            <p className="font-mono text-xs text-[#BFC3C7] font-tabular">UBICACIÓN</p>
            <p className="mt-1 font-display text-sm font-medium text-white">
              Tijuana, Baja California
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
