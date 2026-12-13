import { useState, useEffect, useRef, useCallback } from "react";
import SectionContent from "./components/ui/SectionContent";
import GraphNav from "./components/GraphNav";
import ThemeToggle from "./components/ThemeToggle";
import ScrollTopBottomButton from "./components/ScrollTopBottomButton";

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

  // Clique na navegação (radar): troca a seção e rola até centralizar o
  // título da seção clicada na viewport.
  const handleSectionChange = useCallback((section: string) => {
    setActiveSection(section);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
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
              navSlot={
                activeSection === "experiencia" ? (
                  <GraphNav
                    activeSection={activeSection}
                    onSectionChange={handleSectionChange}
                  />
                ) : undefined
              }
            />
          </section>
        </div>
      </div>
      <ScrollTopBottomButton />
    </main>
  );
};

