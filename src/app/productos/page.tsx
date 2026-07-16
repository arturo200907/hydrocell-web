import type { Metadata } from "next";
import { Section, SectionHeader } from "@/components/ui/section";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { CtaBanner } from "@/components/ui/cta-banner";
import { ProductCard } from "@/components/product/product-card";
import { products, productCategories } from "@/data/products";

export const metadata: Metadata = {
  title: "Nuestros productos",
  description:
    "Innovación en salud con hidrógeno: hidrogenadores de agua, terapias respiratorias y dispositivos de bienestar Hydrocell.",
};

/** Ancla estable por categoría (coincide con los enlaces de la home). */
const anchorFor = (category: string) =>
  category
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\s+/g, "-");

export default function ProductosPage() {
  return (
    <>
      {/* Encabezado */}
      <section className="bg-mist-50 pb-4 pt-32 sm:pt-40">
        <SectionHeader
          eyebrow="Catálogo Hydrocell"
          title="Innovación en salud con hidrógeno"
          description="Dispositivos diseñados para llevar el poder del hidrógeno molecular a tu vida diaria. Consulta cada ficha y escríbenos por WhatsApp para más información."
          className="mx-auto max-w-3xl px-5 text-center"
        />
      </section>

      {/* Grid por categoría */}
      {productCategories.map((category, i) => {
        const items = products.filter((p) => p.category === category);
        if (!items.length) return null;
        return (
          <Section
            key={category}
            id={anchorFor(category)}
            tone={i % 2 === 0 ? "white" : "mist"}
            className="scroll-mt-24 !py-16 sm:!py-20"
          >
            <h2 className="mb-10 font-display text-2xl font-semibold text-ink-900 sm:text-3xl">
              {category}
            </h2>
            <RevealGroup
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
              stagger={0.05}
            >
              {items.map((product) => (
                <RevealItem key={product.slug} className="h-full">
                  <ProductCard product={product} priority={i === 0} />
                </RevealItem>
              ))}
            </RevealGroup>
          </Section>
        );
      })}

      <CtaBanner
        headline="¿Quieres saber cuál es el ideal para ti?"
        sub="Cuéntanos qué buscas y te asesoramos de forma personalizada por WhatsApp."
        buttonLabel="Pide información"
        message="¡Hola! Quisiera asesoría para elegir el producto Hydrocell ideal para mí."
      />
    </>
  );
}
