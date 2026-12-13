import type { IExperience } from "../../data";
import { linkIcons } from "./LinksIcons";

interface ExperienceCardProps {
  experience: IExperience;
}

const ExperienceCard = ({ experience }: ExperienceCardProps) => {
  const isCurrent = experience.date.includes("Atual");
  return (
    <article className={`experience-card${isCurrent ? " experience-card-current" : ""}`} aria-label={experience.name}>
      {isCurrent && <span className="current-badge">Atual</span>}
      <div className="experience-heading">
        <div className="experience-title"><h3>{experience.name}</h3><span>{experience.date}</span></div>
        <div className="experience-role">
          <span>{experience.role}</span>
        </div>
      </div>
      <div className="card-body">
        <p className="text-muted-foreground">
          {experience.description}
        </p>

        {experience.highlights && (
          <ul className="experience-highlights">
            {experience.highlights.map((highlight) => (
              <li key={highlight}>
                <span aria-hidden="true">—</span>
                {highlight}
              </li>
            ))}
          </ul>
        )}

        {(experience?.links || experience?.badge) && (
          <div className="flex gap-2 flex-wrap">
            {experience?.badge && (
              <span className="tag">
                {experience.badge}
              </span>
            )}
            {experience.links && (
              <div className="flex gap-3 flex-wrap">
                {experience.links.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    {linkIcons[link.name]}
                    {link.name}
                  </a>
                ))}
              </div>
            )}
          </div>
        )}

        {experience.tags && (
          <p className="experience-tags">{experience.tags.join(" · ")}</p>
        )}
      </div>
    </article>
  );
};

export default ExperienceCard;
