/**
 * Smoothly scrolls to a section matching the given hash/selector,
 * accounting for the fixed navbar height.
 */
export function scrollToSection(href, offset = 80) {
  if (!href) return;
  const targetId = href.replace(/^#/, '');
  const el = document.getElementById(targetId) || document.querySelector(href);
  if (el) {
    const elementPosition = el.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth',
    });
  }
}
