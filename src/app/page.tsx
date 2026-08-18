import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Atom,
  BatteryLow,
  Brain,
  Droplets,
  Dumbbell,
  Flame,
  HeartCrack,
  Hourglass,
  MapPin,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Wind,
  Zap,
} from "lucide-react";
import { Container, Section, SectionHeader } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { VideoEmbed } from "@/components/ui/video-embed";
import { CtaBanner } from "@/components/ui/cta-banner";
import { WhatsAppCta } from "@/components/ui/whatsapp-cta";
import { TrustBar } from "@/components/trust/trust-bar";
import { ProductCard } from "@/components/product/product-card";
import { products, productCategories } from "@/data/products";
import {
  locations,
  mapEmbedSrc,
  mapLinkHref,
  videos,
} from "@/data/site";

/** Bullets originales de la sección "Somos esencia" */
const esenciaBullets = [
  "La pureza del agua que eliges determina la vitalidad con la que vives.",
  "La verdadera prevención comienza con decisiones conscientes.",
  "Invertir en salud es una elección inteligente, no un gasto.",
  "El agua contenida en plástico perdió su vitalidad; el agua viva se elige en casa.",
];

/**
 * Efectos del estrés oxidativo. Solo asociaciones respaldadas por la
 * literatura que ya cita la página de evidencia científica — se usa
 * "se asocia / se relaciona", nunca promesas de curación.
 */
const oxidativeProblems = [
  {
    icon: Hourglass,
    title: "Envejecimiento prematuro",
    body: "El daño de los radicales libres acelera el deterioro de la piel y las células: es uno de los motores del envejecimiento.",
  },
  {
    icon: BatteryLow,
    title: "Fatiga constante",
    body: "Células bajo estrés oxidativo producen menos energía. El cansancio deja de ser puntual y se vuelve rutina.",
  },
  {
    icon: Flame,
    title: "Inflamación crónica",
    body: "El exceso de radicales libres alimenta procesos inflamatorios sostenidos, el terreno común de muchas enfermedades.",
  },
  {
    icon: ShieldAlert,
    title: "Defensas debilitadas",
    body: "La oxidación desgasta el sistema inmune y deja al organismo más expuesto ante cualquier amenaza.",
  },
  {
    icon: HeartCrack,
    title: "Riesgo cardiovascular",
    body: "La oxidación del colesterol y el daño en los vasos sanguíneos están asociados a problemas del corazón.",
  },
  {
    icon: Brain,
    title: "Desgaste cognitivo",
    body: "El cerebro es especialmente sensible al estrés oxidativo, relacionado en los estudios con el deterioro neuronal.",
  },
];

/** Para qué sirve el H₂ — mismos beneficios originales de la página Terapia con H₂. */
const hydrogenAnswers = [
  {
    icon: Atom,
    title: "Potente acción antioxidante",
    body: "Neutraliza los radicales libres dañinos y protege las células del estrés oxidativo.",
  },
  {
    icon: ShieldCheck,
    title: "Reduce la inflamación",
    body: "Ayuda a disminuir procesos inflamatorios en el organismo de forma natural.",
  },
  {
    icon: Dumbbell,
    title: "Mejora la recuperación física",
    body: "Acelera la recuperación muscular y reduce la fatiga después del ejercicio.",
  },
  {
    icon: Zap,
    title: "Aumenta la energía y vitalidad",
    body: "Optimiza la función celular mejorando los niveles de energía y el bienestar general.",
  },
];

/** Categorías para la rejilla de exploración (estructura tipo piurify). */
const categoryMeta: Record<
  (typeof productCategories)[number],
  { icon: typeof Droplets; blurb: string; anchor: string }
> = {
  "Agua hidrogenada": {
    icon: Droplets,
    blurb:
      "Hidrogenadores y equipos que enriquecen tu agua con hidrógeno molecular en casa.",
    anchor: "agua-hidrogenada",
  },
  "Terapia respiratoria": {
    icon: Wind,
    blurb:
      "Generadores de hidrógeno para inhalación y acompañamiento del bienestar respiratorio.",
    anchor: "terapia-respiratoria",
  },
  "Bienestar y relajación": {
    icon: Sparkles,
    blurb:
      "Dispositivos pensados para la relajación y el cuidado personal con hidrógeno.",
    anchor: "bienestar-y-relajacion",
  },
};

