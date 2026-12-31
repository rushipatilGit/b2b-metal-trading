import { aboutUs } from "../data/companyContent";
import { AboutVisual } from "./AboutVisual";
import { CompanySubnav } from "./CompanySubnav";

export function About() {
  return (
    <section className="about company-page" id="about-us" aria-labelledby="about-us-title">
      <div className="section-inner">
        <CompanySubnav activeId="about-us" />
        <div className="about__grid">
          <div className="about__visual">
            <AboutVisual />
          </div>
          <div className="about__content">
            <p className="company-page__eyebrow">{aboutUs.eyebrow}</p>
            <h2 className="about__title" id="about-us-title">
              <span>About</span>
              <span className="about__title-accent">{aboutUs.title}</span>
            </h2>
            <p className="about__subtitle">{aboutUs.subtitle}</p>
            {aboutUs.paragraphs.map((text) => (
              <p key={text.slice(0, 48)} className="company-page__text">
                {text}
              </p>
            ))}
            <ul className="company-highlights">
              {aboutUs.highlights.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}