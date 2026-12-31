import { BRAND } from "../data/siteData";
import { InquiryForm } from "./InquiryForm";

export function ContactSection() {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-section-title">
      <div className="section-inner contact-section__inner">
        <div className="contact-section__intro">
          <p className="company-page__eyebrow">Contact Us</p>
          <h2 id="contact-section-title">Send a trade inquiry</h2>
          <p>
            Share your product needs, volumes, and destination. Our import and export team will
            respond with availability and pricing options.
          </p>
          <p className="contact-section__direct">
            <strong>Direct:</strong>{" "}
            <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a> · {BRAND.phone}
          </p>
        </div>
        <InquiryForm formId="inquiry-page-form" />
      </div>
    </section>
  );
}