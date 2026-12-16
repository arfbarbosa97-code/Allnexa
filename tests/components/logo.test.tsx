import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Logo } from "@/components/brand/logo";

describe("Logo", () => {
  it("mostra 'All' em preto e 'nexa' em bege", () => {
    render(<Logo />);
    const link = screen.getByRole("link", { name: /allnexa/i });
    expect(link).toHaveAttribute("href", "/");
    expect(screen.getByText("All")).toHaveClass("text-ink");
    expect(screen.getByText("nexa")).toHaveClass("text-gold");
  });

  it("mostra a variante Business", () => {
    render(<Logo business href={null} />);
    expect(screen.getByText("Business")).toBeInTheDocument();
  });
});
