import { useEffect } from "react";
import { siteConfig } from "@/site.config";

type Tab = "privacy" | "terms";

export function LegalModal({
  open,
  tab,
  onClose,
  onChangeTab,
}: {
  open: boolean;
  tab: Tab;
  onClose: () => void;
  onChangeTab: (t: Tab) => void;
}) {
  const { legal, contact, business } = siteConfig;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative bg-surface-alt max-w-2xl w-full max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="border-b border-ink/10 px-6 py-4 flex items-center justify-between">
          <div className="flex gap-1">
            <button
              onClick={() => onChangeTab("privacy")}
              className={`px-3 py-1.5 text-xs uppercase tracking-kicker transition-colors ${
                tab === "privacy" ? "bg-brand text-surface-alt" : "text-ink-muted hover:text-ink"
              }`}
            >
              Privacidad
            </button>
            <button
              onClick={() => onChangeTab("terms")}
              className={`px-3 py-1.5 text-xs uppercase tracking-kicker transition-colors ${
                tab === "terms" ? "bg-brand text-surface-alt" : "text-ink-muted hover:text-ink"
              }`}
            >
              Términos
            </button>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 hover:bg-surface flex items-center justify-center text-ink-muted hover:text-ink transition-colors"
            aria-label="Cerrar"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-8 text-sm text-ink font-light leading-relaxed space-y-4">
          {tab === "privacy" ? (
            <>
              <h2 className="font-display italic text-2xl text-brand tracking-ritual">Aviso de privacidad</h2>
              <p className="eyebrow">Última actualización: {new Date().toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" })}</p>

              <p>
                <strong>{legal.companyLegalName}</strong>{legal.rfc ? ` (RFC ${legal.rfc})` : ""},
                con domicilio en {contact.address}, es el responsable del tratamiento de sus datos personales
                conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP).
              </p>

              <h3 className="font-display italic text-lg text-brand mt-6 tracking-ritual">Datos que recabamos</h3>
              <p>
                Nombre, teléfono, correo electrónico, datos de su reserva y cuestionario pre-visita (alergias,
                condiciones médicas, áreas a evitar) con la única finalidad de gestionar su ritual y cuidar su seguridad.
              </p>

              <h3 className="font-display italic text-lg text-brand mt-6 tracking-ritual">Finalidades</h3>
              <ul className="list-disc pl-5 space-y-1">
                <li>Gestión de reservas y atención en el santuario.</li>
                <li>Contacto por WhatsApp, teléfono o correo sobre su reserva.</li>
                <li>Emisión de facturas y cumplimiento de obligaciones fiscales.</li>
                <li>Envío ocasional de promociones y novedades (puede oponerse en cualquier momento).</li>
              </ul>

              <h3 className="font-display italic text-lg text-brand mt-6 tracking-ritual">Derechos ARCO</h3>
              <p>
                Puede acceder, rectificar, cancelar u oponerse al tratamiento de sus datos escribiendo a{" "}
                <a href={`mailto:${legal.privacyContactEmail}`} className="text-brand hover:underline">
                  {legal.privacyContactEmail}
                </a>.
              </p>
            </>
          ) : (
            <>
              <h2 className="font-display italic text-2xl text-brand tracking-ritual">Términos y condiciones</h2>
              <p className="eyebrow">Última actualización: {new Date().toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" })}</p>

              <h3 className="font-display italic text-lg text-brand mt-6 tracking-ritual">1. Reservas y cancelación</h3>
              <p>
                Cancelaciones con 24 horas de anticipación no generan cargo. Menos de 24 horas aplica 50% del costo del ritual.
                No-show (no presentarse sin aviso) cubre el 100%. Se solicita depósito del 50% para rituales signature y 30% para tratamientos individuales.
              </p>

              <h3 className="font-display italic text-lg text-brand mt-6 tracking-ritual">2. Llegada y comportamiento</h3>
              <p>
                Pedimos llegar 15 minutos antes para el ritual pre-cabina (té ceremonial, cambio de atuendo).
                Este es un espacio de silencio: celulares en silencio al entrar. Edad mínima 16 años salvo horarios designados familiares.
              </p>

              <h3 className="font-display italic text-lg text-brand mt-6 tracking-ritual">3. Contraindicaciones</h3>
              <p>
                Primera cita requiere cuestionario pre-visita firmado. Rituales prenatales solo en 2do y 3er trimestre con autorización médica escrita.
                Comunique cualquier alergia, condición cardiovascular, dermatológica o tratamiento médico antes de iniciar.
              </p>

              <h3 className="font-display italic text-lg text-brand mt-6 tracking-ritual">4. Pagos</h3>
              <p>
                Aceptamos tarjeta, efectivo y transferencia. Los precios incluyen IVA. Propina no incluida en cuenta.
              </p>

              <h3 className="font-display italic text-lg text-brand mt-6 tracking-ritual">5. Contacto</h3>
              <p>
                Para dudas escríbenos a{" "}
                <a href={`mailto:${contact.email}`} className="text-brand hover:underline">{contact.email}</a>{" "}
                o por WhatsApp al {contact.whatsappDisplay}.
              </p>
              <p className="text-xs text-ink-muted mt-4">{business.name} se reserva el derecho a modificar estos términos con previo aviso.</p>
            </>
          )}
        </div>

        <div className="border-t border-ink/10 px-6 py-3 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-brand hover:bg-brand-dark text-surface-alt text-xs uppercase tracking-kicker transition-colors duration-700"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
