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
    text: "Desenvolvedora full stack na FWK Global, graduanda em Engenharia de Software. Por lá, integro a freireAI à plataforma Orfeu — ligando suas rotas e componentes aos fluxos do sistema — e trabalho na evolução da plataforma como um todo. No dia a dia, modelo domínios e permissões, desenho arquiteturas e investigo gargalos de performance e condições de corrida em produção, reproduzindo as falhas com testes locais para corrigi-las na arquitetura. Minha trajetória começou no Programa Impulse, onde fui aluna destaque, liderei um projeto da prototipação ao pitch e voltei como monitora técnica, orientando squads de inovação da concepção à entrega.",
  },
  experiencia: {
    title: "Experiência",
    text: "Da modelagem de regras de negócio à correção de gargalos em produção — o que faço em cada experiência, em tópicos.",
  },
  projetos: {
    title: "Projetos",
    text: "Projetos que nasceram de problemas reais — vender sem depender de catálogo manual, doar com transparência, autenticar com segurança — e viraram sistemas: regras de negócio, integrações e testes.",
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
