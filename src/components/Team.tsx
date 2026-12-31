import { team } from "../data/siteData";
import { TeamCard } from "./TeamCard";

export function Team() {
  return (
    <section className="team" id="team">
      <div className="section-inner">
        <h2 className="section-title section-title--team">TEAM</h2>
        <div className="card-grid card-grid--three">
          {team.map((member) => (
            <TeamCard key={member.name} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}