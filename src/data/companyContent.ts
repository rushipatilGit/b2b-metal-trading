import { BRAND } from "./brand";
import type { ClientSegment, CompanyNavItem, HighlightItem, Pillar } from "../types";

export const companyNav: CompanyNavItem[] = [
  { label: "About Us", href: "#about-us", id: "about-us" },
  { label: "How We Are", href: "#how-we-are", id: "how-we-are" },
  { label: "Our Clients", href: "#our-clients", id: "our-clients" },
];

export const aboutUs = {
  eyebrow: "About Us",
  title: BRAND.name,
  subtitle: "A global steel and brass trading house built on trust, scale, and delivery discipline.",
  paragraphs: [
    "We are among the largest importers and exporters of steel and brass products, serving manufacturers, distributors, and project contractors across Asia, the Middle East, Europe, and the Americas. From mills to your yard or job site, we manage the full trade chain so you receive the right grade, documentation, and timing — every shipment.",
    "Our business is built on long-term relationships: transparent quotations, honest availability, and account teams who understand your specifications. Whether you need spot volumes or annual programs, we align supply with your production schedules and commercial targets.",
  ],
  highlights: [
    { title: "Steel & brass focus", text: "Dedicated sourcing for ferrous and non-ferrous metals — not a general commodity trader." },
    { title: "Global reach", text: "Import and export desks coordinated with freight, customs, and banking partners worldwide." },
    { title: "Quality assurance", text: "Mill certificates, inspection options, and packing standards that meet audit requirements." },
  ] satisfies HighlightItem[],
};

export const howWeAre = {
  eyebrow: "How We Are",
  title: "Your trusted metals partner",
  subtitle:
    "We work as a trusted partner to provide the most competitive pricing, high quality, and efficient delivery for your requirements.",
  pillars: [
    {
      title: "Competitive pricing",
      text: "We consolidate mill and port buying power, compare routes and incoterms, and present landed costs clearly — so you can choose the best commercial option, not just the lowest line item.",
    },
    {
      title: "We Deal in High Quality Products",
      text: "Grades are matched to your specification (ASTM, EN, JIS, and customer drawings). Material is traceable with MTCs; third-party inspection and test reports are arranged when you need them.",
      chartImage: "/images/how-we-are/stainless-composition-chart.png",
      chartAlt:
        "Stainless steel chemical composition reference chart by grade, including 302, 304, 316L, and related alloys",
    },
    {
      title: "Efficient delivery",
      text: "Lead times are agreed upfront. We track production, booking, and transit, and communicate delays early so your plants and projects stay on schedule.",
    },
  ] satisfies Pillar[],
  process: [
    "Inquiry & specification — share grade, size, quantity, destination, and target dates.",
    "Quotation — firm or indicatives with incoterms, validity, and documentation scope.",
    "Order & documentation — proforma, LC or TT, contracts, and inspection if required.",
    "Shipment & delivery — freight booking, customs clearance, and final proof of delivery.",
  ],
  closing:
    "That is how we are: commercially sharp, quality-conscious, and accountable through to delivery — the same way on shipment one as on shipment one thousand.",
};

export const ourClients = {
  eyebrow: "Our Clients",
  title: "Who we serve",
  subtitle:
    "We support organizations that depend on reliable metal supply — from high-volume distributors to project-led manufacturers.",
  segments: [
    {
      title: "Manufacturers & fabricators",
      text: "Steel and brass for machining, fabrication, construction, plumbing, electrical, and OEM production lines.",
    },
    {
      title: "Stockists & distributors",
      text: "Container and bulk programs with consistent grades, packing, and replenishment planning.",
    },
    {
      title: "EPC & infrastructure",
      text: "Structural steel, plates, and specialty alloys for power, transport, and industrial projects abroad.",
    },
  ] satisfies ClientSegment[],
  commitment:
    "Every client receives a named account contact, transparent status updates, and after-delivery support for documentation or quality queries. Our goal is repeat business earned through performance, not promises.",
};