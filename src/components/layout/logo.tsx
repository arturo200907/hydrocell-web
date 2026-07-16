import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Logotipo Hydrocell (wordmark oficial: burbujas + "HYDROCELL" en degradado
 * turquesa→verde). Archivo real provisto por el negocio en `public/images/logo.png`.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Hydrocell — Inicio"
      className={cn("inline-flex items-center", className)}
    >
      <Image
        src="/images/logo.png"
        alt="Hydrocell"
        width={180}
        height={50}
        priority
        className="h-8 w-auto sm:h-9"
      />
    </Link>
  );
}
