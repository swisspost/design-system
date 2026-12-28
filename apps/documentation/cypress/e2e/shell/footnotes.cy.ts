export {};

describe('Footnotes in the documentation shell', () => {
  it('moves focus between the reference and the footnote', () => {
    const shellUrl = Cypress.expose('shellUrl') ?? 'http://localhost:9000';
    cy.visit(`${shellUrl}/bookmark?page=1a1b4cab-d0a8-4b01-bd85-b70e18668cb5`);
    cy.get('post-docs-preview iframe')
      .its('0.contentDocument.body')
      .should('not.be.empty')
      .as('preview');

    cy.get('@preview').find('[data-footnote-ref]').first().click();
    cy.location('hash').should('equal', '#user-content-fn-1');
    cy.get('@preview')
      .find('#user-content-fn-1')
      .should($target => expect($target[0].ownerDocument.activeElement).to.equal($target[0]));
    cy.press(Cypress.Keyboard.Keys.TAB);
    cy.get('@preview')
      .find('#user-content-fn-1 a')
      .first()
      .should($link => expect($link[0].ownerDocument.activeElement).to.equal($link[0]));

    cy.get('@preview').find('[data-footnote-backref]').first().click();
    cy.location('hash').should('equal', '#user-content-fnref-1');
    cy.get('@preview')
      .find('#user-content-fnref-1')
      .should($target => expect($target[0].ownerDocument.activeElement).to.equal($target[0]));
    cy.get('@preview').find('#user-content-fn-1').should('not.have.attr', 'tabindex');
  });
});
