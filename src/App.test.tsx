import { render, screen } from "@testing-library/react";
import App from "./App";

test("affiche la page d'accueil Horizon Vacances", () => {
  render(<App />);
  expect(screen.getAllByText("Vacances").length).toBeGreaterThan(0);
});
