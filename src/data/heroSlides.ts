/**
 * Hero slider images stored locally under public/images/hero-slider/.
 * Sourced from HEMAT product catalogs (user-requested).
 */

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
}

const SLIDER_IMG = "/images/hero-slider";

export const heroSlides: HeroSlide[] = [
  // Long steel products
  {
    id: "long-ipe",
    image: `${SLIDER_IMG}/long-ipe.png`,
    alt: "IPE steel beam profile",
  },
  {
    id: "long-hea",
    image: `${SLIDER_IMG}/long-hea.png`,
    alt: "HEA steel beam profile",
  },
  {
    id: "long-square-hollow",
    image: `${SLIDER_IMG}/long-square-hollow.png`,
    alt: "Steel square hollow section profile",
  },
  {
    id: "long-rect-hollow",
    image: `${SLIDER_IMG}/long-rect-hollow.jpg`,
    alt: "Steel rectangular hollow section profile",
  },
  {
    id: "long-angles",
    image: `${SLIDER_IMG}/long-angles.png`,
    alt: "Steel angle profiles",
  },
  {
    id: "long-ub",
    image: `${SLIDER_IMG}/long-ub.webp`,
    alt: "Universal steel beam profile",
  },
  // Flat steel products
  {
    id: "flat-plates",
    image: `${SLIDER_IMG}/flat-plates.webp`,
    alt: "Steel plates",
  },
  {
    id: "flat-sheets",
    image: `${SLIDER_IMG}/flat-sheets.webp`,
    alt: "Steel sheets and coils",
  },
  // Rebar products
  {
    id: "rebar-round-bars",
    image: `${SLIDER_IMG}/rebar-round-bars.jpg`,
    alt: "Steel round bars",
  },
  {
    id: "rebar-solid-round",
    image: `${SLIDER_IMG}/rebar-solid-round.webp`,
    alt: "Solid round steel bar",
  },
  // Pipes and fittings
  {
    id: "pipes",
    image: `${SLIDER_IMG}/pipes.webp`,
    alt: "Steel pipes",
  },
  {
    id: "pipe-fittings",
    image: `${SLIDER_IMG}/pipe-fittings.jpg`,
    alt: "Pipe fittings",
  },
];