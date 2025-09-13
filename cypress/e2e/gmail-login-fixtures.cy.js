describe("Login no Gmail - Usando Fixtures", () => {
  let testData;

  before(() => {
    cy.fixture("example").then((data) => {
      testData = data;
    });
  });

  beforeEach(() => {
    cy.visit(testData?.urls?.loginPage || "/signin");
    cy.get("body").should("be.visible");
  });

  it("Deve preencher email e navegar para senha usando fixtures", () => {
    cy.loginGmail(
      testData.users.validUser.email,
      testData.users.validUser.password
    );
    cy.get(testData.selectors.passwordField, { timeout: 10000 }).should(
      "be.visible"
    );
  });

  it("Deve mostrar erro com email inválido", () => {
    cy.get(testData.selectors.emailField).type(
      testData.users.invalidUser.email
    );
    cy.get(testData.selectors.nextButton).click();
    cy.get(testData.selectors.errorMessage, { timeout: 5000 }).should(
      "be.visible"
    );
  });

  it("Deve validar campo de email obrigatório", () => {
    cy.get(testData.selectors.nextButton).click();
    cy.get(testData.selectors.emailField).should("be.focused");
  });
});
