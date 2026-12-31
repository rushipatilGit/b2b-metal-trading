const NAV_OFFSET = 96;

export function scrollToHash(hash: string): void {
  if (!hash || hash === "#") return;
  const id = hash.replace("#", "");
  const el = document.getElementById(id);
  if (!el) return;

  const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
  window.history.pushState(null, "", hash);
  window.scrollTo({ top, behavior: "smooth" });
}

export function scrollToHashFromUrl(): void {
  const hash = window.location.hash;
  if (hash) {
    window.requestAnimationFrame(() => scrollToHash(hash));
  }
}