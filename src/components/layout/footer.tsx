import Link from "next/link";
import { MapPin } from "lucide-react";
import { locations, mapLinkHref, nav, site, whatsappLink } from "@/data/site";
import { Logo } from "@/components/layout/logo";
import { Container } from "@/components/ui/section";
import { WhatsAppIcon } from "@/components/ui/whatsapp-cta";

/* Glifos de redes sociales (lucide ya no incluye iconos de marcas) */
function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047v-2.66c0-3.026 1.792-4.697 4.533-4.697 1.313 0 2.686.236 2.686.236v2.971H15.83c-1.491 0-1.956.93-1.956 1.886v2.264h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.336 3.608 1.311.975.975 1.249 2.242 1.311 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.336 2.633-1.311 3.608-.975.975-2.242 1.249-3.608 1.311-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.336-3.608-1.311-.975-.975-1.249-2.242-1.311-3.608C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.062-1.366.336-2.633 1.311-3.608.975-.975 2.242-1.249 3.608-1.311 1.266-.058 1.646-.07 4.85-.07ZM12 0C8.741 0 8.332.014 7.052.072 5.197.157 3.355.673 2.014 2.014.673 3.355.157 5.197.072 7.052.014 8.332 0 8.741 0 12s.014 3.668.072 4.948c.085 1.855.601 3.697 1.942 5.038 1.341 1.341 3.183 1.857 5.038 1.942C8.332 23.986 8.741 24 12 24s3.668-.014 4.948-.072c1.855-.085 3.697-.601 5.038-1.942 1.341-1.341 1.857-3.183 1.942-5.038.058-1.28.072-1.689.072-4.948s-.014-3.668-.072-4.948c-.085-1.855-.601-3.697-1.942-5.038C20.645.673 18.803.157 16.948.072 15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-mist-200 bg-mist-50">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Marca */}
          <div className="space-y-5">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-ink-500">
              Innovación y bienestar en cada gota. Información sobre dispositivos
              de terapia con hidrógeno para una vida más saludable.
            </p>
            <div className="flex gap-3">
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hydrocell en Facebook"
                className="flex h-11 w-11 items-center justify-center rounded-btn border border-mist-200 bg-white text-ink-500 transition-colors hover:border-primary-500 hover:text-primary-600"
              >
                <FacebookIcon className="h-5 w-5" />
              </a>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hydrocell en Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-btn border border-mist-200 bg-white text-ink-500 transition-colors hover:border-primary-500 hover:text-primary-600"
              >
                <InstagramIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Navegación */}
          <nav aria-label="Enlaces del pie de página">
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-ink-900">
              Navegación
            </h3>
            <ul className="space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink-500 transition-colors hover:text-primary-700"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Visítanos */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-ink-900">
              Visítanos
            </h3>
            <ul className="space-y-4">
              {locations.map((location) => (
                <li key={location.id}>
                  <a
                    href={mapLinkHref(location.mapQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3 text-sm leading-relaxed text-ink-500 transition-colors hover:text-primary-700"
                  >
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-primary-600"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block font-semibold text-ink-900 transition-colors group-hover:text-primary-700">
                        {location.name}
                      </span>
                      {location.address}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-ink-900">
              Contacto
            </h3>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-btn bg-primary-600 px-5 text-sm font-semibold text-white shadow-sm transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-md"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Escríbenos por WhatsApp
            </a>
            <p className="mt-4 text-sm text-ink-500">
              Atención personalizada para resolver todas tus dudas.
            </p>
          </div>
        </div>

        <div className="mt-14 border-t border-mist-200 pt-8">
          <p className="text-center text-xs text-ink-400">{site.copyright}</p>
        </div>
      </Container>
    </footer>
  );
}
