import { useState, useMemo } from "react";
import { navItems, searchIndex, services, BRAND } from "../data/siteData";
import type { NavChild, NavItem, SearchResult, ServiceId } from "../types";
import { SearchPanel } from "./SearchPanel";
import { NavDropdown } from "./NavDropdown";
import { scrollToHash } from "../utils/scrollTo";

interface NavbarProps {
  onOpenService?: (id: ServiceId) => void;
  onOpenInquiry?: () => void;
}

export function Navbar({ onOpenService, onOpenInquiry }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [] as SearchResult[];

    const sectionHits: SearchResult[] = searchIndex.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.terms.some((t) => t.includes(q) || q.includes(t))
    );

    const serviceHits: SearchResult[] = services
      .filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.keywords.some((k) => k.includes(q) || q.includes(k))
      )
      .map((s) => ({
        id: s.id,
        label: s.title,
        href: "#services",
        serviceId: s.id,
      }));

    const merged = [...sectionHits];
    serviceHits.forEach((hit) => {
      if (!merged.some((m) => m.id === hit.id)) merged.push(hit);
    });
    return merged;
  }, [query]);

  const handleNav = (href: string, serviceId?: ServiceId) => {
    setMenuOpen(false);
    setOpenDropdown(null);
    if (href === "#contact") {
      onOpenInquiry?.();
      return;
    }
    scrollToHash(href);
    if (serviceId && onOpenService) {
      window.setTimeout(() => onOpenService(serviceId), 400);
    }
  };

  const handleSearchSelect = (item: SearchResult) => {
    setSearchOpen(false);
    setQuery("");
    handleNav(item.href, item.serviceId);
  };

  return (
    <nav className="navbar" aria-label="Primary">
      <a
        className="navbar__logo"
        href="#top"
        onClick={(e) => {
          e.preventDefault();
          handleNav("#top");
        }}
      >
        {BRAND.short}
      </a>

      <button
        className="navbar__toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="nav-menu"
        onClick={() => setMenuOpen((o) => !o)}
      >
        <span className="sr-only">Menu</span>
        <span className="navbar__toggle-bar" />
        <span className="navbar__toggle-bar" />
        <span className="navbar__toggle-bar" />
      </button>

      <div id="nav-menu" className={`navbar__menu${menuOpen ? " is-open" : ""}`}>
        {navItems.map((item) =>
          item.children ? (
            <NavDropdown
              key={item.label}
              item={item as NavItem & { children: NavChild[] }}
              isOpen={openDropdown === item.label}
              onOpen={setOpenDropdown}
              onClose={() => setOpenDropdown(null)}
              onNavigate={handleNav}
            />
          ) : (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNav(item.href);
              }}
            >
              {item.label}
            </a>
          )
        )}
      </div>

      <form
        className="navbar__search"
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          setSearchOpen(true);
          if (results[0]) handleSearchSelect(results[0]);
        }}
      >
        <svg
          className="navbar__search-icon"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
          <path d="M20 20l-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <label className="sr-only" htmlFor="site-search">
          Search
        </label>
        <input
          id="site-search"
          type="search"
          placeholder="Search here..."
          autoComplete="off"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSearchOpen(true);
          }}
          onFocus={() => setSearchOpen(true)}
        />
        {searchOpen && (
          <SearchPanel
            query={query}
            results={results}
            onSelect={handleSearchSelect}
            onClose={() => {
              setSearchOpen(false);
              setQuery("");
            }}
          />
        )}
      </form>
    </nav>
  );
}