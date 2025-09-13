Cypress.Commands.add("loginGmail", (email, password) => {
  cy.visit("/signin");
  cy.get("#identifierId").type(email);
  cy.get("#identifierNext").click();
  cy.get('input[name="Passwd"]', { timeout: 10000 }).should("be.visible");
  cy.get('input[name="Passwd"]').type(password);
});

Cypress.Commands.add("fillGmailEmail", (email) => {
  cy.get("#identifierId").type(email);
  cy.get("#identifierNext").click();
});

Cypress.Commands.add("waitForElement", (selector, timeout = 10000) => {
  cy.get(selector, { timeout }).should("be.visible");
});

Cypress.Commands.add("shouldBeOnGoogleLoginPage", () => {
  cy.url().should("include", "accounts.google.com");
  cy.get("#identifierId").should("be.visible");
});
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
