import { useEffect, useRef } from "react";
import { BRAND } from "../data/siteData";
import { InquiryForm } from "./InquiryForm";

interface InquiryModalProps {
  isOpen: boolean;
  initialProduct?: string;
  onClose: () => void;
}

export function InquiryModal({ isOpen, initialProduct, onClose }: InquiryModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    dialogRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal" role="presentation" onClick={onClose}>
      <div
        ref={dialogRef}
        className="modal__dialog modal__dialog--inquiry"
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquiry-modal-title"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modal__close" aria-label="Close" onClick={onClose}>
          ×
        </button>
        <div className="modal__body inquiry-modal__body">
          <h2 id="inquiry-modal-title">Trade inquiry</h2>
          <p className="inquiry-modal__lead">
            Tell us what you need — steel, brass, or logistics support. We will reply at{" "}
            <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>.
          </p>
          <InquiryForm
            key={`${initialProduct || "default"}-${isOpen}`}
            formId="inquiry-modal-form"
            initialProduct={initialProduct}
          />
        </div>
      </div>
    </div>
  );
}