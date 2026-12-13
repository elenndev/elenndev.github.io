import type { IProject } from "../../data";

interface ProjectCardProps {
  project: IProject;
  onClick?: () => void;
}

const ProjectCard = ({ project, onClick }: ProjectCardProps) => {
  return (
    <button
      type="button"
      aria-label={`Abrir projeto: ${project.name}`}
      onClick={onClick}
      className="project-card"
    >
      <span className="folder-tab" aria-hidden="true">
        <svg className="file-mark" viewBox="0 0 20 18" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M1 16V2h6l3 3h9v11H1Zm0-9h18" />
        </svg>
        PASTA / PROJETO
      </span>
      <span className="folder-face">
        <span className="card-heading">
          <span>{project.name}</span><span aria-hidden="true">↗</span>
        </span>
        <span className="card-body">
          <span className="text-muted-foreground">
            {project.shortDescription}
          </span>
          <span className="flex gap-2 flex-wrap">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="tag"
              >
                <span className="tag-square" aria-hidden="true" />
                {tag}
              </span>
            ))}
          </span>
          <span className="card-action">VER PROJETO <span aria-hidden="true">→</span></span>
        </span>
      </span>
    </button>
  );
};

export default ProjectCard;
