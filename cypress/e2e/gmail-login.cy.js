describe("Login no Gmail", () => {
  beforeEach(() => {
    cy.visit("/signin");
    cy.get("body").should("be.visible");
  });

  it("Deve navegar até a página de login e verificar elementos", () => {
    cy.url().should("include", "accounts.google.com");
    cy.get("#identifierId").should("be.visible");
    cy.get("#identifierNext").should("be.visible");
    cy.contains("Fazer login")
      .should("be.visible")
      .or(cy.contains("Sign in").should("be.visible"));
  });

  it("Deve preencher o campo de email e navegar para senha", () => {
    cy.get("#identifierId").should("be.visible").type("george@gmail.com");
    cy.get("#identifierNext").click();
    cy.get('input[name="Passwd"]', { timeout: 10000 }).should("be.visible");
    cy.url().should("include", "signin");
    cy.get('input[name="Passwd"]').type("george123");
    cy.get("#passwordNext").should("be.visible");
  });

  it("Deve mostrar erro com email inválido", () => {
    cy.get("#identifierId").type("email-invalido");
    cy.get("#identifierNext").click();
    cy.get("[data-a11y-tooltip-text]", { timeout: 5000 }).should("be.visible");
  });

  it("Deve validar campo de email obrigatório", () => {
    cy.get("#identifierNext").click();
    cy.get("#identifierId").should("be.focused");
  });

  it("Deve verificar link 'Esqueceu o email?'", () => {
    cy.contains("Esqueceu o email?")
      .should("be.visible")
      .and("have.attr", "href");
  });

  it("Deve verificar opção 'Criar conta'", () => {
    cy.contains("Criar conta").should("be.visible").and("have.attr", "href");
  });
});
