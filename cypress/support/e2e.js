import "./commands";

beforeEach(() => {
  cy.intercept("GET", "**/analytics/**", { statusCode: 200, body: {} });
  cy.intercept("POST", "**/analytics/**", { statusCode: 200, body: {} });
  cy.viewport(1440, 900);
});

Cypress.on("uncaught:exception", (err, runnable) => {
  if (err.message.includes("ResizeObserver loop limit exceeded")) {
    return false;
  }
  if (err.message.includes("Non-Error promise rejection captured")) {
    return false;
  }
  return true;
});
