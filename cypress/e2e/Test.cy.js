describe('Login Test', () => {
  it('should log in and then close site', () => {
    // Prevent app errors from failing the test
    Cypress.on('uncaught:exception', () => false);

    // Step 1: Visit the site
    cy.visit('https://bha.sites2.timechamp.io/');

    // Step 2: Enter credentials
    cy.get('#username').type('saipraveen@snovasys.com');
    cy.get('#password').type('S@iP#r@v33n^');

    // Step 3: Click Sign in
    cy.contains('button', 'Sign in')
      .should('not.be.disabled')
      .click();

    // Step 4: Verify login success
    cy.url({ timeout: 10000 }).should('include', '/activitytracker/activitydashboard');

    // Step 5: End test (this is effectively "closing" the site)
    // Cypress automatically closes the browser after the test finishes.
  });
});