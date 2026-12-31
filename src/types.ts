export type ServiceId = "steel" | "brass" | "logistics";

export type ProductInterest = "steel" | "brass" | "logistics" | "both" | "other";

export type StatIconType = "box" | "people" | "clock";

export type FormStatus = "idle" | "success";

export interface Brand {
  name: string;
  short: string;
  email: string;
  phone: string;
}

export interface NavChild {
  label: string;
  href: string;
  serviceId?: ServiceId;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
}

export interface Service {
  id: ServiceId;
  title: string;
  image: string;
  alt: string;
  summary: string;
  details: string[];
  keywords: string[];
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
  icon: StatIconType;
  offset?: boolean;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  linkedIn: string;
}

export interface ClientMetric {
  value: string;
  label: string;
}

export interface SearchIndexItem {
  id: string;
  label: string;
  href: string;
  terms: string[];
}

export interface SearchResult {
  id: string;
  label: string;
  href: string;
  serviceId?: ServiceId;
}

export interface CompanyNavItem {
  label: string;
  href: string;
  id: string;
}

export interface HighlightItem {
  title: string;
  text: string;
}

export interface Pillar {
  title: string;
  text: string;
  chartImage?: string;
  chartAlt?: string;
}

export interface ClientSegment {
  title: string;
  text: string;
}