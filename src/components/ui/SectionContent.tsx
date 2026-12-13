import { type ReactNode } from "react";
import SkillCard from "././SkillCard";
import ExperienceCard from "././ExperienceCard";
import ProjectCard from "././ProjectCard";
import ProjectDetail from "././ProjectDetail";
import ContactLinks from "./ContactLinks";
import { experiences, type IProject, projects } from "../../data";

interface SectionContentProps {
  activeSection: string;
  navSlot?: ReactNode;
  selectedProject: IProject | null;
  onSelectedProjectChange: (project: IProject | null) => void;
}

const stacks = [
  "TypeScript",
  "Node.js",
  "React",
  "PostgreSQL",
  "Docker",
  "Nest",
  "Next.js",
];

const content: Record<string, { title: string; text: string }> = {
  sobre: {
    title: "Sobre Mim",
    text: "Dev FullStack com experiência em construção e evolução de produtos digitais, atuando desde a identificação de problemas até a entrega de soluções funcionais. Tenho prática em colaborar em decisões arquiteturais, documentação técnica e organização de processos de desenvolvimento, além de experiência com liderança de projetos e trabalho em equipe. Já participei tanto de iniciativas profissionais quanto de projetos voluntários, contribuindo com planejamento técnico, revisão de código e desenvolvimento de aplicações escaláveis e bem estruturadas. Busco constantemente aprimorar minhas habilidades, mantendo foco em qualidade de código, clareza de comunicação e entrega de soluções que gerem valor real para usuários e equipes.",
  },
  experiencia: {
    title: "Experiência",
    text: "Atuo no desenvolvimento e evolução de aplicações web com React, NextJs, Node.js e TypeScript, participando da implementação de funcionalidades, manutenção de sistemas, decisões técnicas e colaboração em projetos de produto e iniciativas voluntárias.",
  },
  projetos: {
    title: "Projetos",
    text: "Desenvolvimento de portfólios interativos, dashboards administrativos, landing pages responsivas, e-commerce com integração de pagamento, e aplicações full-stack com autenticação e banco de dados.",
  },
};

const SectionContent = ({ activeSection, navSlot, selectedProject, onSelectedProjectChange }: SectionContentProps) => {
  const section = content[activeSection];

  const handleNextProject = () => {
    if (!selectedProject) return;
    const index = projects.findIndex((p) => p === selectedProject);
    onSelectedProjectChange(projects[(index + 1) % projects.length]);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
        document.getElementById("section-heading")?.scrollIntoView?.({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "center",
        });
      });
    });
  };

  // Show project detail view
  if (activeSection === "projetos" && selectedProject) {
    return (
      <ProjectDetail
        key={selectedProject.name}
        project={selectedProject}
        onBack={() => onSelectedProjectChange(null)}
        onNext={handleNextProject}
      />
    );
  }

  return (
    <div key={activeSection} className={`section-content section-${activeSection}`}>
      <div className="orbital-left animate-enter-left">
        <div className="section-heading">
          <h2 id="section-heading" tabIndex={-1}>{section.title}</h2>
        </div>
        <p className="section-description">{section.text}</p>
        {activeSection === "sobre" && <ContactLinks />}
        {activeSection === "experiencia" && navSlot}
        {activeSection === "projetos" && <div className="section-cards">
          {projects.slice(0, 2).map((project) => <ProjectCard key={project.name} project={project} onClick={() => onSelectedProjectChange(project)} />)}
        </div>}
      </div>

      <section className="orbital-right animate-enter-right" aria-label={activeSection === "sobre" ? "Ferramentas e tecnologias" : activeSection === "experiencia" ? "Experiências" : "Outros projetos"}>
        {activeSection === "sobre" && <h3 className="stack-caption">Tecnologias</h3>}
        <div className={`section-cards ${activeSection === "sobre" ? "skill-grid" : ""}`}>
          {activeSection === "sobre" && stacks.map((stack) => <SkillCard key={stack} name={stack} />)}
          {activeSection === "experiencia" && experiences.map((exp) => <ExperienceCard key={exp.name} experience={exp} />)}
          {activeSection === "projetos" && projects.slice(2).map((project) => <ProjectCard key={project.name} project={project} onClick={() => onSelectedProjectChange(project)} />)}
        </div>
      </section>
    </div>
  );
};

export default SectionContent;
