import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import { App } from "./App";
import { projects } from "./data";

test("graph navigation exposes the active section and opens keyboard-accessible project details", () => {
  render(<App />);

  const nav = screen.getByRole("navigation", { name: "Navegação por seções" });
  expect(nav).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /sobre mim/i })).toHaveAttribute("aria-current", "page");
  fireEvent.click(screen.getByRole("button", { name: /projetos/i }));
  expect(screen.getByRole("button", { name: /projetos/i })).toHaveAttribute("aria-current", "page");
  fireEvent.click(screen.getByRole("button", { name: new RegExp(`Abrir projeto: ${projects[0].name}`) }));
  expect(screen.getByRole("heading", { name: projects[0].name })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /voltar/i }));
  expect(screen.getByRole("button", { name: new RegExp(`Abrir projeto: ${projects[0].name}`) })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /experiência/i }));
  expect(screen.getByText("FWK Global")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /download cv/i })).toHaveAttribute("download");
  expect(screen.getByRole("button", { name: /ativar tema/i })).toBeInTheDocument();
});
