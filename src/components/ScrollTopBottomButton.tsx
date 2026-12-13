import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";

// Botão flutuante (mobile): leva ao final da página; já no final, leva de
// volta ao início. A visibilidade/posição é controlada via CSS (só mobile).
const ScrollTopBottomButton = () => {
  const [atBottom, setAtBottom] = useState(false);

  useEffect(() => {
    const update = () => {
      const el = document.documentElement;
      setAtBottom(window.scrollY + window.innerHeight >= el.scrollHeight - 24);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const handleClick = () => {
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo?.({
      top: atBottom ? 0 : document.documentElement.scrollHeight,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <button
      type="button"
      className="scroll-fab"
      aria-label={atBottom ? "Ir para o início da página" : "Ir para o final da página"}
      onClick={handleClick}
    >
      {atBottom ? (
        <ArrowUp size={20} aria-hidden="true" />
      ) : (
        <ArrowDown size={20} aria-hidden="true" />
      )}
    </button>
  );
};

export default ScrollTopBottomButton;
