import { ArrowLeft } from "lucide-react";
import type { IProject } from "../../data";
import { linkIcons } from "./LinksIcons";

interface ProjectDetailProps {
  project: IProject;
  onBack: () => void;
}

const ProjectDetail = ({ project, onBack }: ProjectDetailProps) => {
  const image = project.image;

  return (
    <div className="project-detail">
      <div className="orbital-left animate-fade-in">
      {/* Back button */}
      <button
        onClick={onBack}
        type="button"
        className="project-link w-fit"
      >
        <ArrowLeft size={16} />
        Voltar
      </button>

      {/* Project header */}
      <h2 id="section-heading" tabIndex={-1} className="detail-heading">{project.name}</h2>

      {/* Image */}
      {image && (
        <div className="border border-border overflow-hidden w-full max-w-lg">
          <img
            src={image}
            alt={project.name}
            className="w-full h-auto object-cover"
            loading="lazy"
          />
        </div>
      )}

      </div>
      <section className="orbital-right animate-fade-in" aria-label="Sobre o projeto">
      <p className="orbital-index" aria-hidden="true"><span className="orbital-marker">III. / </span>SOBRE O PROJETO</p>
      {/* Description */}
      <p className="text-muted-foreground">
        {project.description}
      </p>

      {/* Features */}
      <div className="flex flex-col gap-1.5">
        <h3 className="stack-caption">Detalhes:</h3>
        <ul className="flex flex-col gap-1">
          {project.featuresAndDetails.map((feature) => (
            <li
              key={feature}
              className="text-muted-foreground flex items-start gap-2"
            >
              <span className="tag-square mt-2 bg-primary" aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>
      </div>

      {/* Tags */}
      <div className="flex gap-2 flex-wrap">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="tag"
          >
            <span className="tag-square" aria-hidden="true" />
            {tag}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="flex gap-3 flex-wrap">
        {project.links.map((link) => (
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
      </section>
    </div>
  );
};

export default ProjectDetail;
