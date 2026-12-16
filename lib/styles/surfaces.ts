/** Shared surface, spacing and chip styles. Keeps gaps, padding and radii identical across sections. */

/** Glass card surface. Combine with `CARD_PADDING` unless the card has edge-to-edge content. */
export const CARD = "rounded-3xl border border-accent/20 bg-[var(--color-surface)]";

/** Inner padding of every card. */
export const CARD_PADDING = "p-5 md:p-6";

/** Hover state for cards that are not lifted by `motion`. */
export const CARD_HOVER = "transition-all duration-300 hover:border-accent/40";

/** Responsive card grid. Column counts are added per section. */
export const CARD_GRID = "grid grid-cols-1 gap-5";

/** Row of chips. */
export const CHIP_LIST = "flex flex-wrap gap-2";

/** Chip size and shape, without color. */
export const CHIP_BASE = "rounded-full border px-3 py-1 text-sm";

/** Accent chip (tags, skills). */
export const CHIP = `${CHIP_BASE} border-accent/20 bg-accent/10 text-[var(--text-accent)]`;

/** Round icon-only link or button, 40px. */
export const ICON_BUTTON = "flex h-10 w-10 items-center justify-center rounded-full border border-accent/20 bg-[var(--color-surface)] transition-all duration-300 hover:border-accent/40 hover:bg-accent/10";

/** Vertical gap between stacked blocks inside a card or column. */
export const STACK = "flex flex-col gap-3";
