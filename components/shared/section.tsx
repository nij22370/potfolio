import type { ComponentProps } from "react";

export type SectionProps = ComponentProps<"section">;

/**
 * Full-width page band: one vertical padding, one container width, one gutter.
 * `scroll-mt` is the navbar height minus the section padding (plus 1rem of air), so the title lands just below the fixed navbar when a nav link scrolls here.
 */
export default function Section({ className, children, ...props }: SectionProps) {
  return (
    <section
      className={`scroll-mt-[calc(var(--spacing-nav-height)_-_2rem)] bg-[var(--color-canvas)] py-10 md:scroll-mt-[calc(var(--spacing-nav-height)_-_3rem)] md:py-14 ${className ?? ""}`}
      {...props}
    >
      <div className="mx-auto max-w-6xl px-6">{children}</div>
    </section>
  );
}
