import {useEffect, useState, type FormEvent} from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import {BUSINESS_CONFIG, buildWhatsAppUrl} from '../config/businessInfo';
import {INFINITI_MODELS, INFINITI_SERVICES} from '../data/infinitiData';
import {WhatsAppIcon} from './WhatsAppIcon';
import {WorkshopMap} from './WorkshopMap';

interface ContactSectionProps {
  selectedModel: string;
  selectedService: string;
}

interface FormState {
  nombre: string;
  telefono: string;
  modelo: string;
  servicio: string;
  mensaje: string;
}

interface FormErrors {
  nombre?: string;
  telefono?: string;
  mensaje?: string;
}

export function ContactSection({
  selectedModel,
  selectedService,
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    nombre: '',
    telefono: '',
    modelo: selectedModel || 'Infiniti Q50',
    servicio: selectedService || 'Diagnóstico computarizado Infiniti',
    mensaje: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  useEffect(() => {
    if (selectedModel) {
      setForm((prev) => ({...prev, modelo: selectedModel}));
    }
  }, [selectedModel]);

  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({...prev, servicio: selectedService}));
    }
  }, [selectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.nombre.trim().length < 2) {
      nextErrors.nombre = 'Ingresa tu nombre para poder dirigirnos contigo.';
    }
    const digitsOnly = form.telefono.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.telefono =
        'Ingresa un número de teléfono o WhatsApp válido (mínimo 7 dígitos).';
    }
    if (form.mensaje.trim().length < 8) {
      nextErrors.mensaje =
        'Describe brevemente el servicio o síntoma de tu Infiniti.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedData(form);
  };

  const handleReset = () => {
    setSubmittedData(null);
    setForm((prev) => ({
      ...prev,
      nombre: '',
      telefono: '',
      mensaje: '',
    }));
  };

  const whatsappDirectHref = buildWhatsAppUrl();

  const whatsappSummaryHref = submittedData
    ? buildWhatsAppUrl(
        `Hola, me interesa solicitar información sobre sus servicios para mi Infiniti.\nNombre: ${submittedData.nombre} (${submittedData.telefono})\nVehículo: ${submittedData.modelo}\nServicio: ${submittedData.servicio}\nDetalle: ${submittedData.mensaje}`,
      )
    : whatsappDirectHref;

  return (
    <section id="contacto" className="py-20 lg:py-28 bg-[#141414]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl pb-10 border-b border-[#393939]">
          <p className="text-xs font-mono tracking-wider text-[#E32636] mb-3">
            CONTACTO
          </p>
          <h2
            className="font-display font-semibold text-white tracking-tight text-balance"
            style={{fontSize: 'clamp(1.75rem, 3vw, 2.5rem)'}}
          >
            Agenda la atención para tu Infiniti en Tijuana
          </h2>
          <p className="mt-3 text-base text-[#BFC3C7] leading-relaxed">
            Comunícate directamente por teléfono o WhatsApp, consulta nuestra ubicación o prepara
            tu solicitud en línea.
          </p>
        </div>

        {/* Top Row: Direct Contact Card + Editable Info & Visual Contact Form */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Direct Phone & WhatsApp Card + Address & Editable Hours */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Dedicated Contact Card: Phone & WhatsApp */}
            <div className="bg-[#1F1F1F] border border-[#393939] rounded-sm p-6 sm:p-7">
              <div className="pb-5 border-b border-[#393939]">
                <h3 className="font-display text-xl font-semibold text-white">
                  {BUSINESS_CONFIG.nombre}
                </h3>
                <p className="mt-1 text-sm text-[#BFC3C7]">
                  Atención directa para propietarios de Infiniti
                </p>
              </div>

              <div className="mt-5 space-y-5">
                {/* Phone */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-sm bg-[#171717] border border-[#393939] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-[#E32636]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-[#BFC3C7]">TELÉFONO</p>
                    <a
                      href={BUSINESS_CONFIG.telefonoHref}
                      className="mt-0.5 inline-block text-lg font-display font-semibold text-white hover:text-[#E32636] transition-colors font-tabular"
                    >
                      {BUSINESS_CONFIG.telefonoDisplay}
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-sm bg-[#171717] border border-[#393939] flex items-center justify-center shrink-0">
                    <WhatsAppIcon className="w-4 h-4 text-[#E32636]" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-[#BFC3C7]">WHATSAPP</p>
                    <a
                      href={whatsappDirectHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block text-lg font-display font-semibold text-white hover:text-[#E32636] transition-colors font-tabular"
                    >
                      {BUSINESS_CONFIG.whatsappDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* Functional Call & WhatsApp Action Buttons */}
              <div className="mt-6 pt-5 border-t border-[#393939] grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={BUSINESS_CONFIG.telefonoHref}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-medium text-white bg-[#171717] hover:bg-[#2a2a2a] border border-[#393939] hover:border-[#BFC3C7] rounded-sm transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E32636]"
                >
                  <Phone className="w-4 h-4 text-[#BFC3C7]" aria-hidden="true" />
                  <span>Llamar ahora</span>
                </a>

                <a
                  href={whatsappDirectHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-medium text-white bg-[#E32636] hover:bg-[#c81e2d] rounded-sm transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Enviar WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Address Summary & Editable Business Hours Card */}
            <div className="bg-[#1F1F1F] border border-[#393939] rounded-sm p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="w-5 h-5 text-[#E32636] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-mono text-[#BFC3C7]">DIRECCIÓN DEL TALLER</p>
                  <p className="mt-1 text-sm sm:text-base text-white leading-snug">
                    {BUSINESS_CONFIG.direccionCompleta}
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-[#393939] flex items-start gap-3.5">
                <Clock
                  className="w-5 h-5 text-[#E32636] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div className="w-full">
                  <p className="text-xs font-mono text-[#BFC3C7] mb-2">
                    HORARIOS DE ATENCIÓN
                  </p>
                  <dl className="space-y-1.5 text-sm">
                    {BUSINESS_CONFIG.horariosEditables.map((slot) => (
                      <div
                        key={slot.dias}
                        className="flex items-baseline justify-between gap-4"
                      >
                        <dt className="text-[#BFC3C7]">{slot.dias}</dt>
                        <dd className="text-white/90 text-right">{slot.horas}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-2.5 text-xs text-[#BFC3C7]">
                    {BUSINESS_CONFIG.horariosNota}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Contact Form */}
          <div className="lg:col-span-7 bg-[#1F1F1F] border border-[#393939] rounded-sm p-6 sm:p-8 flex flex-col justify-center">
            {submittedData ? (
              <div className="py-6 space-y-6" role="status" aria-live="polite">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2
                    className="w-6 h-6 text-[#BFC3C7] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      Solicitud lista para envío
                    </h3>
                    <p className="mt-1 text-sm text-[#BFC3C7]">
                      Validamos tus datos correctamente. Puedes enviar esta ficha directamente por
                      WhatsApp a {BUSINESS_CONFIG.nombre} para recibir atención más rápida.
                    </p>
                  </div>
                </div>

                <div className="bg-[#171717] border border-[#393939] rounded-sm p-5 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#BFC3C7]">Nombre</span>
                    <span className="text-white font-medium text-right">
                      {submittedData.nombre}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#BFC3C7]">Teléfono</span>
                    <span className="text-white font-tabular text-right">
                      {submittedData.telefono}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#BFC3C7]">Vehículo</span>
                    <span className="text-white text-right">{submittedData.modelo}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#BFC3C7]">Servicio</span>
                    <span className="text-white text-right">{submittedData.servicio}</span>
                  </div>
                  <div className="pt-2.5 border-t border-[#393939]">
                    <span className="block text-xs font-mono text-[#BFC3C7] mb-1">
                      MENSAJE
                    </span>
                    <p className="text-white leading-relaxed">{submittedData.mensaje}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={whatsappSummaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 text-sm font-medium text-white bg-[#E32636] hover:bg-[#c81e2d] rounded-sm transition-colors duration-150"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Enviar solicitud por WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center min-h-[44px] px-5 py-3 text-sm font-medium text-[#BFC3C7] hover:text-white border border-[#393939] rounded-sm transition-colors duration-150"
                  >
                    Editar o nueva consulta
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="pb-4 border-b border-[#393939]">
                  <h3 className="font-display text-xl font-semibold text-white">
                    Formulario de contacto
                  </h3>
                  <p className="mt-1 text-sm text-[#BFC3C7]">
                    Prepara tu consulta para diagnóstico, mantenimiento o revisión general.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-nombre"
                      className="block text-xs font-mono text-[#BFC3C7] mb-2"
                    >
                      NOMBRE COMPLETO
                    </label>
                    <input
                      id="contact-nombre"
                      type="text"
                      value={form.nombre}
                      onChange={(e) => {
                        setForm({...form, nombre: e.target.value});
                        if (errors.nombre) setErrors({...errors, nombre: undefined});
                      }}
                      placeholder="Ej. Carlos Mendoza"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-white bg-[#171717] border border-[#393939] focus:border-[#E32636] focus:outline-none rounded-sm placeholder:text-[#737373] transition-colors"
                    />
                    {errors.nombre && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#ff6b78]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.nombre}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-telefono"
                      className="block text-xs font-mono text-[#BFC3C7] mb-2"
                    >
                      TELÉFONO O WHATSAPP
                    </label>
                    <input
                      id="contact-telefono"
                      type="tel"
                      value={form.telefono}
                      onChange={(e) => {
                        setForm({...form, telefono: e.target.value});
                        if (errors.telefono) setErrors({...errors, telefono: undefined});
                      }}
                      placeholder="Ej. 664 176 8310"
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-white bg-[#171717] border border-[#393939] focus:border-[#E32636] focus:outline-none rounded-sm placeholder:text-[#737373] transition-colors font-tabular"
                    />
                    {errors.telefono && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#ff6b78]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.telefono}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-modelo"
                      className="block text-xs font-mono text-[#BFC3C7] mb-2"
                    >
                      MODELO INFINITI
                    </label>
                    <select
                      id="contact-modelo"
                      value={form.modelo}
                      onChange={(e) => setForm({...form, modelo: e.target.value})}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-white bg-[#171717] border border-[#393939] focus:border-[#E32636] focus:outline-none rounded-sm transition-colors"
                    >
                      {INFINITI_MODELS.map((m) => (
                        <option key={m.id} value={m.name}>
                          {m.name} ({m.chassis})
                        </option>
                      ))}
                      <option value="Otro modelo Infiniti">
                        Otro modelo Infiniti (Q70, M37, QX80, etc.)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-servicio"
                      className="block text-xs font-mono text-[#BFC3C7] mb-2"
                    >
                      SERVICIO DE INTERÉS
                    </label>
                    <select
                      id="contact-servicio"
                      value={form.servicio}
                      onChange={(e) => setForm({...form, servicio: e.target.value})}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-white bg-[#171717] border border-[#393939] focus:border-[#E32636] focus:outline-none rounded-sm transition-colors"
                    >
                      {INFINITI_SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-mensaje"
                    className="block text-xs font-mono text-[#BFC3C7] mb-2"
                  >
                    DETALLES DEL VEHÍCULO O SÍNTOMA
                  </label>
                  <textarea
                    id="contact-mensaje"
                    rows={4}
                    value={form.mensaje}
                    onChange={(e) => {
                      setForm({...form, mensaje: e.target.value});
                      if (errors.mensaje) setErrors({...errors, mensaje: undefined});
                    }}
                    placeholder="Indica año del vehículo, kilometraje aproximado o cualquier código / síntoma que presente..."
                    className="w-full px-3.5 py-2.5 text-sm text-white bg-[#171717] border border-[#393939] focus:border-[#E32636] focus:outline-none rounded-sm placeholder:text-[#737373] transition-colors resize-y"
                  />
                  {errors.mensaje && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#ff6b78]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.mensaje}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 text-sm font-medium text-white bg-[#E32636] hover:bg-[#c81e2d] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Preparar solicitud de cita</span>
                  </button>

                  <span className="text-xs text-[#BFC3C7]">
                    Colonia Las Cumbres · Tijuana, Baja California
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Full-Width Google Maps Section Below */}
        <div className="mt-8">
          <WorkshopMap />
        </div>
      </div>
    </section>
  );
}
