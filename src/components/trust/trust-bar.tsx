import {
  MapPin,
  MessageCircle,
  FlaskConical,
  HeartHandshake,
  HeartPulse,
} from "lucide-react";

/**
 * Franja de confianza. Solo afirma hechos ya presentes en el sitio original:
 * atención por WhatsApp, sedes físicas en Medellín e Itagüí, empresa
 * colombiana y enfoque en evidencia científica (página propia del sitio).
 */
const items = [
  {
    icon: MessageCircle,
    title: "Asesoría personalizada",
    body: "Te acompañamos por WhatsApp antes y después de tu compra.",
  },
  {
    icon: MapPin,
    title: "Sedes físicas",
    body: "Visítanos en Laureles – Estadio y EDS Primax (Medellín) o en Itagüí.",
  },
  {
    icon: FlaskConical,
    title: "Respaldo científico",
    body: "Consulta los estudios sobre hidrógeno molecular en nuestra sección de evidencia.",
  },
  {
    icon: HeartHandshake,
    title: "Empresa 100% colombiana",
    body: "Pioneros en el uso del hidrógeno para la salud y el bienestar.",
  },
];

export function TrustBar() {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col items-center gap-4 text-center">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-600">
          <HeartPulse className="h-7 w-7" aria-hidden="true" />
        </span>
        <div>
          <p className="font-display text-2xl font-bold text-ink-900 sm:text-3xl">
            +5.000 vidas mejoradas
          </p>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-ink-500 sm:text-base">
            Todas estas personas han mejorado su salud significativamente tras
            usar uno de nuestros productos.
          </p>
        </div>
      </div>

      <ul className="grid grid-cols-1 gap-8 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
        {items.map((item) => (
          <li key={item.title} className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
              <item.icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-base font-semibold text-ink-900">
                {item.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-500">{item.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
