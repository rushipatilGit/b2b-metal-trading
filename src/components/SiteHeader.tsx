import type { ServiceId } from "../types";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";

interface SiteHeaderProps {
  onOpenService: (id: ServiceId) => void;
  onOpenInquiry: () => void;
}

export function SiteHeader({ onOpenService, onOpenInquiry }: SiteHeaderProps) {
  return (
    <header className="site-header" id="top">
      <Navbar onOpenService={onOpenService} onOpenInquiry={onOpenInquiry} />
      <Hero />
    </header>
  );
}