import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const BULLET_RE = /^\s*(?:[-*•✓✔✅✱➔→]|✓)\s*/;

/**
 * Renderiza los textos originales del sitio (párrafos separados por saltos
 * de línea y viñetas marcadas con -, ✓, ✅, ✱ o ➔) con estilo consistente:
 * las viñetas se convierten en una lista con icono de check de marca.
 */
export function RichText({
  text,
  className,
  invert = false,
}: {
  text: string;
  className?: string;
  invert?: boolean;
}) {
  const lines = text
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  const blocks: ({ type: "p"; text: string } | { type: "ul"; items: string[] })[] = [];
  for (const line of lines) {
    if (BULLET_RE.test(line)) {
      const item = line.replace(BULLET_RE, "");
      const last = blocks[blocks.length - 1];
      if (last?.type === "ul") last.items.push(item);
      else blocks.push({ type: "ul", items: [item] });
    } else {
      blocks.push({ type: "p", text: line });
    }
  }

  return (
    <div className={cn("space-y-4", className)}>
      {blocks.map((block, i) =>
        block.type === "p" ? (
          <p
            key={i}
            className={cn(
              "text-base leading-relaxed sm:text-lg",
              invert ? "text-white/90" : "text-ink-700"
            )}
          >
            {block.text}
          </p>
        ) : (
          <ul key={i} className="space-y-3">
            {block.items.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span
                  className={cn(
                    "mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full",
                    invert
                      ? "bg-white/20 text-white"
                      : "bg-secondary-100 text-secondary-600"
                  )}
                >
                  <Check className="h-3.5 w-3.5" aria-hidden="true" strokeWidth={3} />
                </span>
                <span
                  className={cn(
                    "text-base leading-relaxed",
                    invert ? "text-white/90" : "text-ink-700"
                  )}
                >
                  {item}
                </span>
              </li>
            ))}
          </ul>
        )
      )}
    </div>
  );
}
