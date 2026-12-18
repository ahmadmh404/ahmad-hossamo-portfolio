import type { ProseSection } from "@/types";

export interface ProseSectionProps {
  section: ProseSection;
}

export function ProseSection({ section }: ProseSectionProps) {
  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-heading`}
      className="flex scroll-mt-20 flex-col gap-2"
    >
      <h2
        id={`${section.id}-heading`}
        className="text-2xl font-semibold tracking-tight"
      >
        {section.heading}
      </h2>
      {section.kind === "prose" ? (
        section.paragraphs.map((paragraph) => (
          <p
            key={paragraph}
            className="max-w-prose text-base leading-relaxed text-pretty"
          >
            {paragraph}
          </p>
        ))
      ) : (
        <ul className="flex max-w-prose list-inside list-disc flex-col gap-2 text-sm leading-relaxed text-muted-foreground">
          {section.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      )}
    </section>
  );
}