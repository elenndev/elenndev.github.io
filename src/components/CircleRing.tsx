const CircleRing = () => {
  return (
    <div className="radar" aria-hidden="true">
      <svg viewBox="0 0 280 280" className="radar-svg">
        <defs>
          <path id="radar-type-path" d="M140,140 m-118,0 a118,118 0 1,1 236,0 a118,118 0 1,1 -236,0" />
        </defs>
        <text className="radar-type"><textPath href="#radar-type-path">DESENVOLVIMENTO WEB · IDEIAS EM CONEXÃO · ELENNDEV · </textPath></text>
        <g fill="none" stroke="currentColor" strokeWidth="0.8">
          <circle cx="140" cy="140" r="101" />
          <circle cx="140" cy="140" r="87" strokeDasharray="1 5" />
          <circle cx="140" cy="140" r="65" />
          <circle cx="140" cy="140" r="45" />
          <path d="M140 25v230M25 140h230" className="radar-crosshair" />
        </g>
        <circle cx="140" cy="140" r="23" className="radar-core" />
        <path d="M133 134l-6 6 6 6m14-12 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <rect x="237" y="136" width="8" height="8" className="radar-point" />
      </svg>
      <span className="radar-coordinate">[ EL / DEV ]</span>
    </div>
  );
};

export default CircleRing;
