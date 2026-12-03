export type ServiceCategory =
  | 'Todos'
  | 'Motor y Tren Motriz'
  | 'Diagnóstico y Electrónica'
  | 'Chasis y Preventivo';

export interface InfinitiServiceItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'Todos'>;
  summary: string;
  focusPoints: string[];
}

export interface InfinitiModelItem {
  id: string;
  name: string;
  chassis: string;
  engines: string;
  segment: string;
  image: string;
  imageAlt: string;
  description: string;
  commonServices: string[];
}

export interface WhyChooseUsItem {
  number: string;
  title: string;
  description: string;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_infiniti_q50_workshop_1796263194768.jpg',
  alt: 'Infiniti Q50 moderno dentro de bahía especializada de diagnóstico y servicio automotriz',
};

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Todos',
  'Diagnóstico y Electrónica',
  'Motor y Tren Motriz',
  'Chasis y Preventivo',
];

export const INFINITI_SERVICES: InfinitiServiceItem[] = [
  {
    id: 'diagnostico-computarizado',
    number: '01',
    title: 'Diagnóstico computarizado Infiniti',
    category: 'Diagnóstico y Electrónica',
    summary:
      'Lectura profunda de módulos ECM, TCM, BCM, ABS y red CAN con equipo automotriz especializado para plataformas Infiniti.',
    focusPoints: [
      'Códigos de falla específicos del fabricante',
      'Monitoreo de sensores y parámetros en vivo',
      'Pruebas de actuadores y calibraciones',
    ],
  },
  {
    id: 'mantenimiento-preventivo',
    number: '02',
    title: 'Mantenimiento preventivo',
    category: 'Chasis y Preventivo',
    summary:
      'Programas de servicio por kilometraje enfocados en preservar la confiabilidad mecánica y respuesta original de tu Infiniti.',
    focusPoints: [
      'Revisión de fluidos, bandas y mangueras',
      'Control de sistema de enfriamiento',
      'Ajustes y limpieza de cuerpo de aceleración',
    ],
  },
  {
    id: 'motor-vq35-vq37',
    number: '03',
    title: 'Servicio de motor VQ35 y VQ37',
    category: 'Motor y Tren Motriz',
    summary:
      'Atención técnica específica para la familia de motores V6 VQ35DE, VQ35HR y VQ37VHR en sedanes, coupés y SUVs Infiniti.',
    focusPoints: [
      'Empaques de galería de aceite y tapas de punterías',
      'Sistema VVEL, sincronización y cadena de tiempo',
      'Afinación, bujías de iridio y bobinas de encendido',
    ],
  },
  {
    id: 'transmision-automatica',
    number: '04',
    title: 'Mantenimiento de transmisión automática',
    category: 'Motor y Tren Motriz',
    summary:
      'Servicio de cambio de fluido bajo especificación y revisión electrónica para transmisiones automáticas de 5, 7 y CVT Infiniti.',
    focusPoints: [
      'Fluido específico Matic-S / Matic-J / NS',
      'Diagnóstico de cuerpo de válvulas y solenoides',
      'Verificación de temperatura y presión de línea',
    ],
  },
  {
    id: 'reparacion-frenos',
    number: '05',
    title: 'Reparación de frenos',
    category: 'Chasis y Preventivo',
    summary:
      'Servicio integral para sistemas de frenado estándar y calipers deportivos Akebono de cuatro pistones.',
    focusPoints: [
      'Balatas de bajo polvo y rotores ventilados',
      'Purga y reemplazo de líquido de frenos DOT 4',
      'Inspección de sensores ABS y líneas hidráulicas',
    ],
  },
  {
    id: 'suspension-y-direccion',
    number: '06',
    title: 'Suspensión y dirección',
    category: 'Chasis y Preventivo',
    summary:
      'Revisión y reemplazo de componentes de suspensión multibrazo, horquillas, bujes y dirección hidráulica o asistida.',
    focusPoints: [
      'Brazos de control, rótulas y terminales',
      'Amortiguadores, bases y barras estabilizadoras',
      'Corrección de vibraciones y ruidos de rodaje',
    ],
  },
  {
    id: 'sistema-electrico-electronico',
    number: '07',
    title: 'Sistema eléctrico y electrónico',
    category: 'Diagnóstico y Electrónica',
    summary:
      'Localización precisa de consumos parásitos, fallas de comunicación CAN, alternadores, módulos IPDM y sensores.',
    focusPoints: [
      'Revisión de módulo IPDM y relevadores',
      'Diagnóstico de carga, batería y arranque',
      'Sensores de oxígeno, MAF, cigüeñal y árbol de levas',
    ],
  },
  {
    id: 'cambio-aceite-filtros',
    number: '08',
    title: 'Cambio de aceite y filtros',
    category: 'Chasis y Preventivo',
    summary:
      'Lubricación con aceite sintético de grado recomendado y filtros de alta eficiencia para proteger componentes internos.',
    focusPoints: [
      'Aceite 100% sintético acorde al motor',
      'Filtros de aceite, aire de motor y cabina',
      'Inspección visual de fugas inferiores',
    ],
  },
  {
    id: 'inspeccion-general',
    number: '09',
    title: 'Inspección general',
    category: 'Diagnóstico y Electrónica',
    summary:
      'Evaluación multipunto técnica para revisiones de rutina, viajes largos o valoración previa a compra de un Infiniti.',
    focusPoints: [
      'Escaneo electrónico completo sin atajos',
      'Revisión de tren motriz, fugas y chasis',
      'Reporte claro de prioridades reales',
    ],
  },
];

