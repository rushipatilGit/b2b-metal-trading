import { services } from "../data/siteData";
import type { ServiceId } from "../types";
import { ServiceCard } from "./ServiceCard";

interface ServicesProps {
  onReadMore: (id: ServiceId) => void;
  highlightId: ServiceId | null;
}

export function Services({ onReadMore, highlightId }: ServicesProps) {
  return (
    <section className="services" id="services">
      <div className="section-inner">
        <h2 className="section-title section-title--light">Services</h2>
        <div className="card-grid card-grid--three">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onReadMore={onReadMore}
              highlighted={highlightId === service.id}
            />
          ))}
        </div>
      </div>
    </section>
  );
}