/**
 * DATOS DE CONTACTO — AutoServicios NapTJ
 * -------------------------------------------------
 * Nota: Actualiza `horarios` cuando tengas el horario definitivo del taller.
 */
export interface BusinessContactConfig {
  nombre: string;
  ciudad: string;
  telefonoDisplay: string;
  telefonoHref: string;
  whatsappDisplay: string;
  whatsappBaseUrl: string;
  whatsappDefaultMessage: string;
  direccionCompleta: string;
  direccionMapsQuery: string;
  directionsHref: string;
  /** Apartado editable: reemplaza cuando cuentes con el horario definitivo */
  horariosEditables: {
    dias: string;
    horas: string;
  }[];
  horariosNota: string;
}

const DEFAULT_WHATSAPP_MESSAGE =
  'Hola, me interesa solicitar información sobre sus servicios para mi Infiniti';

const WORKSHOP_ADDRESS =
  'Colonia Las Cumbres, Circuito Aconcagua #2367, Tijuana, Baja California, México.';

export const BUSINESS_CONFIG: BusinessContactConfig = {
  nombre: 'AutoServicios NapTJ',
  ciudad: 'Tijuana, Baja California, México',
  telefonoDisplay: '664 176 8310',
  telefonoHref: 'tel:+526641768310',
  whatsappDisplay: '664 176 8310',
  whatsappBaseUrl: 'https://wa.me/526641768310',
  whatsappDefaultMessage: DEFAULT_WHATSAPP_MESSAGE,
  direccionCompleta: WORKSHOP_ADDRESS,
  direccionMapsQuery:
    'Colonia Las Cumbres, Circuito Aconcagua 2367, Tijuana, Baja California, Mexico',
  directionsHref: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    'Colonia Las Cumbres, Circuito Aconcagua 2367, Tijuana, Baja California, México',
  )}`,
  horariosEditables: [
    {
      dias: 'Lunes a Viernes',
      horas: 'Por confirmar (espacio editable)',
    },
    {
      dias: 'Sábado',
      horas: 'Por confirmar (espacio editable)',
    },
  ],
  horariosNota:
    'Horario sujeto a confirmación previa por teléfono o WhatsApp.',
};

export function buildWhatsAppUrl(message?: string): string {
  const text = message?.trim() || BUSINESS_CONFIG.whatsappDefaultMessage;
  return `${BUSINESS_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(text)}`;
}
