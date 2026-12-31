import { companyNav } from "../data/companyContent";
import { scrollToHash } from "../utils/scrollTo";

interface CompanySubnavProps {
  activeId: string;
}

export function CompanySubnav({ activeId }: CompanySubnavProps) {
  return (
    <nav className="company-subnav" aria-label="Company pages">
      <ul>
        {companyNav.map((item) => (
          <li key={item.id}>
            <a
              href={item.href}
              className={activeId === item.id ? "is-active" : undefined}
              onClick={(e) => {
                e.preventDefault();
                scrollToHash(item.href);
              }}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}