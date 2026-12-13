import {
  SiReact,
  SiNodedotjs,
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiGreensock,
  SiPostgresql,
  SiNestjs,
  SiDocker,
} from "react-icons/si";
import type { IconType } from "react-icons";

const iconMap: Record<string, IconType> = {
  React: SiReact,
  "Node.js": SiNodedotjs,
  PostgreSQL: SiPostgresql,
  TypeScript: SiTypescript,
  Nest: SiNestjs,
  "Next.js": SiNextdotjs,
  "Tailwind CSS": SiTailwindcss,
  Docker: SiDocker,
  GSAP: SiGreensock,
};

interface SkillCardProps {
  name: string;
}

const SkillCard = ({ name }: SkillCardProps) => {
  const Icon = iconMap[name];

  return (
    <div className="skill-row">
      <span className="skill-icon" aria-hidden="true">
        {Icon && <Icon size={20} />}
      </span>
      <span className="skill-name-text">{name}</span>
    </div>
  );
};

export default SkillCard;
