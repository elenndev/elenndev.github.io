import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import ThemeToggle from "./ThemeToggle";

beforeEach(() => {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: jest.fn().mockReturnValue({ matches: true }),
  });
  localStorage.clear();
  document.documentElement.removeAttribute("data-theme");
});

test("switches between dark and light themes and restores the saved choice", () => {
  localStorage.setItem("portfolio-theme", "dark");
  const { unmount } = render(<ThemeToggle />);

  fireEvent.click(screen.getByRole("button", { name: /ativar tema claro/i }));
  expect(document.documentElement).toHaveAttribute("data-theme", "light");
  expect(localStorage.getItem("portfolio-theme")).toBe("light");

  unmount();
  render(<ThemeToggle />);
  fireEvent.click(screen.getByRole("button", { name: /ativar tema escuro/i }));
  expect(document.documentElement).toHaveAttribute("data-theme", "dark");
  expect(localStorage.getItem("portfolio-theme")).toBe("dark");
});
