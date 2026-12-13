import { Download } from "lucide-react";
import CircleRing from "./CircleRing";
import cv from "../assets/Elen Santos CV - Desenvolvedora FullStack.pdf";

interface GraphNavProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  subNodeLabel?: string;
}

const GraphNav = ({ activeSection, onSectionChange, subNodeLabel }: GraphNavProps) => {
  return (
    <nav className="graph-nav" aria-label="Navegação por seções">
      <div className="graph-visual">
        <CircleRing activeSection={activeSection} onSectionChange={onSectionChange} subNodeLabel={subNodeLabel} />
      </div>
      <a className="cv-link" href={cv} download>
        <Download size={14} aria-hidden="true" />
        Baixar CV (PDF)
      </a>
    </nav>
  );
};

export default GraphNav;
