import { companyNav } from "./companyContent";
import { BRAND } from "./brand";
import type {
  ClientMetric,
  NavItem,
  SearchIndexItem,
  Service,
  Stat,
  TeamMember,
} from "../types";

export { BRAND };

export const navItems: NavItem[] = [
  { label: "Home", href: "#top" },
  {
    label: "Company",
    href: "#about-us",
    children: companyNav.map((page) => ({
      label: page.label,
      href: page.href,
    })),
  },
  {
    label: "Product",
    href: "#services",
    children: [
      { label: "Steel products", href: "#services", serviceId: "steel" },
      { label: "Brass products", href: "#services", serviceId: "brass" },
      { label: "Global logistics", href: "#services", serviceId: "logistics" },
    ],
  },
  { label: "Our Team", href: "#team" },
  { label: "Contact Us", href: "#contact" },
];

export const services: Service[] = [
  {
    id: "steel",
    title: "Steel Products",
    image: "/images/hero-slider/pipes.webp",
    alt: "Steel pipes",
    summary:
      "Sheets, plates, coils, bars, tubes, and structural grades sourced to your specification with mill certificates and third-party inspection on request.",
    details: [
      "Hot-rolled, cold-rolled, and coated steel in commercial and structural grades",
      "Mill test certificates (MTC) and third-party inspection (SGS, BV, etc.)",
      "Container, break-bulk, and project cargo programs worldwide",
    ],
    keywords: ["steel", "coils", "plates", "bars", "tubes", "structural"],
  },
  {
    id: "brass",
    title: "Brass Products",
    image:
      "https://images.unsplash.com/photo-1622547748225-3fc4a2a0503f?auto=format&fit=crop&w=800&q=80",
    alt: "Brass rods and precision alloy components",
    summary:
      "Rods, sheets, pipes, fittings, and custom brass alloys for plumbing, electrical, marine, and decorative applications across global markets.",
    details: [
      "Free-cutting, naval, and lead-free brass grades (e.g. C36000, C46400)",
      "Precision rounds, hex, sheets, and forged fittings to drawing",
      "Export packing and moisture protection for long ocean transits",
    ],
    keywords: ["brass", "rods", "pipes", "fittings", "alloy"],
  },
  {
    id: "logistics",
    title: "Global Logistics",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    alt: "Logistics and freight for international metal shipments",
    summary:
      "End-to-end import and export handling — competitive freight, customs coordination, and delivery windows aligned with your production and project timelines.",
    details: [
      "FOB, CIF, and DAP incoterms with transparent landed-cost modeling",
      "Customs documentation, LC banking coordination, and letters of credit support",
      "Track-and-trace updates from mill release through final delivery",
    ],
    keywords: ["logistics", "freight", "import", "export", "delivery"],
  },
];

export const stats: Stat[] = [
  { value: 1000, suffix: "+", label: "Consignments Done", icon: "box" },
  { value: 700, suffix: "+", label: "Happy Clients", icon: "people", offset: true },
  { value: 25, suffix: "+", label: "Years Experience", icon: "clock" },
];

export const team: TeamMember[] = [
  {
    name: "Raj Patel",
    role: "Managing Director",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
    linkedIn: "#",
  },
  {
    name: "Elena Vasquez",
    role: "Head of Export Operations",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    linkedIn: "#",
  },
  {
    name: "Michael Chen",
    role: "Quality & Compliance Lead",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
    linkedIn: "#",
  },
];

export const clientMetrics: ClientMetric[] = [
  { value: "50+", label: "Happy Customers" },
  { value: "20+", label: "Trading Partners" },
  { value: "10+", label: "Regional Hubs" },
];

export const partners = ["Arcelor", "TATA", "Norsk", "Jindal", "Outokumpu", "Mueller"];

export const searchIndex: SearchIndexItem[] = [
  { id: "services", label: "Services & products", href: "#services", terms: ["steel", "brass", "logistics", "products", "services"] },
  {
    id: "about-us",
    label: "About Us",
    href: "#about-us",
    terms: ["about", "about us", "company", "who we are", "global", "importer", "exporter"],
  },
  {
    id: "how-we-are",
    label: "How We Are",
    href: "#how-we-are",
    terms: ["how we are", "pricing", "quality", "delivery", "process", "partner", "trust"],
  },
  { id: "team", label: "Our team", href: "#team", terms: ["team", "people", "staff"] },
  {
    id: "our-clients",
    label: "Our Clients",
    href: "#our-clients",
    terms: ["clients", "our clients", "customers", "partners", "manufacturers"],
  },
  { id: "contact", label: "Contact & newsletter", href: "#contact", terms: ["contact", "email", "phone", "quote", "newsletter"] },
];