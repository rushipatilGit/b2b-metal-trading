import { useEffect } from "react";
import type { Service, ServiceId } from "../types";

interface ServiceModalProps {
  service: Service | null;
  onClose: () => void;
  onRequestQuote?: (productId: ServiceId) => void;
}

export function ServiceModal({ service, onClose, onRequestQuote }: ServiceModalProps) {
  useEffect(() => {
    if (!service) return undefined;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div className="modal" role="presentation" onClick={onClose}>
      <div
        className="modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal__close" aria-label="Close" onClick={onClose}>
          ×
        </button>
        <div className="modal__image">
          <img src={service.image} alt={service.alt} />
        </div>
        <div className="modal__body">
          <h2 id="service-modal-title">{service.title}</h2>
          <p>{service.summary}</p>
          <ul>
            {service.details.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => onRequestQuote?.(service.id)}
          >
            Request a quote
          </button>
        </div>
      </div>
    </div>
  );
}