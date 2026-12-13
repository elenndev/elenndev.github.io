interface CircleRingProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

// Cada seção é um ponto sobre os anéis do radar: topo, inferior direito e
// inferior esquerdo. Os botões são HTML (acessíveis por teclado) sobrepostos
// ao SVG decorativo.
const nodes = [
  { id: "sobre", label: "Sobre Mim", positionClass: "radar-node--top" },
  { id: "experiencia", label: "Experiência", positionClass: "radar-node--right" },
  { id: "projetos", label: "Projetos", positionClass: "radar-node--left" },
];

const CircleRing = ({ activeSection, onSectionChange }: CircleRingProps) => {
  return (
    <div className="radar">
      <svg viewBox="0 0 280 280" className="radar-svg" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="0.8">
          <circle cx="140" cy="140" r="101" />
          <circle cx="140" cy="140" r="87" strokeDasharray="1 5" className="radar-dashed-ring" />
          <circle cx="140" cy="140" r="65" />
          <path d="M140 39v202M39 140h202" className="radar-crosshair" />
        </g>
        <circle cx="140" cy="140" r="24" className="radar-core" />
        <text x="140" y="145" textAnchor="middle" className="radar-core-text">
          {"</>"}
        </text>
      </svg>
      <div className="radar-nodes">
        {nodes.map((node) => {
          const isActive = activeSection === node.id;
          return (
            <button
              key={node.id}
              type="button"
              aria-current={isActive ? "page" : undefined}
              onClick={() => onSectionChange(node.id)}
              className={`radar-node ${node.positionClass}${isActive ? " radar-node-active" : ""}`}
            >
              <span className="radar-node-dot" aria-hidden="true" />
              {node.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CircleRing;
