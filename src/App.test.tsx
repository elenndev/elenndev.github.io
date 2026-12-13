import "@testing-library/jest-dom";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { App } from "./App";
import { projects } from "./data";

test("the orbital layout keeps technologies in a separate labeled content region", () => {
  render(<App />);

  const tools = screen.getByRole("region", { name: "Ferramentas e tecnologias" });
  expect(within(tools).getByText("TypeScript")).toBeInTheDocument();
  expect(within(tools).getByText("Next.js")).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /sobre mim/i })).toBeInTheDocument();

  const content = screen.getByRole("region", { name: "Conteúdo da seção" });
  expect(within(content).getByRole("link", { name: /email/i })).toHaveAttribute("href", "mailto:elenndev@gmail.com");
  expect(within(content).getByRole("link", { name: /linkedin/i })).toHaveAttribute("href", "https://www.linkedin.com/in/elen-damares/");
  expect(within(content).getByRole("link", { name: /github/i })).toHaveAttribute("href", "https://github.com/elenndev");
  // Os mesmos contatos também aparecem no rodapé.
  expect(screen.getAllByRole("link", { name: /github/i })).toHaveLength(2);
});

test("graph navigation exposes the active section and opens keyboard-accessible project details", () => {
  render(<App />);

  const nav = screen.getByRole("navigation", { name: "Navegação por seções" });
  expect(nav).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /sobre mim/i })).toHaveAttribute("aria-current", "page");
  fireEvent.click(screen.getByRole("button", { name: /projetos/i }));
  expect(screen.getByRole("button", { name: /projetos/i })).toHaveAttribute("aria-current", "page");
  fireEvent.click(screen.getByRole("button", { name: new RegExp(`Abrir projeto: ${projects[0].name}`) }));
  expect(screen.getByRole("heading", { name: projects[0].name })).toBeInTheDocument();
  const details = screen.getByRole("region", { name: "Detalhes do projeto" });
  expect(screen.getByText(projects[0].description)).toBeInTheDocument();
  expect(within(details).getByText(projects[0].featuresAndDetails[0])).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /próximo projeto/i }));
  expect(screen.getByRole("heading", { name: projects[1].name })).toBeInTheDocument();
  expect(screen.getByText("2/5")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /voltar/i }));
  expect(screen.getByRole("button", { name: new RegExp(`Abrir projeto: ${projects[0].name}`) })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /experiência/i }));
  expect(screen.getByText("FWK Global")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /baixar cv/i })).toHaveAttribute("download");
  expect(screen.getByRole("button", { name: /ativar tema/i })).toBeInTheDocument();
});
