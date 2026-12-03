import {motion} from 'motion/react';

export function AboutSection() {
  return (
    <section
      id="nosotros"
      className="py-20 lg:py-28 bg-[#171717] border-b border-[#393939]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial Presentation */}
          <motion.div
            initial={{opacity: 0, y: 12}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-mono tracking-wider text-[#E32636] mb-3">
                NOSOTROS
              </p>
              <h2
                className="font-display font-semibold text-white tracking-tight text-balance"
                style={{fontSize: 'clamp(1.75rem, 3vw, 2.5rem)'}}
              >
                AutoServicios NapTJ: precisión independiente para ingeniería japonesa premium
              </h2>

              <div className="mt-6 space-y-4 text-base text-[#BFC3C7] leading-relaxed max-w-2xl">
                <p>
                  En <strong className="text-white font-medium">AutoServicios NapTJ</strong> nos
                  dedicamos al servicio, mantenimiento preventivo y diagnóstico técnico de
                  vehículos Infiniti en Tijuana, Baja California. Trabajamos como un taller
                  independiente enfocado exclusivamente en entender la arquitectura mecánica y
                  electrónica propia de esta línea japonesa.
                </p>
                <p>
                  Los vehículos Infiniti combinan motores V6 de alto régimen como la serie VQ35 y
                  VQ37, plataformas de tracción trasera e integral, sistemas de control variable
                  VVEL y redes electrónicas complejas que requieren criterio técnico específico en
                  lugar de reparaciones genéricas.
                </p>
                <p>
                  Nuestro compromiso parte del diagnóstico responsable: analizar datos reales,
                  explicar con claridad el estado de tu vehículo y ejecutar cada mantenimiento con
                  orden, fluidos adecuados y refacciones confiables.
                </p>
              </div>
            </div>

            {/* Clean Architectural Specs Row (No fabricated certs or years) */}
            <div className="mt-10 pt-8 border-t border-[#393939] grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <h3 className="font-display text-sm font-semibold text-white">
                  Especialización de marca
                </h3>
                <p className="mt-1.5 text-sm text-[#BFC3C7] leading-relaxed">
                  Atención centrada en sedanes, coupés y SUVs Infiniti.
                </p>
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-white">
                  Criterio técnico honesto
                </h3>
                <p className="mt-1.5 text-sm text-[#BFC3C7] leading-relaxed">
                  Evaluamos la causa real antes de recomendar reemplazos.
                </p>
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-white">
                  Taller independiente
                </h3>
                <p className="mt-1.5 text-sm text-[#BFC3C7] leading-relaxed">
                  Trato directo con quien diagnostica y atiende tu auto.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Precision Technical Blueprint Visual */}
          <motion.div
            initial={{opacity: 0, y: 12}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5 flex"
          >
            <div className="w-full bg-[#1F1F1F] border border-[#393939] rounded-sm p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-[#BFC3C7] pb-4 border-b border-[#393939]">
                  <span>ARQUITECTURA INFINITI</span>
                  <span className="font-tabular text-white">DOHC V6 · 60°</span>
                </div>

                {/* Custom Precision Technical Vector Graphic (V6 VQ / Platform Schematic) */}
                <div className="my-6 flex items-center justify-center">
                  <svg
                    viewBox="0 0 360 220"
                    className="w-full h-auto max-h-[220px]"
                    role="img"
                    aria-label="Esquema técnico de motor V6 DOHC e inspección electrónica Infiniti"
                  >
                    {/* Subtle Architectural Grid */}
                    <defs>
                      <pattern
                        id="techGrid"
                        width="24"
                        height="24"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 24 0 L 0 0 0 24"
                          fill="none"
                          stroke="#393939"
                          strokeWidth="0.6"
                          strokeOpacity="0.45"
                        />
                      </pattern>
                    </defs>
                    <rect width="360" height="220" fill="url(#techGrid)" rx="2" />

                    {/* Centerline */}
                    <line
                      x1="180"
                      y1="16"
                      x2="180"
                      y2="204"
                      stroke="#393939"
                      strokeDasharray="4 4"
                      strokeWidth="1"
                    />

                    {/* V6 Left & Right Cylinder Banks (60-degree angle representation) */}
                    <g stroke="#BFC3C7" strokeWidth="1.5" fill="none">
                      {/* Crankcase & Block Core */}
                      <polygon
                        points="146,134 214,134 202,178 158,178"
                        fill="#171717"
                        stroke="#BFC3C7"
                      />
                      <circle cx="180" cy="156" r="14" stroke="#E32636" strokeWidth="1.75" />
                      <circle cx="180" cy="156" r="5" fill="#BFC3C7" stroke="none" />

                      {/* Left Bank Head */}
                      <path d="M146 134 L94 74 L126 48 L170 112 Z" fill="#171717" />
                      {/* Right Bank Head */}
                      <path d="M214 134 L266 74 L234 48 L190 112 Z" fill="#171717" />

                      {/* Twin Camshaft Pulleys Left */}
                      <circle cx="104" cy="64" r="9" stroke="#BFC3C7" />
                      <circle cx="122" cy="50" r="9" stroke="#BFC3C7" />

                      {/* Twin Camshaft Pulleys Right */}
                      <circle cx="256" cy="64" r="9" stroke="#BFC3C7" />
                      <circle cx="238" cy="50" r="9" stroke="#BFC3C7" />

                      {/* Timing Chain Path */}
                      <path
                        d="M104 73 L168 152 L192 152 L256 73"
                        stroke="#E32636"
                        strokeWidth="1.25"
                        strokeDasharray="3 2"
                      />

                      {/* Intake Plenum Top */}
                      <rect
                        x="148"
                        y="32"
                        width="64"
                        height="24"
                        rx="3"
                        fill="#171717"
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                      />
                      <line x1="160" y1="38" x2="200" y2="38" stroke="#E32636" strokeWidth="1.5" />
                      <line x1="160" y1="45" x2="200" y2="45" stroke="#BFC3C7" strokeWidth="1" />
                    </g>

                    {/* Technical Callouts */}
                    <g fill="#BFC3C7" fontSize="9" fontFamily="JetBrains Mono, monospace">
                      <text x="16" y="42">
                        VVEL / DOHC
                      </text>
                      <line x1="82" y1="40" x2="112" y2="50" stroke="#393939" strokeWidth="1" />
                      <text x="272" y="42">
                        ECM · CAN
                      </text>
                      <line x1="248" y1="50" x2="268" y2="40" stroke="#393939" strokeWidth="1" />
                      <text x="16" y="186">
                        FM CHASSIS
                      </text>
                      <text x="262" y="186">
                        VQ35 / VQ37
                      </text>
                    </g>
                  </svg>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-[#393939]">
                <div className="flex items-baseline justify-between text-sm">
                  <span className="text-[#BFC3C7]">Plataformas atendidas</span>
                  <span className="font-mono text-xs text-white font-tabular">
                    G · Q · FX · QX
                  </span>
                </div>
                <div className="flex items-baseline justify-between text-sm">
                  <span className="text-[#BFC3C7]">Enfoque de trabajo</span>
                  <span className="font-mono text-xs text-white">
                    Mecánica y electrónica
                  </span>
                </div>
                <div className="flex items-baseline justify-between text-sm">
                  <span className="text-[#BFC3C7]">Sede de servicio</span>
                  <span className="font-mono text-xs text-white">
                    Tijuana, B.C.
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
