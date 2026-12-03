import { type ReactNode } from "react";
import { cn } from "../utils/cn";
import cv from "../assets/Elen Santos CV - Desenvolvedora FullStack.pdf";

interface GraphNavProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  avatarSlot?: ReactNode;
}

const sections = [
  { id: "sobre", label: "Sobre Mim" },
  { id: "experiencia", label: "Experiência" },
  { id: "projetos", label: "Projetos" },

];

const GraphNav = ({
  activeSection,
  onSectionChange,
  avatarSlot,
}: GraphNavProps) => {
  return (
    <nav className="graph-nav" aria-label="Navegação por seções">
      <div className="graph-visual" aria-hidden="true">{avatarSlot}</div>
      <div className="graph-tree">
        {sections.map((section, index) => (
          <div className="graph-branch" key={section.id}>
            <button
              type="button"
              aria-current={activeSection === section.id ? "page" : undefined}
              onClick={() => onSectionChange(section.id)}
              className={cn("graph-node", activeSection === section.id && "graph-node-active")}
            >
              <span className="node-index" aria-hidden="true">0{index + 1}</span>
              <span>{section.label}</span>
              <span className="node-pointer" aria-hidden="true">↗</span>
            </button>
          </div>
        ))}
        <div className="graph-branch cv-branch">
          <a className="graph-node cv-node" href={cv} download>
            <span className="node-index" aria-hidden="true">↓</span>
            <span>Download CV</span><span className="node-pointer" aria-hidden="true">.pdf</span>
          </a>
        </div>
      </div>
      <p className="graph-footnote" aria-hidden="true">ESCOLHA UM NÓ PARA EXPLORAR<br />── CONEXÕES EM CONSTRUÇÃO</p>
    </nav>
  );
};

export default GraphNav;
