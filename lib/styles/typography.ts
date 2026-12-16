/**
 * Type scale. Single source for text styles used across sections.
 * Never size text with an arbitrary `var()` of a font token: Tailwind v4 compiles that to `color`, not `font-size`.
 */

/** Small uppercase label. Add your own margin, or use `EYEBROW` above a section title. */
export const EYEBROW_TEXT = "text-sm font-medium uppercase tracking-widest text-[var(--text-accent)]";

/** Gap between a section heading block and the content below it. */
export const SECTION_HEADER_GAP = "mb-8 md:mb-12";

/** Eyebrow above a section title. */
export const EYEBROW = `mb-3 ${EYEBROW_TEXT}`;

/** Section `h2`. */
export const SECTION_TITLE = "text-3xl font-bold leading-tight text-[var(--text-heading)] md:text-4xl";

/** Paragraph under a section title. */
export const SECTION_DESCRIPTION = "mt-3 max-w-xl text-base leading-relaxed text-[var(--text-body)]";

/** Title inside a large feature card. */
export const FEATURE_TITLE = "text-2xl font-bold leading-snug text-[var(--text-heading)] md:text-3xl";

/** `h3` inside a regular card. */
export const CARD_TITLE = "text-xl font-semibold leading-snug text-[var(--text-heading)]";

/** Paragraph inside a card. */
export const CARD_TEXT = "text-base leading-relaxed text-[var(--text-body)]";

/** Small supporting text: meta lines, links, captions. */
export const SMALL_TEXT = "text-sm text-[var(--text-body)]";
