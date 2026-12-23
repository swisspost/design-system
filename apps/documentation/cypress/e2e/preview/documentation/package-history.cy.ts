const PACKAGE_HISTORY_DOCS_PAGE =
  '/iframe.html?id=edfb619b-fda1-4570-bf25-20830303d483--docs&viewMode=docs';

describe('Package history', () => {
  it('shows releases when the dialog opens', () => {
    cy.visit(PACKAGE_HISTORY_DOCS_PAGE);

    cy.get('#PackageShieldsDialog').then($dialog => {
      const dialog = $dialog[0] as HTMLDialogElement;
      dialog.showModal = () => dialog.setAttribute('open', '');
    });

    cy.contains('button', 'Show Package History').click();

    cy.get('#PackageShieldsDialog').should('be.visible');
    cy.get('#PackageShieldsDialog .dialog-body > .d-sm-flex').should('have.length.greaterThan', 0);
  });
});
