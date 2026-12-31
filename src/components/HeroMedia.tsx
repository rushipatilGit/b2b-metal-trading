import { heroSlides } from "../data/heroSlides";
import { ProductImageSlider } from "./ProductImageSlider";

export function HeroMedia() {
  return <ProductImageSlider slides={heroSlides} idPrefix="hero" showStats />;
}