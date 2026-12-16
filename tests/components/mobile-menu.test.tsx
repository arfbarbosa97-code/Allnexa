import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { mainNav } from "@/lib/config/site";

describe("MobileMenu", () => {
  it("abre, fecha e responde à tecla Escape", async () => {
    const user = userEvent.setup();
    render(<MobileMenu items={mainNav} />);

    const button = screen.getByRole("button", { name: "Abrir menu" });
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("link", { name: "Pedir orçamento" })).not.toBeInTheDocument();

    await user.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: "Pedir orçamento" })).toBeVisible();
    expect(screen.getByRole("link", { name: "Allnexa Business" })).toBeVisible();

    await user.keyboard("{Escape}");
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(button).toHaveFocus();
  });
});
