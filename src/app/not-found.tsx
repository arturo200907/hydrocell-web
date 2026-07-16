import Link from "next/link";
import { Droplets, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-5 pt-20 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
        <Droplets className="h-8 w-8" aria-hidden="true" />
      </span>
      <h1 className="mt-7 font-display text-3xl font-semibold text-ink-900 sm:text-4xl">
        Página no encontrada
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-ink-500">
        La página que buscas no existe o fue movida.
      </p>
      <Link
        href="/"
        className="mt-9 inline-flex h-13 items-center gap-2 rounded-btn bg-primary-600 px-7 py-3.5 text-base font-semibold text-white shadow-sm transition-[background-color,box-shadow] duration-200 hover:bg-primary-700 hover:shadow-md"
      >
        <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        Volver al inicio
      </Link>
    </section>
  );
}
