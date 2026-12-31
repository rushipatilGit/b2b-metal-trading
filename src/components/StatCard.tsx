import { useCountUp } from "../hooks/useCountUp";
import type { Stat, StatIconType } from "../types";

function StatIcon({ type }: { type: StatIconType }) {
  if (type === "people") {
    return (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="8" r="4" stroke="#fff" strokeWidth="2" />
        <path d="M5 20c0-4 3-6 7-6s7 2 7 6" stroke="#fff" strokeWidth="2" />
      </svg>
    );
  }
  if (type === "clock") {
    return (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="#fff" strokeWidth="2" />
        <path d="M12 7v5l3 3" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7h16v12H4z" stroke="#fff" strokeWidth="2" />
      <path d="M8 7V5h8v2" stroke="#fff" strokeWidth="2" />
    </svg>
  );
}

interface StatCardProps {
  stat: Stat;
  animate: boolean;
}

export function StatCard({ stat, animate }: StatCardProps) {
  const count = useCountUp(stat.value, animate);

  return (
    <article className={`stat-card${stat.offset ? " stat-card--offset" : ""}`}>
      <div className="stat-card__icon">
        <StatIcon type={stat.icon} />
      </div>
      <p className="stat-card__number">
        {count}
        {stat.suffix}
      </p>
      <p className="stat-card__label">{stat.label}</p>
    </article>
  );
}