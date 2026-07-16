import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  MapPin,
  ShieldCheck,
  FlaskConical,
  X,
  Check,
  Droplets,
  Atom,
  Sparkles,
  Zap,
  Leaf,
  Wind,
  HeartPulse,
  Filter,
  type LucideIcon,
} from "lucide-react";
import { Container, Section, SectionHeader } from "@/components/ui/section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { RichText } from "@/components/ui/rich-text";
import { VideoEmbed } from "@/components/ui/video-embed";
import { CtaBanner } from "@/components/ui/cta-banner";
import { WhatsAppCta } from "@/components/ui/whatsapp-cta";
import { ProductCard } from "@/components/product/product-card";
import { getProduct, products } from "@/data/products";

/** Pool de reserva para secciones sin palabra clave reconocida. */
const FALLBACK_SECTION_ICONS: LucideIcon[] = [
  Droplets,
  Atom,
  Sparkles,
  ShieldCheck,
  Zap,
  Leaf,
];

/**
 * Elige un símbolo (icono lucide, SVG en código) para cada sección de
 * contenido según el tema de su encabezado. Sin coincidencia → pool rotativo.
 */
function sectionIcon(heading: string, index: number): LucideIcon {
  const h = heading
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
  const rules: [RegExp, LucideIcon][] = [
    [/respir|pulmon|inhal|nasal|canula/, Wind],
    [/piel|facial|belleza|rejuven|arrug|colageno|poro/, Sparkles],
    [/hidrogen|molecul|antioxidant|oxidativ|radical/, Atom],
    [/energi|recuperac|muscul|deport|vitalidad|fatiga|rendimiento/, Zap],
    [/filtr|purifica|mineral|alcalin|dura|remineraliz/, Filter],
    [/proteg|cuida|segur|salud|bienestar|beneficio|inmun/, HeartPulse],
    [/natural|planeta|ambient|verde|sosten|ecolog/, Leaf],
    [/agua|vaso|hidrata|bebe|sorbo|pura|frescura/, Droplets],
  ];
  for (const [re, icon] of rules) if (re.test(h)) return icon;
  return FALLBACK_SECTION_ICONS[index % FALLBACK_SECTION_ICONS.length];
}

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: product.image }],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 4);

  const infoMessage = `¡Hola! Me gustaría recibir información sobre ${product.name}.`;

  return (
    <>
      {/* ============ CABECERA DE PRODUCTO ============ */}
      <section className="bg-mist-50 pt-24 sm:pt-32">
        <Container>
          {/* Breadcrumb */}
          <nav aria-label="Ruta de navegación" className="mb-8 sm:mb-10">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-400">
              <li>
                <Link href="/" className="transition-colors hover:text-primary-700">
                  Inicio
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4" />
              </li>
              <li>
                <Link
                  href="/productos"
                  className="transition-colors hover:text-primary-700"
                >
                  Productos
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-4 w-4" />
              </li>
              <li aria-current="page" className="font-medium text-ink-700">
                {product.name}
              </li>
            </ol>
          </nav>

          <div className="grid gap-12 pb-16 sm:pb-20 lg:grid-cols-2 lg:gap-16">
            {/* Imagen */}
            <div className="animate-fade-up">
              <div className="relative aspect-square w-full overflow-hidden rounded-card border border-line bg-mist-100 shadow-card lg:sticky lg:top-28">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Info box (sin carrito — solo información + WhatsApp) */}
            <div className="animate-fade-up-delayed">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary-600">
                {product.category}
              </p>
              <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-ink-900 sm:text-4xl">
                {product.name}
              </h1>
              <p className="mt-5 text-lg font-medium leading-relaxed text-ink-700">
                {product.tagline}
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-500">
                {product.description}
              </p>

              <div className="mt-9 flex flex-col gap-3">
                <WhatsAppCta
                  size="xl"
                  fullWidth
                  label="Pedir información por WhatsApp"
                  message={infoMessage}
                />
                <p className="text-center text-sm text-ink-400">
                  Te asesoramos sin compromiso y resolvemos todas tus dudas.
                </p>
              </div>

              {/* Confianza */}
              <ul className="mt-9 space-y-3 border-t border-line pt-7">
                <li className="flex items-center gap-3 text-sm text-ink-500">
                  <ShieldCheck
                    className="h-5 w-5 shrink-0 text-secondary-500"
                    aria-hidden="true"
                  />
                  Acompañamiento personalizado por WhatsApp
                </li>
                <li className="flex items-center gap-3 text-sm text-ink-500">
                  <MapPin
                    className="h-5 w-5 shrink-0 text-secondary-500"
                    aria-hidden="true"
                  />
                  Sede física en Laureles – Estadio, Medellín
                </li>
                <li className="flex items-center gap-3 text-sm text-ink-500">
                  <FlaskConical
                    className="h-5 w-5 shrink-0 text-secondary-500"
                    aria-hidden="true"
                  />
                  Tecnología basada en hidrógeno molecular
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* ============ SECCIONES DE CONTENIDO ============ */}
      {product.sections.map((section, i) => {
        const Icon = sectionIcon(section.heading, i);
        return (
          <Section key={section.heading} tone={i % 2 === 0 ? "white" : "mist"}>
            <Reveal className="mx-auto max-w-3xl">
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mb-7 font-display text-2xl font-semibold leading-snug text-ink-900 sm:text-3xl">
                {section.heading}
              </h2>
              <RichText text={section.body} />
            </Reveal>
          </Section>
        );
      })}

      {/* ============ CARACTERÍSTICAS ============ */}
      {product.features && (
        <Section tone="primary-tint">
          <SectionHeader title={product.features.heading} />
          <RevealGroup
            className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:gap-8"
            stagger={0.06}
          >
            {product.features.items.map((f) => (
              <RevealItem
                key={f.title}
                className="rounded-card border border-line bg-white p-7 shadow-card sm:p-8"
              >
                <h3 className="font-display text-lg font-semibold text-ink-900">
                  {f.title}
                </h3>
                {f.body && (
                  <p className="mt-3 text-sm leading-relaxed text-ink-500 sm:text-base">
                    {f.body}
                  </p>
                )}
              </RevealItem>
            ))}
          </RevealGroup>
        </Section>
      )}

      {/* ============ TABLA COMPARATIVA ============ */}
      {product.comparison && (
        <Section tone="white">
          <SectionHeader title={product.comparison.title} />
          <Reveal className="mx-auto max-w-3xl overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse overflow-hidden rounded-card text-left shadow-card">
              <thead>
                <tr>
                  <th className="bg-mist-100 p-4 text-sm font-semibold text-ink-900 sm:p-5">
                    Componente
                  </th>
                  <th className="bg-primary-600 p-4 text-center text-sm font-semibold text-white sm:p-5">
                    {product.comparison.ourLabel}
                  </th>
                  <th className="bg-mist-100 p-4 text-center text-sm font-semibold text-ink-700 sm:p-5">
                    {product.comparison.competitorLabel}
                  </th>
                </tr>
              </thead>
              <tbody>
                {product.comparison.rows.map((row, i) => (
                  <tr
                    key={row.label}
                    className={i % 2 === 0 ? "bg-white" : "bg-mist-50"}
                  >
                    <td className="border-t border-line p-4 text-sm text-ink-700 sm:p-5">
                      {row.label}
                    </td>
                    <td className="border-t border-line bg-primary-50/50 p-4 text-center sm:p-5">
                      {row.ours ? (
                        <Check
                          className="mx-auto h-5 w-5 text-secondary-600"
                          aria-label="Incluido"
                          strokeWidth={3}
                        />
                      ) : (
                        <X
                          className="mx-auto h-5 w-5 text-ink-300"
                          aria-label="No incluido"
                        />
                      )}
                    </td>
                    <td className="border-t border-line p-4 text-center sm:p-5">
                      {row.competitor ? (
                        <Check
                          className="mx-auto h-5 w-5 text-secondary-600"
                          aria-label="Incluido"
                          strokeWidth={3}
                        />
                      ) : (
                        <X
                          className="mx-auto h-5 w-5 text-ink-300"
                          aria-label="No incluido"
                        />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </Section>
      )}

      {/* ============ VIDEO ============ */}
      {product.video && (
        <Section tone="mist">
          <SectionHeader title="Míralo en acción" />
          <Reveal className="mx-auto max-w-4xl">
            <VideoEmbed
              youtubeId={product.video.youtube}
              vimeoId={product.video.vimeo}
              poster={
                product.video.vimeo ? "/images/camara-video-poster.jpg" : undefined
              }
              title={`Video de ${product.name}`}
            />
          </Reveal>
        </Section>
      )}

      {/* ============ RELACIONADOS ============ */}
      {related.length > 0 && (
        <Section tone="white">
          <SectionHeader title="También te puede interesar" />
          <RevealGroup
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
            stagger={0.05}
          >
            {related.map((p) => (
              <RevealItem key={p.slug} className="h-full">
                <ProductCard product={p} />
              </RevealItem>
            ))}
          </RevealGroup>
        </Section>
      )}

      {/* ============ CTA ============ */}
      <CtaBanner
        headline={product.ctaHeadline}
        sub={product.ctaSub}
        buttonLabel="Pedir información"
        message={infoMessage}
      />
    </>
  );
}
