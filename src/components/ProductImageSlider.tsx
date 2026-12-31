import { useCallback, useEffect, useState } from "react";
import type { HeroSlide } from "../data/heroSlides";

const AUTO_ADVANCE_MS = 5500;

function ProgressBar({ paused, durationMs }: { paused: boolean; durationMs: number }) {
  return (
    <div className="hero-slider__progress" aria-hidden="true">
      <span
        className={`hero-slider__progress-fill${paused ? " is-paused" : ""}`}
        style={{ animationDuration: `${durationMs}ms` }}
      />
    </div>
  );
}

interface ProductImageSliderProps {
  slides: HeroSlide[];
  idPrefix: string;
  className?: string;
  ariaLabel?: string;
  showStats?: boolean;
}

export function ProductImageSlider({
  slides,
  idPrefix,
  className = "hero-slider hero-slider--catalog",
  ariaLabel = "Steel products showcase",
  showStats = false,
}: ProductImageSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex((index + slides.length) % slides.length);
    },
    [slides.length]
  );

  const goNext = useCallback(() => {
    goTo(activeIndex + 1);
  }, [activeIndex, goTo]);

  const goPrev = useCallback(() => {
    goTo(activeIndex - 1);
  }, [activeIndex, goTo]);

  useEffect(() => {
    slides.forEach((slide) => {
      const img = new Image();
      img.src = slide.image;
    });
  }, [slides]);

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((i) => (i + 1) % slides.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  if (slides.length === 0) return null;

  return (
    <article
      className={className}
      aria-label={ariaLabel}
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div className="hero-slider__glow" aria-hidden="true" />
      <div className="hero-slider__frame">
        <div className="hero-slider__viewport">
          {slides.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={slide.id}
                id={`${idPrefix}-slide-${slide.id}`}
                className={`hero-slider__slide${isActive ? " is-active" : ""}`}
                aria-hidden={!isActive}
              >
                <img
                  className="hero-slider__image hero-slider__image--contain"
                  src={slide.image}
                  alt={slide.alt}
                  width={1200}
                  height={800}
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
                <div className="hero-slider__shade" aria-hidden="true" />
                <div className="hero-slider__shine" aria-hidden="true" />
              </div>
            );
          })}
        </div>

        <ProgressBar key={activeIndex} paused={paused} durationMs={AUTO_ADVANCE_MS} />

        <div className="hero-slider__controls">
          <button
            type="button"
            className="hero-slider__arrow hero-slider__arrow--prev"
            aria-label="Previous product image"
            onClick={goPrev}
          >
            ‹
          </button>
          <button
            type="button"
            className="hero-slider__arrow hero-slider__arrow--next"
            aria-label="Next product image"
            onClick={goNext}
          >
            ›
          </button>
        </div>
      </div>

      <ul className="hero-slider__dots" aria-label="Slide navigation">
        {slides.map((slide, index) => (
          <li key={slide.id}>
            <button
              type="button"
              className={`hero-slider__dot${index === activeIndex ? " is-active" : ""}`}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => goTo(index)}
            />
          </li>
        ))}
      </ul>

      {showStats ? (
        <ul className="hero-slider__stats" aria-hidden="true">
          <li>
            <strong>1000+</strong>
            <span>Shipments</span>
          </li>
          <li>
            <strong>50+</strong>
            <span>Countries</span>
          </li>
        </ul>
      ) : null}
    </article>
  );
}