export const INFINITI_MODELS: InfinitiModelItem[] = [
  {
    id: 'g35',
    name: 'Infiniti G35',
    chassis: 'V35 / V36',
    engines: 'VQ35DE · VQ35HR',
    segment: 'Sedán y Coupé Deportivo',
    image: '/src/assets/images/infiniti_g35_coupe_1796263194230.jpg',
    imageAlt: 'Infiniti G35 Coupé plata metálico en estudio oscuro',
    description:
      'Plataforma FM con motor V6 atmosférico de respuesta directa. Atención clave en sistema de enfriamiento, sensores de posición y suspensión delantera.',
    commonServices: [
      'Servicio de motor VQ35 y VQ37',
      'Suspensión y dirección',
      'Sistema eléctrico y electrónico',
    ],
  },
  {
    id: 'g37',
    name: 'Infiniti G37',
    chassis: 'V36 · CV36',
    engines: 'VQ37VHR (VVEL)',
    segment: 'Sedán, Coupé y Convertible',
    image: '/src/assets/images/infiniti_g37_sport_1796263195448.jpg',
    imageAlt: 'Infiniti G37S Sport gris grafito en estudio oscuro',
    description:
      'Equipado con motor VQ37VHR de alzada variable de válvulas y transmisión de 7 velocidades. Enfoque en sellos de galería de aceite, frenos Akebono y mantenimiento Matic-S.',
    commonServices: [
      'Servicio de motor VQ35 y VQ37',
      'Mantenimiento de transmisión automática',
      'Reparación de frenos',
    ],
  },
  {
    id: 'q50',
    name: 'Infiniti Q50',
    chassis: 'V37',
    engines: 'VQ37VHR · VR30DDTT',
    segment: 'Sedán Ejecutivo Deportivo',
    image: '/src/assets/images/hero_infiniti_q50_workshop_1796263194768.jpg',
    imageAlt: 'Infiniti Q50 moderno en taller especializado',
    description:
      'Arquitectura electrónica avanzada con versiones 3.7L atmosférico y 3.0L twin-turbo. Diagnóstico por módulos, control térmico y mantenimiento preventivo preciso.',
    commonServices: [
      'Diagnóstico computarizado Infiniti',
      'Cambio de aceite y filtros',
      'Mantenimiento preventivo',
    ],
  },
  {
    id: 'q60',
    name: 'Infiniti Q60',
    chassis: 'CV37',
    engines: 'VR30DDTT · VQ37VHR',
    segment: 'Coupé Gran Turismo',
    image: '/src/assets/images/infiniti_q60_red_sport_1796263195854.jpg',
    imageAlt: 'Infiniti Q60 Red Sport rojo metálico en estudio oscuro',
    description:
      'Coupé de alto desempeño que exige lubricación rigurosa, revisión de líneas de refrigeración, frenos deportivos y calibración electrónica puntual.',
    commonServices: [
      'Mantenimiento preventivo',
      'Reparación de frenos',
      'Diagnóstico computarizado Infiniti',
    ],
  },
  {
    id: 'fx35',
    name: 'Infiniti FX35',
    chassis: 'S50 / S51',
    engines: 'VQ35DE · VQ35HR',
    segment: 'Crossover Deportivo',
    image: '/src/assets/images/infiniti_fx35_suv_1796263196180.jpg',
    imageAlt: 'Infiniti FX35 negro obsidiana en estudio oscuro',
    description:
      'Crossover con chasis deportivo y tren motriz VQ35. Enfoque especializado en soportes, suspensión multibrazo, tracción y servicio integral de motor.',
    commonServices: [
      'Servicio de motor VQ35 y VQ37',
      'Suspensión y dirección',
      'Inspección general',
    ],
  },
  {
    id: 'qx60',
    name: 'Infiniti QX60',
    chassis: 'L50 / L51',
    engines: 'VQ35DE · VQ35DD',
    segment: 'SUV Familiar de Tres Filas',
    image: '/src/assets/images/infiniti_qx60_suv_1796263196226.jpg',
    imageAlt: 'Infiniti QX60 gris platino en estudio oscuro',
    description:
      'SUV diseñada para confort diario y viajes largos. Servicio preventivo prioritario en transmisión, enfriamiento, frenos y electrónica de asistencias.',
    commonServices: [
      'Mantenimiento de transmisión automática',
      'Mantenimiento preventivo',
      'Inspección general',
    ],
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    number: '01',
    title: 'Enfoque especializado en Infiniti',
    description:
      'Conocemos a detalle las plataformas, motores VQ/VR y particularidades mecánicas y electrónicas de la línea Infiniti, evitando pruebas por ensayo y error.',
  },
  {
    number: '02',
    title: 'Atención personalizada',
    description:
      'Trato directo y claro contigo desde la recepción de tu vehículo hasta la entrega, explicando cada hallazgo técnico en lenguaje comprensible.',
  },
  {
    number: '03',
    title: 'Diagnóstico responsable',
    description:
      'Priorizamos identificar la causa raíz antes de cambiar piezas. Recomendamos únicamente las intervenciones que tu Infiniti realmente necesita.',
  },
  {
    number: '04',
    title: 'Herramientas de diagnóstico automotriz',
    description:
      'Trabajamos con escáneres bidireccionales y equipo de medición adecuados para leer módulos específicos, datos en tiempo real y códigos propios de la marca.',
  },
  {
    number: '05',
    title: 'Compromiso con la calidad',
    description:
      'Cuidamos cada procedimiento con orden, torque adecuado, fluidos bajo especificación y limpieza técnica en tu vehículo.',
  },
];