export default function HomePage() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-mist-50 pb-20 pt-28 sm:pb-28 sm:pt-36 lg:pt-44">
        <Container className="relative">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
            <div className="animate-fade-up text-center lg:text-left">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white px-4 py-1.5 text-sm font-medium text-primary-700">
                <Droplets className="h-4 w-4" aria-hidden="true" />
                Innovación y bienestar en cada gota
              </p>
              <h1 className="font-display text-5xl font-bold leading-[1.06] tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
                Hidrógeno para la vida
              </h1>
              <p className="mx-auto mt-6 max-w-lg text-xl leading-relaxed text-ink-700 lg:mx-0">
                Respira mejor, vive mejor. Conoce la tecnología Hydrocell de
                hidrógeno molecular para tu agua y tu bienestar.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <WhatsAppCta
                  label="Pide información"
                  message="¡Hola! Me gustaría recibir información sobre los productos Hydrocell."
                />
                <Link
                  href="/productos"
                  className="inline-flex h-14 items-center justify-center gap-2 rounded-btn border border-line bg-white px-8 text-base font-semibold text-ink-900 transition-colors hover:border-primary-500 hover:text-primary-700"
                >
                  Ver productos
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="relative animate-fade-up-delayed">
              <div className="relative aspect-[4/3] overflow-hidden rounded-card shadow-card-hover">
                <Image
                  src="/images/hero.png"
                  alt="Mujer respirando con un equipo de terapia de hidrógeno Hydrocell"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-5 left-5 rounded-2xl border border-line bg-white/95 px-5 py-4 shadow-card backdrop-blur sm:left-8">
                <p className="font-display text-sm font-semibold text-ink-900">
                  H₂ · Hidrógeno molecular
                </p>
                <p className="mt-0.5 text-xs text-ink-500">
                  El antioxidante más pequeño de la naturaleza
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ============ CONFIANZA ============ */}
      <Section tone="white" className="border-y border-line !py-14 sm:!py-16">
        <TrustBar />
      </Section>

      {/* ============ EL PROBLEMA: ESTRÉS OXIDATIVO ============ */}
      <Section tone="mist">
        <SectionHeader
          eyebrow="El enemigo silencioso"
          title="Lo que el estrés oxidativo le hace a tu cuerpo"
          description="La contaminación, el estrés y los malos hábitos generan radicales libres que se acumulan sin que lo notes. La ciencia asocia ese desgaste — el estrés oxidativo — con muchos de los males de la vida moderna."
        />
        <RevealGroup
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
          stagger={0.05}
        >
          {oxidativeProblems.map((item) => (
            <RevealItem
              key={item.title}
              className="rounded-card border border-line bg-white p-7 shadow-card sm:p-8"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-mist-100 text-ink-500">
                <item.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-ink-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">
                {item.body}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal className="mt-12 text-center">
          <Link
            href="/evidencia_cientifica"
            className="inline-flex items-center gap-1.5 text-base font-semibold text-primary-700 transition-colors hover:text-primary-600"
          >
            Consulta los estudios en nuestra sección de evidencia científica
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </Section>

      {/* ============ LA RESPUESTA: HIDRÓGENO MOLECULAR ============ */}
      <Section tone="primary-tint" className="!py-16 sm:!py-20">
        <SectionHeader
          eyebrow="La buena noticia"
          title="El hidrógeno actúa donde empieza el problema"
          description="Por ser el antioxidante más pequeño de la naturaleza, el H₂ llega hasta el interior de tus células y ayuda a neutralizar los radicales libres. Prevenir antes que curar empieza por lo que bebes y respiras."
          className="!mb-10 sm:!mb-12"
        />
        <RevealGroup
          className="mx-auto grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6"
          stagger={0.06}
        >
          {hydrogenAnswers.map((item) => (
            <RevealItem
              key={item.title}
              className="flex items-start gap-4 rounded-card border border-line bg-white p-6 shadow-card"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                <item.icon className="h-5.5 w-5.5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-base font-semibold text-ink-900">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-500">
                  {item.body}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal className="mt-10 text-center">
          <Link
            href="/terapia_con_h"
            className="inline-flex h-14 items-center justify-center gap-2 rounded-btn bg-primary-600 px-8 text-base font-semibold text-white shadow-sm transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-md"
          >
            Descubre la terapia con H₂
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </Reveal>
      </Section>

      {/* ============ EXPLORA POR CATEGORÍA ============ */}
      <Section tone="white">
        <SectionHeader
          eyebrow="Explora por categoría"
          title="Encuentra la solución para ti"
          description="Nuestros dispositivos de hidrógeno, organizados según lo que buscas para tu bienestar."
        />
        <RevealGroup
          className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8"
          stagger={0.06}
        >
          {productCategories.map((category) => {
            const meta = categoryMeta[category];
            const count = products.filter((p) => p.category === category).length;
            const Icon = meta.icon;
            return (
              <RevealItem key={category} className="h-full">
                <Link
                  href={`/productos#${meta.anchor}`}
                  className="group flex h-full flex-col rounded-card border border-line bg-white p-8 shadow-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-card-hover"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold text-ink-900 transition-colors group-hover:text-primary-700">
                    {category}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-500">
                    {meta.blurb}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700">
                    Ver {count} {count === 1 ? "producto" : "productos"}
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Section>

      {/* ============ SOMOS ESENCIA ============ */}
      <Section tone="mist">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="order-2 lg:order-1">
            <div className="relative aspect-[4/5] max-h-[560px] w-full overflow-hidden rounded-card shadow-card">
              <Image
                src="/images/esencia.png"
                alt="Hombre bebiendo agua al aire libre durante el atardecer"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div className="order-1 lg:order-2">
            <SectionHeader
              eyebrow="Nuestra filosofía"
              title="Somos esencia. Somos lo que bebemos."
              description="Si priorizas tu bienestar y el equilibrio con el entorno, comprendes que:"
              align="left"
              className="mb-8"
            />
            <RevealGroup className="space-y-5">
              {esenciaBullets.map((item) => (
                <RevealItem key={item} className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-700">
                    <Droplets className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="text-base leading-relaxed text-ink-700">{item}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </Section>

      {/* ============ PRODUCTOS DESTACADOS ============ */}
      <Section tone="white" id="productos">
        <SectionHeader
          eyebrow="Catálogo"
          title="Nuestros productos"
          description="Dispositivos de terapia con hidrógeno diseñados para tu bienestar diario."
        />
        <RevealGroup
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
          stagger={0.05}
        >
          {products.slice(0, 8).map((product) => (
            <RevealItem key={product.slug} className="h-full">
              <ProductCard product={product} />
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal className="mt-14 text-center">
          <Link
            href="/productos"
            className="inline-flex h-14 items-center justify-center gap-2 rounded-btn border border-line bg-white px-8 text-base font-semibold text-ink-900 transition-colors hover:border-primary-500 hover:text-primary-700"
          >
            Ver todos los productos
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </Reveal>
      </Section>

      {/* ============ SOBRE NOSOTROS ============ */}
      <Section tone="mist">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeader
              eyebrow="Sobre nosotros"
              title="Bienestar integral con el poder del hidrógeno"
              align="left"
              className="mb-6"
            />
            <Reveal>
              <p className="text-base leading-relaxed text-ink-700 sm:text-lg">
                En Hydrocell somos una empresa dedicada al bienestar integral,
                especializada en purificadores de agua con hidrógeno y terapias
                respiratorias que promueven una vida más saludable y equilibrada.
              </p>
              <p className="mt-5 text-base leading-relaxed text-ink-700 sm:text-lg">
                Nuestra misión es acercar a las personas a soluciones innovadoras
                y naturales que fortalezcan la salud, aumenten la energía y
                mejoren la calidad de vida. Creemos que respirar y consumir
                pureza es el primer paso para vivir plenamente.
              </p>
              <Link
                href="/quienes_somos"
                className="mt-8 inline-flex h-14 items-center gap-2 rounded-btn bg-primary-600 px-7 text-base font-semibold text-white shadow-sm transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-md"
              >
                Conócenos
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-card shadow-card">
              <Image
                src="/images/nosotros.jpg"
                alt="Técnico de Hydrocell ensamblando un generador de hidrógeno en el taller de Medellín"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ============ VIDEO ============ */}
      <Section tone="white">
        <SectionHeader
          eyebrow="Conócenos en video"
          title="Descubre el poder del hidrógeno"
        />
        <Reveal className="mx-auto max-w-4xl">
          <VideoEmbed
            youtubeId={videos.home}
            title="Hydrocell — Hidrógeno para la vida"
          />
        </Reveal>
      </Section>

      {/* ============ VISÍTANOS ============ */}
      <Section tone="mist" id="visitanos">
        <SectionHeader
          eyebrow="Nuestras sedes"
          title="¡Visítanos!"
          description="Estamos en tres puntos del Valle de Aburrá. Acércate a la sede que te quede más cerca y conoce los equipos en persona."
        />
        <RevealGroup className="grid gap-8 lg:grid-cols-3">
          {locations.map((location) => (
            <RevealItem
              key={location.id}
              className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-white shadow-card"
            >
              <iframe
                src={mapEmbedSrc(location.mapQuery)}
                title={`Mapa de la sede de Hydrocell en ${location.name}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[260px] w-full border-0 sm:h-[300px]"
              />
              <div className="flex flex-1 flex-col gap-5 p-6 sm:p-7">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-primary-600"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink-900">
                      {location.name}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-500">
                      {location.address}
                    </p>
                  </div>
                </div>
                <a
                  href={mapLinkHref(location.mapQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex h-12 w-full items-center justify-center gap-2 rounded-btn border border-line bg-white px-6 text-sm font-semibold text-ink-900 transition-colors hover:border-primary-500 hover:text-primary-700"
                >
                  Cómo llegar
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      {/* ============ CTA FINAL ============ */}
      <CtaBanner
        headline="¿Listo para transformar tu agua y tu bienestar?"
        sub="Escríbenos por WhatsApp y te asesoramos de forma personalizada sobre el hidrógeno molecular y nuestros dispositivos."
        buttonLabel="Pide información"
        message="¡Hola! Me gustaría recibir información sobre los productos Hydrocell."
      />
    </>
  );
}
