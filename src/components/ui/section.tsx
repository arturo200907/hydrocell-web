import * as React from "react";
import { cn } from "@/lib/utils";

/** Contenedor con ancho máximo y padding lateral consistente. */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12", className)}>
      {children}
    </div>
  );
}

/** Sección con aire vertical generoso (mobile-first). */
export function Section({
  className,
  children,
  id,
  tone = "white",
}: {
  className?: string;
  children: React.ReactNode;
  id?: string;
  tone?: "white" | "mist" | "primary-tint" | "ink";
}) {
  const tones = {
    white: "bg-white",
    mist: "bg-mist-50",
    "primary-tint": "bg-primary-50/60",
    ink: "bg-ink-900 text-white",
  } as const;
  return (
    <section id={id} className={cn("py-20 sm:py-24 lg:py-28", tones[tone], className)}>
      <Container>{children}</Container>
    </section>
  );
}

/** Eyebrow tipo píldora (modern-minimal / piurify). */
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-primary-200 bg-primary-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-primary-700",
        className
      )}
    >
      {children}
    </span>
  );
}

/** Encabezado de sección: eyebrow + título + descripción. */
export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-12 max-w-3xl sm:mb-16",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <div className={cn("mb-5", align === "center" && "flex justify-center")}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
      )}
      <h2 className="font-display text-3xl font-semibold leading-[1.12] tracking-tight text-ink-900 sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed text-ink-500 sm:text-lg",
            align === "center" && "mx-auto max-w-2xl"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
