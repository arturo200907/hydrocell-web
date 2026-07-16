import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/data/products";

/**
 * Card de producto informativa (el sitio ya no es ecommerce).
 * Toda la card navega a la ficha de información; no hay carrito ni precio.
 * La consulta/compra ocurre por WhatsApp desde la ficha del producto.
 */
export function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-white shadow-card transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-card-hover">
      <Link
        href={`/${product.slug}`}
        className="absolute inset-0 z-10"
        aria-label={`Ver información de ${product.name}`}
      >
        <span className="sr-only">{product.name}</span>
      </Link>

      <div className="relative aspect-[4/3] w-full overflow-hidden bg-mist-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          priority={priority}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary-600">
          {product.category}
        </p>
        <h3 className="font-display text-lg font-semibold leading-snug text-ink-900 transition-colors group-hover:text-primary-700">
          {product.name}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-ink-500">
          {product.description}
        </p>

        <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-sm font-semibold text-primary-700">
          Ver información
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </article>
  );
}
