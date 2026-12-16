/** Smooth-scrolls to the section with this id. Does nothing if it is not on the page. */
export function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}
