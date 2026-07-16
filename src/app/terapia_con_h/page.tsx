import type { Metadata } from "next";
import Image from "next/image";
import { Atom, Flame, Dumbbell, Zap } from "lucide-react";
import { Container, Section, SectionHeader } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { VideoEmbed } from "@/components/ui/video-embed";
import { CtaBanner } from "@/components/ui/cta-banner";
import { videos } from "@/data/site";

export const metadata: Metadata = {
  title: "Terapia de Hidrógeno: Renovación Celular",
  description:
    "La terapia de hidrógeno es un tratamiento innovador que utiliza hidrógeno molecular (H₂) por inhalación o consumo de agua hidrogenada, ayudando a neutralizar los radicales libres y reducir la inflamación.",
};

/** Beneficios (contenido original de la página Terapia con H++) */
const beneficios = [
  {
    icon: Atom,
    title: "Potente acción antioxidante",
    body: "Neutraliza los radicales libres dañinos y protege las células del estrés oxidativo.",
  },
  {
    icon: Flame,
    title: "Reduce la inflamación",
    body: "Ayuda a disminuir procesos inflamatorios en el organismo de forma natural.",
  },
  {
    icon: Dumbbell,
    title: "Mejora la recuperación física",
    body: "Acelera la recuperación muscular y reduce la fatiga después del ejercicio o actividad intensa.",
  },
  {
    icon: Zap,
    title: "Aumenta la energía y vitalidad",
    body: "Optimiza la función celular mejorando los niveles de energía y el bienestar general.",
  },
];

/** Proceso (contenido original, 4 pasos) */
const proceso = [
  {
    step: "1",
    title: "Preparación",
    body: "El paciente se sienta en una posición cómoda en un entorno relajado.",
  },
  {
    step: "2",
    title: "Conexión",
    body: "Se coloca una cánula nasal conectada al generador de hidrógeno.",
  },
  {
    step: "3",
    title: "Inhalación",
    body: "La persona respira normalmente mientras el gas hidrógeno fluye a baja presión. La duración varía entre 20 y 60 minutos, según el protocolo.",
  },
  {
    step: "4",
    title: "Finalización",
    body: "Se retira la cánula y no se requiere recuperación especial. En algunos casos, se complementa con agua hidrogenada o baños de hidrógeno.",
  },
];

export default function TerapiaPage() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-mist-50 pb-16 pt-28 sm:pb-24 sm:pt-40">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="animate-fade-up">
              <p className="mb-5 inline-flex items-center rounded-full border border-primary-200 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-primary-700">
                Terapia con H₂
              </p>
              <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
                Terapia de Hidrógeno:{" "}
                <span className="text-primary-600">Renovación Celular</span>
              </h1>
              <p className="mt-7 text-base leading-relaxed text-ink-700 sm:text-lg">
                La terapia de hidrógeno es un tratamiento innovador que utiliza
                hidrógeno molecular (H₂) por inhalación o consumo de agua
                hidrogenada. Este poderoso antioxidante actúa a nivel celular,
                ayudando a neutralizar los radicales libres, reducir la
                inflamación y promover la recuperación del organismo de forma
                natural.
              </p>
            </div>
            <div className="animate-fade-up-delayed">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-card shadow-card-hover">
                <Image
                  src="/images/terapia-hero.png"
                  alt="Mujer en una sesión de terapia de inhalación de hidrógeno con cánula nasal"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ============ BENEFICIOS ============ */}
      <Section tone="mist">
        <SectionHeader eyebrow="¿Por qué hidrógeno?" title="Beneficios" />
        <RevealGroup
          className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8"
          stagger={0.06}
        >
          {beneficios.map((b) => (
            <RevealItem
              key={b.title}
              className="flex items-start gap-5 rounded-2xl border border-mist-200 bg-white p-7 shadow-card sm:p-8"
            >
              <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-primary-50 p-3 text-primary-600">
                <b.icon className="h-7 w-7" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-ink-900 sm:text-xl">
                  {b.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500 sm:text-base">
                  {b.body}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* ============ PROCESO ============ */}
      <Section tone="white">
        <SectionHeader
          eyebrow="Así funciona una sesión"
          title="Proceso"
        />
        <RevealGroup className="mx-auto max-w-3xl space-y-6" stagger={0.08}>
          {proceso.map((p) => (
            <RevealItem key={p.step} className="flex items-start gap-5 sm:gap-7">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-600 font-display text-lg font-bold text-white shadow-sm sm:h-14 sm:w-14 sm:text-xl">
                {p.step}
              </span>
              <div className="rounded-card border border-line bg-white p-6 shadow-card sm:p-7">
                <h3 className="font-display text-lg font-semibold text-ink-900">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500 sm:text-base">
                  {p.body}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* ============ VIDEO ============ */}
      <Section tone="mist">
        <SectionHeader eyebrow="Míralo en acción" title="La terapia en video" />
        <Reveal className="mx-auto max-w-4xl">
          <VideoEmbed
            youtubeId={videos.terapia}
            title="Terapia de hidrógeno Hydrocell"
          />
        </Reveal>
      </Section>

      <CtaBanner
        headline="Tu bienestar comienza con una respiración. Descubre el poder del hidrógeno hoy."
        sub="Escríbenos por WhatsApp y te contamos cómo es una sesión de terapia con hidrógeno."
        buttonLabel="Pide información"
        message="¡Hola! Me interesa la terapia de hidrógeno. ¿Me pueden dar más información?"
      />
    </>
  );
}
