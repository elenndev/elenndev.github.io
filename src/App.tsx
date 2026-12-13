import { useState, useEffect, useRef, useCallback } from "react";
import SectionContent from "./components/ui/SectionContent";
import GraphNav from "./components/GraphNav";
import ThemeToggle from "./components/ThemeToggle";
import ScrollTopBottomButton from "./components/ScrollTopBottomButton";
import ContactLinks from "./components/ui/ContactLinks";
import { projects, type IProject } from "./data";

const sections = ["sobre", "experiencia", "projetos"];

// Elementos que mudam de lugar na troca de seção (radar e coluna direita)
// e ganham uma transição FLIP de deslize no desktop.
const FLIP_SELECTORS = [".graph-visual", ".orbital-right"];

export const App = () => {
  const [activeSection, setActiveSection] = useState("sobre");
  const [selectedProject, setSelectedProject] = useState<IProject | null>(null);
  const cooldownRef = useRef(false);

  const changeSection = useCallback(
    (direction: 1 | -1) => {
      if (cooldownRef.current) return;
      const currentIndex = sections.indexOf(activeSection);
      const nextIndex = currentIndex + direction;
      if (nextIndex < 0 || nextIndex >= sections.length) return;
      cooldownRef.current = true;
      if (sections[nextIndex] !== "projetos") setSelectedProject(null);
      setActiveSection(sections[nextIndex]);
      // Scroll back to top when changing section
      window.scrollTo({ top: 0, behavior: "smooth" });
      setTimeout(() => {
        cooldownRef.current = false;
      }, 800);
    },
    [activeSection],
  );

  // Clique na navegação (radar): troca a seção e rola até centralizar o
  // título da seção clicada na viewport.
  const handleSectionChange = useCallback((section: string) => {
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const wideLayout = window.matchMedia?.("(min-width: 1024px)").matches;

    // FLIP: captura a posição atual do radar/coluna antes da troca de layout
    // para deslizarem até o novo lugar em vez de "teleportarem".
    const rects = new Map<string, { x: number; y: number }>();
    if (!reduceMotion && wideLayout) {
      FLIP_SELECTORS.forEach((sel) => {
        const el = document.querySelector(sel);
        if (el) {
          const r = el.getBoundingClientRect();
          rects.set(sel, { x: r.x, y: r.y });
        }
      });
    }

    if (section !== "projetos") setSelectedProject(null);
    setActiveSection(section);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        rects.forEach((old, sel) => {
          const el = document.querySelector(sel) as HTMLElement | null;
          if (!el) return;
          const r = el.getBoundingClientRect();
          const dx = old.x - r.x;
          const dy = old.y - r.y;
          if (!dx && !dy) return;
          el.style.animation = "none";
          el.style.transition = "none";
          el.style.transform = `translate(${dx}px, ${dy}px)`;
          void el.offsetHeight;
          el.style.transition = "transform .32s ease-out";
          el.style.transform = "";
        });

        document.getElementById("section-heading")?.scrollIntoView?.({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "center",
        });
      });
    });
  }, []);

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

  const subNodeLabel =
    activeSection === "projetos" && selectedProject
      ? `${projects.findIndex((p) => p === selectedProject) + 1}/${projects.length}`
      : undefined;

  return (
    <main className="portfolio-shell">
      <a href="#section-heading" className="skip-link">Pular para o conteúdo</a>
      <header className="utility-header">
        <a className="site-id" href="/" aria-label="Elenndev, início">
          <span className="pixel-mark" aria-hidden="true">✳</span>
          <span>ELENNDEV</span>
        </a>
        <ThemeToggle />
      </header>
      <div className={`workspace${activeSection === "experiencia" ? " workspace-experiencia" : ""}`}>
        {activeSection !== "experiencia" && (
          <div className="navigation-panel">
            <GraphNav
              activeSection={activeSection}
              onSectionChange={handleSectionChange}
              subNodeLabel={subNodeLabel}
            />
          </div>
        )}

        <div className="content-panel">
          <div className="identity">
            <h1>Elenndev<span className="wordmark-dot">.</span></h1>
            <p className="identity-role">Desenvolvedora FullStack Júnior — React, Node.js e TypeScript</p>
          </div>
          <section id="section-content" tabIndex={-1} aria-label="Conteúdo da seção">
            <SectionContent
              activeSection={activeSection}
              selectedProject={selectedProject}
              onSelectedProjectChange={setSelectedProject}
              navSlot={
                activeSection === "experiencia" ? (
                  <GraphNav
                    activeSection={activeSection}
                    onSectionChange={handleSectionChange}
                    subNodeLabel={subNodeLabel}
                  />
                ) : undefined
              }
            />
          </section>
        </div>
      </div>
      <footer className="workspace-footer">
        <span className="footer-label">Contato</span>
        <ContactLinks />
      </footer>
      <ScrollTopBottomButton />
    </main>
  );
};

