import type { Metadata } from "next";
import Image from "next/image";
import {
  Handshake,
  Scale,
  Star,
  CheckCircle,
  Gavel,
  type LucideIcon,
} from "lucide-react";
import { Container, Section, SectionHeader } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { VideoEmbed } from "@/components/ui/video-embed";
import { CtaBanner } from "@/components/ui/cta-banner";
import { companyValues, videos } from "@/data/site";

export const metadata: Metadata = {
  title: "Quiénes somos",
  description:
    "HYDROCELL S.A.S. es una empresa antioqueña pionera en el uso del hidrógeno para la salud, la energía renovable y la protección ambiental.",
};

const valueIcons: Record<string, LucideIcon> = {
  Handshake,
  Scale,
  Star,
  CheckCircle,
  Gavel,
};

export default function QuienesSomosPage() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-mist-50 pb-16 pt-28 sm:pb-24 sm:pt-40">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="animate-fade-up">
              <p className="mb-5 inline-flex items-center rounded-full border border-primary-200 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-primary-700">
                Quiénes somos
              </p>
              <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-ink-900 sm:text-4xl lg:text-5xl">
                HYDROCELL S.A.S. Hidrógeno para tu bienestar y un planeta más
                sano
              </h1>
              <p className="mt-7 text-base leading-relaxed text-ink-700 sm:text-lg">
                HYDROCELL S.A.S. es una empresa antioqueña pionera en el uso del
                hidrógeno para la salud, la energía renovable y la protección
                ambiental. Desarrollamos dispositivos que purifican e hidrogenan
                el agua para promover bienestar, hidratación y vitalidad,
                combinando innovación tecnológica con cuidado personal.
              </p>
              <p className="mt-5 text-base leading-relaxed text-ink-700 sm:text-lg">
                Con la experiencia adquirida en la fabricación de generadores de
                gas oxi-hidrógeno (HHO), hoy aplicamos ese conocimiento para
                mejorar la vida de las personas. Nuestras soluciones limpias y
                sostenibles reducen emisiones y consumo, impulsando un estilo de
                vida más saludable y consciente.
              </p>
            </div>
            <div className="animate-fade-up-delayed">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-card shadow-card-hover">
                <Image
                  src="/images/nosotros.jpg"
                  alt="Técnico de Hydrocell ensamblando un generador de hidrógeno"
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

      {/* ============ HISTORIA ============ */}
      <Section tone="mist">
        <div className="mx-auto max-w-3xl">
          <SectionHeader eyebrow="Desde Antioquia para el mundo" title="Nuestra historia" />
          <Reveal className="space-y-5">
            <p className="text-base leading-relaxed text-ink-700 sm:text-lg">
              Todo comenzó con una inquietud personal. Cuando Luis Eduardo
              Higuita, fundador de Hydrocell, buscaba optimizar su motocicleta y
              descubrió un vacío en tecnologías limpias en Colombia.
            </p>
            <p className="text-base leading-relaxed text-ink-700 sm:text-lg">
              Así nació Hydrocell, con la visión de diseñar soluciones que
              mejoren motores de combustión y promuevan la salud humana.
            </p>
            <p className="text-base leading-relaxed text-ink-700 sm:text-lg">
              Hoy, somos una empresa 100% colombiana que desarrolla tecnología
              basada en hidrógeno verde: sistemas para descarbonizar motores y
              dispositivos antioxidantes que mejoran el bienestar.
            </p>
            <p className="text-base leading-relaxed text-ink-700 sm:text-lg">
              Creemos en el poder de la ciencia para transformar el mundo,
              cuidar el planeta y elevar la calidad de vida. Porque donde otros
              ven una molécula, nosotros vemos futuro.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* ============ VALORES ============ */}
      <Section tone="white">
        <SectionHeader eyebrow="Lo que nos guía" title="Valores y Principios" />
        <RevealGroup
          className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
          stagger={0.06}
        >
          {companyValues.map((value) => {
            const Icon = valueIcons[value.icon] ?? Star;
            return (
              <RevealItem
                key={value.title}
                className="rounded-card border border-line bg-white p-7 text-center shadow-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-card-hover sm:p-8"
              >
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-ink-900">
                  {value.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-500 sm:text-base">
                  {value.body}
                </p>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Section>

      {/* ============ VIDEO ============ */}
      <Section tone="mist">
        <SectionHeader eyebrow="Conócenos" title="Hydrocell en video" />
        <Reveal className="mx-auto max-w-4xl">
          <VideoEmbed
            youtubeId={videos.quienesSomos}
            title="Conoce a Hydrocell"
          />
        </Reveal>
      </Section>

      <CtaBanner
        headline="¿Quieres vivir más saludablemente?"
        sub="Empieza hoy con Hydrocell. Escríbenos y te contamos todo sobre el hidrógeno molecular."
        buttonLabel="Pide información"
        message="¡Hola! Me gustaría conocer más sobre Hydrocell y sus productos."
      />
    </>
  );
}
