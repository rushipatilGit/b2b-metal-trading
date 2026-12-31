import { clientMetrics, partners } from "../data/siteData";
import { ourClients } from "../data/companyContent";
import { CompanySubnav } from "./CompanySubnav";

interface ClientsProps {
  onOpenInquiry?: () => void;
}

export function Clients({ onOpenInquiry }: ClientsProps) {
  return (
    <section className="clients company-page" id="our-clients" aria-labelledby="our-clients-title">
      <div className="section-inner clients__inner">
        <CompanySubnav activeId="our-clients" />
        <p className="company-page__eyebrow company-page__eyebrow--light">{ourClients.eyebrow}</p>
        <h2 className="clients__title" id="our-clients-title">
          {ourClients.title}
          <span className="clients__underline" aria-hidden="true" />
        </h2>
        <p className="clients__intro">{ourClients.subtitle}</p>
        <ul className="clients__segments">
          {ourClients.segments.map((seg) => (
            <li key={seg.title}>
              <h3>{seg.title}</h3>
              <p>{seg.text}</p>
            </li>
          ))}
        </ul>
        <p className="clients__commitment">{ourClients.commitment}</p>
        <ul className="clients__metrics">
          {clientMetrics.map((item) => (
            <li key={item.label}>
              <span className="metric">{item.value}</span> {item.label}
            </li>
          ))}
        </ul>
        <button type="button" className="btn btn--accent clients__cta" onClick={() => onOpenInquiry?.()}>
          Become a client
        </button>
      </div>
      <div className="clients__logos" aria-label="Industry partners">
        {partners.map((name) => (
          <span key={name} className="partner-logo">
            {name}
          </span>
        ))}
      </div>
    </section>
  );
}