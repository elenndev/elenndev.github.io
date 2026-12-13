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
      <span className="folder-face">
        {project.image && (
          <span className="project-card-media">
            <img className="project-card-image" src={project.image} alt="" loading="lazy" />
          </span>
        )}
        <span className="card-heading">
          <span>{project.name}</span>
        </span>
        <span className="card-body">
          <span className="text-muted-foreground">
            {project.shortDescription}
          </span>
          <span className="flex gap-2 flex-wrap">
            {project.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </span>
          <span className="card-action">Ver detalhes</span>
        </span>
      </span>
    </button>
  );
};

export default ProjectCard;
