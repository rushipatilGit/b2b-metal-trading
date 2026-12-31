import type { Service, ServiceId } from "../types";

interface ServiceCardProps {
  service: Service;
  onReadMore: (id: ServiceId) => void;
  highlighted: boolean;
}

export function ServiceCard({ service, onReadMore, highlighted }: ServiceCardProps) {
  return (
    <article className={`service-card${highlighted ? " service-card--highlight" : ""}`}>
      <div className="service-card__image">
        <img src={service.image} alt={service.alt} width={800} height={500} loading="lazy" />
      </div>
      <div className="service-card__body">
        <h3>{service.title}</h3>
        <p>{service.summary}</p>
        <button
          type="button"
          className="btn btn--primary btn--block"
          onClick={() => onReadMore(service.id)}
        >
          Read more
        </button>
      </div>
    </article>
  );
}