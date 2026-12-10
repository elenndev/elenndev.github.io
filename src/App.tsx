import { useState, useEffect, useRef, useCallback } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import CircleRing from "./components/CircleRing";
import SectionContent from "./components/ui/SectionContent";
import GraphNav from "./components/GraphNav";
import ThemeToggle from "./components/ThemeToggle";

const sections = ["sobre", "experiencia", "projetos"];

export const App = () => {
  const [activeSection, setActiveSection] = useState("sobre");
  const cooldownRef = useRef(false);

  const changeSection = useCallback(
    (direction: 1 | -1) => {
      if (cooldownRef.current) return;
      const currentIndex = sections.indexOf(activeSection);
      const nextIndex = currentIndex + direction;
      if (nextIndex < 0 || nextIndex >= sections.length) return;
      cooldownRef.current = true;
      setActiveSection(sections[nextIndex]);
      // Scroll back to top when changing section
      window.scrollTo({ top: 0, behavior: "smooth" });
      setTimeout(() => {
        cooldownRef.current = false;
      }, 800);
    },
    [activeSection],
  );

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      const el = document.documentElement;
      const atTop = window.scrollY <= 0;
      const atBottom =
        window.scrollY + window.innerHeight >= el.scrollHeight - 2;

      if (atTop && e.deltaY < 0) {
        e.preventDefault();
        changeSection(-1);
      } else if (atBottom && e.deltaY > 0) {
        e.preventDefault();
        changeSection(1);
      }
    };

    // Touch handling for mobile
    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    const handleTouchEnd = (e: TouchEvent) => {
      const deltaY = touchStartY - e.changedTouches[0].clientY;
      const el = document.documentElement;
      const atTop = window.scrollY <= 0;
      const atBottom =
        window.scrollY + window.innerHeight >= el.scrollHeight - 2;

      if (atTop && deltaY < -50) {
        changeSection(-1);
      } else if (atBottom && deltaY > 50) {
        changeSection(1);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [changeSection]);
  return (
    <main className="portfolio-shell">
      <a href="#section-heading" className="skip-link">Pular para o conteúdo</a>
      <header className="utility-header">
        <a className="site-id" href="/" aria-label="Elenndev, início">
          <span className="pixel-mark" aria-hidden="true">✳</span>
          <span>ELENNDEV<span className="utility-subtitle">PORTFÓLIO / DESENVOLVIMENTO</span></span>
        </a>
        <ThemeToggle />
      </header>
      <div className="workspace">
        <div className="navigation-panel">
          <div className="panel-caption"><span><span className="orbital-marker">II. / </span>IDEIAS EM ÓRBITA</span><span>[ N ]</span></div>
          <GraphNav
            activeSection={activeSection}
            onSectionChange={setActiveSection}
            avatarSlot={<CircleRing />}
          />
        </div>

        <div className="content-panel">
          <div className="identity">
            <p className="eyebrow"><span className="status-square" /> CÓDIGO, PESSOAS & POSSIBILIDADES</p>
            <h1>Elenndev<span className="wordmark-dot">.</span></h1>
            <p className="identity-role">Desenvolvedora FullStack Júnior</p>
            <div className="identity-rule" aria-hidden="true"><span>DEV / PORTFÓLIO PESSOAL</span><span>[ EL ]</span></div>
          </div>
          <section id="section-content" tabIndex={-1} aria-label="Conteúdo da seção">
            <SectionContent activeSection={activeSection} />
          </section>
        </div>
      </div>

      <footer className="workspace-footer">
        <span className="footer-index">0{sections.indexOf(activeSection) + 1} / 03 <span>— {activeSection === "experiencia" ? "EXPERIÊNCIA" : activeSection.toUpperCase()}</span></span>
      <button
        type="button"
        aria-label={activeSection === "projetos" ? "Seção anterior" : "Próxima seção"}
        onClick={() => {
          const isLast = activeSection === sections[sections.length - 1];
          changeSection(isLast ? -1 : 1);
        }}
        className="section-step"
      >
        {activeSection === sections[sections.length - 1] ? (
          <><span>SEÇÃO ANTERIOR</span><ChevronUp size={16} /></>
        ) : (
          <><span>PRÓXIMA SEÇÃO</span><ChevronDown size={16} /></>
        )}
      </button>
      </footer>
    </main>
  );
};

