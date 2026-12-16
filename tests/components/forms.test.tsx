import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { AuthForm } from "@/components/forms/auth-form";
import { QuoteForm } from "@/components/forms/quote-form";
import { categories } from "@/lib/data/demo/categories";
import { locations } from "@/lib/data/demo/locations";

describe("AuthForm (demonstração)", () => {
  it("simula o início de sessão sem enviar dados", async () => {
    const user = userEvent.setup();
    render(<AuthForm mode="entrar" />);
    await user.type(screen.getByLabelText("Email"), "teste@exemplo.pt");
    await user.type(screen.getByLabelText("Palavra-passe"), "palavrapasse");
    await user.click(screen.getByRole("button", { name: "Entrar" }));
    expect(screen.getByRole("status")).toHaveTextContent(/nenhum dado foi enviado/i);
  });

  it("pré-seleciona o tipo de conta Business", () => {
    render(<AuthForm mode="registar" defaultType="business" />);
    expect(screen.getByRole("radio", { name: /business/i })).toBeChecked();
    expect(screen.getByLabelText("Nome do negócio ou profissional")).toBeInTheDocument();
  });
});

describe("QuoteForm (demonstração)", () => {
  it("valida e simula o envio de um pedido de orçamento", async () => {
    const user = userEvent.setup();
    render(<QuoteForm categories={categories} locations={locations} defaultCategory="eventos" />);

    expect(screen.getByLabelText("Categoria")).toHaveValue("eventos");
    await user.selectOptions(screen.getByLabelText("Localização"), "braga");
    await user.type(
      screen.getByLabelText("Descreve o que precisas"),
      "Preciso de organização de um jantar para 40 pessoas.",
    );
    await user.type(screen.getByLabelText("Nome"), "Cliente Demo");
    await user.type(screen.getByLabelText("Email"), "cliente@exemplo.pt");
    await user.click(screen.getByRole("button", { name: "Enviar pedido de orçamento" }));

    const status = screen.getByRole("status");
    expect(status).toHaveTextContent("Eventos");
    expect(status).toHaveTextContent(/nenhum dado foi enviado/i);
  });
});

describe("formulários reagem a mudanças de parâmetros", () => {
  it("QuoteForm com nova chave mostra a nova categoria", () => {
    const { rerender } = render(
      <QuoteForm key="eventos" categories={categories} locations={locations} defaultCategory="eventos" />,
    );
    expect(screen.getByLabelText("Categoria")).toHaveValue("eventos");
    rerender(
      <QuoteForm key="saude" categories={categories} locations={locations} defaultCategory="saude" />,
    );
    expect(screen.getByLabelText("Categoria")).toHaveValue("saude");
  });
});
