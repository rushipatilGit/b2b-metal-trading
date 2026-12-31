import { BRAND } from "../data/siteData";
import { HeroMedia } from "./HeroMedia";
import { scrollToHash } from "../utils/scrollTo";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero__inner">
        <div className="hero__content">
          <h1>{BRAND.name}</h1>
          <p className="hero__tagline">Connecting Markets, Delivering Metals</p>
          <p className="hero__lead">
            We are one of the largest importers and exporters of steel and brass products. As your
            trusted partner, we deliver competitive pricing, high quality materials, and efficient
            delivery aligned with your project and production needs.
          </p>
          <button type="button" className="btn btn--primary" onClick={() => scrollToHash("#services")}>
            Learn More
          </button>
        </div>
        <div className="hero__visual">
          <HeroMedia />
        </div>
      </div>
    </section>
  );
}