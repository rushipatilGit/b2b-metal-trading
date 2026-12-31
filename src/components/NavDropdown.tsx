import type { MouseEvent } from "react";
import type { NavChild, NavItem, ServiceId } from "../types";

interface NavDropdownProps {
  item: NavItem & { children: NavChild[] };
  isOpen: boolean;
  onOpen: (label: string | null) => void;
  onClose: () => void;
  onNavigate: (href: string, serviceId?: ServiceId) => void;
}

export function NavDropdown({ item, isOpen, onOpen, onClose, onNavigate }: NavDropdownProps) {
  const handleChildClick = (e: MouseEvent<HTMLAnchorElement>, child: NavChild) => {
    e.preventDefault();
    onNavigate(child.href, child.serviceId);
    onClose();
  };

  const handleParentClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate(item.href);
    onClose();
  };

  return (
    <div
      className={`nav-dropdown${isOpen ? " is-open" : ""}`}
      onMouseEnter={() => onOpen(item.label)}
      onMouseLeave={onClose}
    >
      <div className="nav-dropdown__head">
        <a href={item.href} className="nav-dropdown__parent" onClick={handleParentClick}>
          {item.label}
        </a>
        <button
          type="button"
          className="nav-dropdown__caret"
          aria-expanded={isOpen}
          aria-label={`${isOpen ? "Close" : "Open"} ${item.label} menu`}
          onClick={() => onOpen(isOpen ? null : item.label)}
        >
          ▾
        </button>
      </div>
      <ul className="nav-dropdown__menu" role="menu">
        {item.children.map((child) => (
          <li key={child.label} role="none">
            <a href={child.href} role="menuitem" onClick={(e) => handleChildClick(e, child)}>
              {child.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}