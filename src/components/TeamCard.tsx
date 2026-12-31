import { BRAND } from "../data/siteData";
import type { TeamMember } from "../types";

interface TeamCardProps {
  member: TeamMember;
}

export function TeamCard({ member }: TeamCardProps) {
  return (
    <article className="team-card">
      <img
        className="team-card__avatar"
        src={member.image}
        alt={`Portrait of ${member.name}, ${member.role}`}
        width={280}
        height={280}
        loading="lazy"
      />
      <h3>{member.name}</h3>
      <p className="team-card__role">{member.role}</p>
      <ul className="team-card__social" aria-label={`Social links for ${member.name}`}>
        <li>
          <a href={member.linkedIn}>LinkedIn</a>
        </li>
        <li>
          <a href={`mailto:${BRAND.email}`}>Email</a>
        </li>
      </ul>
    </article>
  );
}