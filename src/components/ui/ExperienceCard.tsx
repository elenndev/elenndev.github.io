import type { IExperience } from "../../data";
import { linkIcons } from "./LinksIcons";

interface ExperienceCardProps {
  experience: IExperience;
}

const ExperienceCard = ({ experience }: ExperienceCardProps) => {
  return (
    <article className="experience-card" aria-label={experience.name}>
      <svg className="file-fold" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M.5 .5v19h19L.5 .5Z" />
      </svg>
      <div className="file-label" aria-hidden="true">
        <svg className="file-mark" viewBox="0 0 20 18" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M3 1h9l5 5v11H3V1Zm9 0v5h5M6 9h8m-8 3h8" />
        </svg>
        ARQUIVO / EXPERIÊNCIA
      </div>
      <div className="experience-heading">
        <div className="experience-title"><h3>{experience.name}</h3><span>{experience.date}</span></div>
        <div className="experience-role">
          <span className="tag-square" aria-hidden="true" />
          <span>{experience.role}</span>
        </div>
      </div>
      <div className="card-body">
        {(experience?.links || experience?.badge) && (
          <div className="flex gap-2 flex-wrap mb-1">
            {experience?.badge && (
              <span className="tag">
                <span className="tag-square" aria-hidden="true" />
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

        <p className="text-muted-foreground">
          {experience.description}
        </p>
      </div>
    </article>
  );
};

export default ExperienceCard;
