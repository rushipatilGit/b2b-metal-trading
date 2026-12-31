import { howWeAre } from "../data/companyContent";
import { WorkVisual } from "./WorkVisual";
import { CompanySubnav } from "./CompanySubnav";
import { scrollToHash } from "../utils/scrollTo";

export function HowWeAre() {
  return (
    <section className="work company-page" id="how-we-are" aria-labelledby="how-we-are-title">
      <div className="section-inner">
        <CompanySubnav activeId="how-we-are" />
        <div className="work__grid">
          <div className="work__content company-page__main">
            <p className="company-page__eyebrow company-page__eyebrow--accent">{howWeAre.eyebrow}</p>
            <h2 className="section-title section-title--accent" id="how-we-are-title">
              {howWeAre.title}
            </h2>
            <p className="work__subtitle">{howWeAre.subtitle}</p>
            <ul className="company-pillars">
              {howWeAre.pillars.map((pillar) => (
                <li key={pillar.title}>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                  {pillar.chartImage ? (
                    <figure className="quality-chart">
                      <div className="quality-chart__scroll">
                        <img
                          src={pillar.chartImage}
                          alt={pillar.chartAlt ?? "Grade composition chart"}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    </figure>
                  ) : null}
                </li>
              ))}
            </ul>
            <h3 className="company-process__title">Our process</h3>
            <ol className="company-process">
              {howWeAre.process.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="company-page__text">{howWeAre.closing}</p>
            <button type="button" className="btn btn--primary" onClick={() => scrollToHash("#our-clients")}>
              Meet our clients
            </button>
          </div>
          <div className="work__visual">
            <WorkVisual />
          </div>
        </div>
      </div>
    </section>
  );
}