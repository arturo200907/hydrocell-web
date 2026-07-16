import type { Metadata } from "next";
import { ExternalLink, FlaskConical } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { CtaBanner } from "@/components/ui/cta-banner";
import { evidenceIntro, evidenceLinks } from "@/data/site";

export const metadata: Metadata = {
  title: "Evidencia científica",
  description: evidenceIntro,
};

/** Etiqueta legible a partir del dominio del enlace. */
function labelFor(url: string) {
  const { hostname, pathname } = new URL(url);
  const domain = hostname.replace(/^www\./, "");
  const slug = pathname
    .split("/")
    .filter(Boolean)
    .pop()
    ?.replace(/[-_]/g, " ")
    .replace(/\.\w+$/, "");
  return { domain, slug };
}

export default function EvidenciaPage() {
  return (
    <>
      <section className="bg-mist-50 pb-4 pt-32 sm:pt-40">
        <SectionHeader
          eyebrow="Respaldo y transparencia"
          title="Estudios y organizaciones médicas"
          description={evidenceIntro}
          className="mx-auto max-w-3xl px-5 text-center"
        />
      </section>

      <Section tone="white" className="!pt-8">
        <RevealGroup
          className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6"
          stagger={0.04}
        >
          {evidenceLinks.map((url) => {
            const { domain, slug } = labelFor(url);
            return (
              <RevealItem key={url} className="h-full">
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full items-start gap-4 rounded-card border border-line bg-white p-6 shadow-card transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-primary-300 hover:shadow-card-hover"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                    <FlaskConical className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex min-w-0 items-center gap-2 font-display text-base font-semibold text-ink-900 transition-colors group-hover:text-primary-700">
                      <span className="truncate">{domain}</span>
                      <ExternalLink
                        className="h-4 w-4 shrink-0 text-ink-300"
                        aria-hidden="true"
                      />
                    </span>
                    {slug && (
                      <span className="mt-1 block truncate text-sm capitalize text-ink-500">
                        {slug}
                      </span>
                    )}
                  </span>
                </a>
              </RevealItem>
            );
          })}
        </RevealGroup>
        <p className="mx-auto mt-12 max-w-2xl text-center text-sm leading-relaxed text-ink-400">
          Los enlaces anteriores dirigen a sitios externos independientes de
          Hydrocell.
        </p>
      </Section>

      <CtaBanner
        headline="¿Tienes preguntas sobre la terapia con hidrógeno?"
        sub="Escríbenos por WhatsApp y te compartimos toda la información."
        buttonLabel="Pide información"
        message="¡Hola! Tengo preguntas sobre la terapia con hidrógeno molecular."
      />
    </>
  );
}
