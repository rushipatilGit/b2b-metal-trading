import { heroSlides } from "../data/heroSlides";
import { ProductImageSlider } from "./ProductImageSlider";

export function WorkVisual() {
  return (
    <ProductImageSlider
      slides={heroSlides}
      idPrefix="work"
      className="hero-slider hero-slider--catalog hero-slider--work"
      ariaLabel="Steel product gallery"
    />
  );
}