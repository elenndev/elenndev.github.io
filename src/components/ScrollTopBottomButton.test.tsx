import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import ScrollTopBottomButton from "./ScrollTopBottomButton";

beforeEach(() => {
  Object.defineProperty(document.documentElement, "scrollHeight", {
    configurable: true,
    value: 3000,
  });
  Object.defineProperty(window, "scrollY", { configurable: true, value: 0 });
  window.scrollTo = jest.fn();
});

test("scrolls to the bottom, then back to the top once at the end", () => {
  render(<ScrollTopBottomButton />);

  fireEvent.click(screen.getByRole("button", { name: /ir para o final/i }));
  expect(window.scrollTo).toHaveBeenCalledWith({ top: 3000, behavior: "smooth" });

  Object.defineProperty(window, "scrollY", { configurable: true, value: 3000 });
  fireEvent(window, new Event("scroll"));

  fireEvent.click(screen.getByRole("button", { name: /ir para o início/i }));
  expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
});
