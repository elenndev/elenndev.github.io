import { useEffect, useRef, useState } from "react";

interface CircleRingProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  subNodeLabel?: string;
}

// Cada seção é um ponto sobre os anéis do radar: topo, inferior direito e
// inferior esquerdo. Os botões são HTML (acessíveis por teclado) sobrepostos
// ao SVG decorativo.
// x/y são o ponto de ancoragem do chip no viewBox 280x280 (mesmos % do CSS),
// usados para desenhar a linha que conecta cada nó ao centro do radar.
const nodes = [
  { id: "sobre", label: "Sobre Mim", positionClass: "radar-node--top", x: 140, y: 56 },
  { id: "experiencia", label: "Experiência", positionClass: "radar-node--right", x: 241, y: 202 },
  { id: "projetos", label: "Projetos", positionClass: "radar-node--left", x: 39, y: 202 },
];

const CircleRing = ({ activeSection, onSectionChange, subNodeLabel }: CircleRingProps) => {
  // Mantém o sub-nó montado durante a animação de saída quando ele some.
  const [renderedLabel, setRenderedLabel] = useState(subNodeLabel);
  const [isLeaving, setIsLeaving] = useState(false);
  const exitTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (subNodeLabel) {
      window.clearTimeout(exitTimer.current);
      setRenderedLabel(subNodeLabel);
      setIsLeaving(false);
    } else if (renderedLabel) {
      setIsLeaving(true);
      const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      exitTimer.current = window.setTimeout(
        () => {
          setRenderedLabel(undefined);
          setIsLeaving(false);
        },
        reduceMotion ? 0 : 180,
      );
    }
    return () => window.clearTimeout(exitTimer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subNodeLabel]);

  const displayLabel = subNodeLabel ?? renderedLabel;

  return (
    <div className="radar">
      <svg viewBox="0 0 280 280" className="radar-svg" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="0.8">
          <circle cx="140" cy="140" r="101" />
          <circle cx="140" cy="140" r="87" strokeDasharray="1 5" className="radar-dashed-ring" />
          <circle cx="140" cy="140" r="65" />
          <path d="M140 39v202M39 140h202" className="radar-crosshair" />
        </g>
        <g>
          {nodes.map((node) => (
            <line
              key={node.id}
              x1="140"
              y1="140"
              x2={node.x}
              y2={node.y}
              className={`radar-link${activeSection === node.id ? " radar-link-active" : ""}`}
            />
          ))}
          {displayLabel && (
            <line
              key={displayLabel}
              x1="39"
              y1="202"
              x2="22"
              y2="241"
              className={`radar-link-sub${isLeaving ? " radar-link-sub-leaving" : ""}`}
            />
          )}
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
        {displayLabel && (
          <span
            key={displayLabel}
            className={`radar-node radar-subnode${isLeaving ? " radar-subnode-leaving" : ""}`}
            role="img"
            aria-label={`Projeto ${displayLabel.replace("/", " de ")}`}
            aria-hidden={isLeaving || undefined}
          >
            {displayLabel}
          </span>
        )}
      </div>
    </div>
  );
};

export default CircleRing;
