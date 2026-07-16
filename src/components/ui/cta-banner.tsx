import { Container } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { WhatsAppCta } from "@/components/ui/whatsapp-cta";

/**
 * Banda CTA reutilizable. Sitio informativo: el único llamado a la acción
 * abre WhatsApp. `message` permite un mensaje contextual por página/producto.
 * Estilo plano y clínico (banda turquesa sólida, sin degradado recargado).
 */
export function CtaBanner({
  headline,
  sub,
  buttonLabel = "Escríbenos por WhatsApp",
  message,
}: {
  headline: string;
  sub?: string;
  buttonLabel?: string;
  message?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-primary-800 py-20 sm:py-24">
      {/* Halo tenue de un solo color — sin arcoíris */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary-600/40 blur-3xl"
      />
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
            {headline}
          </h2>
          {sub && (
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-primary-100 sm:text-lg">
              {sub}
            </p>
          )}
          <div className="mt-10 flex justify-center">
            <WhatsAppCta
              variant="onColor"
              size="xl"
              label={buttonLabel}
              message={message}
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
