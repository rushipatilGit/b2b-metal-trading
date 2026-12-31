import { stats } from "../data/siteData";
import { useInView } from "../hooks/useInView";
import { StatCard } from "./StatCard";

export function Stats() {
  const { ref, inView } = useInView();

  return (
    <section className="stats" aria-label="Company metrics" ref={ref}>
      <div className="section-inner stats__row">
        {stats.map((stat) => (
          <StatCard key={stat.label} stat={stat} animate={inView} />
        ))}
      </div>
    </section>
  );
}