import { useState, type FormEvent } from "react";
import { BRAND } from "../data/siteData";
import type { FormStatus } from "../types";
import { scrollToHash } from "../utils/scrollTo";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("success");
    setEmail("");
    window.setTimeout(() => setStatus("idle"), 5000);
  };

  return (
    <footer className="site-footer">
      <div className="footer__top">
        <span className="footer__brand">{BRAND.short}</span>
        <div className="footer__join">
          <span>Join our trade network</span>
          <button type="button" className="btn btn--accent" onClick={() => scrollToHash("#newsletter")}>
            Sign Up
          </button>
        </div>
      </div>
      <div className="footer__columns">
        <div>
          <h3>Products</h3>
          <ul>
            <li>
              <a href="#services" onClick={(e) => { e.preventDefault(); scrollToHash("#services"); }}>
                Steel sheets &amp; coils
              </a>
            </li>
            <li>
              <a href="#services" onClick={(e) => { e.preventDefault(); scrollToHash("#services"); }}>
                Steel bars &amp; tubes
              </a>
            </li>
            <li>
              <a href="#services" onClick={(e) => { e.preventDefault(); scrollToHash("#services"); }}>
                Brass rods &amp; sheets
              </a>
            </li>
            <li>
              <a href="#services" onClick={(e) => { e.preventDefault(); scrollToHash("#services"); }}>
                Brass pipes &amp; fittings
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3>Company</h3>
          <ul>
            <li>
              <a href="#about-us" onClick={(e) => { e.preventDefault(); scrollToHash("#about-us"); }}>
                About Us
              </a>
            </li>
            <li>
              <a href="#how-we-are" onClick={(e) => { e.preventDefault(); scrollToHash("#how-we-are"); }}>
                How We Are
              </a>
            </li>
            <li>
              <a href="#our-clients" onClick={(e) => { e.preventDefault(); scrollToHash("#our-clients"); }}>
                Our Clients
              </a>
            </li>
            <li>
              <a href="#team" onClick={(e) => { e.preventDefault(); scrollToHash("#team"); }}>
                Team &amp; careers
              </a>
            </li>
          </ul>
        </div>
        <div className="footer__newsletter" id="newsletter">
          <h3>Create Free Account</h3>
          <p>Receive pricing bulletins and availability for steel and brass grades.</p>
          <form className="footer__form" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="footer-email">
              Your email
            </label>
            <input
              id="footer-email"
              type="email"
              placeholder="Enter your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button className="btn btn--accent" type="submit">
              Submit
            </button>
          </form>
          {status === "success" && (
            <p className="form-feedback form-feedback--success" role="status">
              Thanks — you are subscribed to our trade updates.
            </p>
          )}
          <p className="footer__contact">
            <strong>Contact:</strong>{" "}
            <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a> · {BRAND.phone}
          </p>
        </div>
      </div>
      <div className="footer__bottom">
        <p>&copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
        <p>
          <a href="#">Privacy Policy</a>
          <span aria-hidden="true"> · </span>
          <a href="#">Terms of Use</a>
        </p>
      </div>
    </footer>
  );
}