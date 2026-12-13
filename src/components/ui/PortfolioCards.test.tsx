import { fireEvent, render, screen, within } from "@testing-library/react";
import { experiences, projects } from "../../data";
import ProjectCard from "./ProjectCard";
import ExperienceCard from "./ExperienceCard";

test("a project folder keeps its label, content and single open action", () => {
  const onOpen = jest.fn();
  render(<ProjectCard project={projects[0]} onClick={onOpen} />);

  const folder = screen.getByRole("button", { name: `Abrir projeto: ${projects[0].name}` });
  expect(within(folder).getByText("PASTA / PROJETO")).toHaveAttribute("aria-hidden", "true");
  expect(within(folder).getByText(projects[0].name)).toBeInTheDocument();
  expect(within(folder).getByText(projects[0].shortDescription)).toBeInTheDocument();
  projects[0].tags.forEach((tag) => expect(within(folder).getByText(tag)).toBeInTheDocument());
  expect(screen.getAllByRole("button")).toHaveLength(1);
  fireEvent.click(folder);
  expect(onOpen).toHaveBeenCalledTimes(1);
});

test("an experience file stays a readable article with its original external link", () => {
  const experience = experiences[2];
  render(<ExperienceCard experience={experience} />);

  const file = screen.getByRole("article", { name: experience.name });
  expect(within(file).getByText("ARQUIVO / EXPERIÊNCIA")).toHaveAttribute("aria-hidden", "true");
  expect(within(file).getByRole("heading", { name: experience.name })).toBeInTheDocument();
  expect(within(file).getByText(experience.date)).toBeInTheDocument();
  expect(within(file).getByText(experience.role)).toBeInTheDocument();
  expect(within(file).getByText(experience.description)).toBeInTheDocument();
  expect(within(file).getByText(experience.badge!)).toBeInTheDocument();
  expect(within(file).queryByRole("button")).not.toBeInTheDocument();
  const link = within(file).getByRole("link", { name: "GitHub" });
  expect(link).toHaveAttribute("href", experience.links![0].href);
  expect(link).toHaveAttribute("rel", "noopener noreferrer");
});
