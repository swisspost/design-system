export {};

const DOCS_PAGE = '/iframe.html?id=1a1b4cab-d0a8-4b01-bd85-b70e18668cb5--docs&viewMode=docs';

describe('MDX footnotes', () => {
  it('renders linked references and navigates to the footnote and back', () => {
    cy.visit(DOCS_PAGE);
    cy.get('[data-footnote-ref]').should('have.length', 2);
    cy.get('[data-footnotes]').should('have.class', 'small').prev().should('match', 'hr');
    cy.get('[data-footnotes]').then(([section]) => {
      const fontSize = parseFloat(getComputedStyle(section).fontSize);
      const parentFontSize = parseFloat(getComputedStyle(section.parentElement!).fontSize);
      expect(fontSize).to.be.closeTo(parentFontSize * 0.8, 0.1);
    });
    cy.get('#footnote-label')
      .should('have.class', 'visually-hidden')
      .and('have.css', 'position', 'absolute')
      .and('contain.text', 'Footnotes')
      .find('a')
      .should('not.exist');
    cy.get('[data-footnote-ref]').first().should('have.attr', 'aria-describedby', 'footnote-label');
    cy.get('[data-footnotes] ol > li').should('have.length', 2);
    cy.get('[data-footnotes] a[href="https://www.w3.org/WAI/WCAG22/Techniques/general/G1"]').should(
      'exist',
    );
    cy.get('[data-footnote-ref]').first().click();
    cy.location('hash').should('equal', '#user-content-fn-1');
    cy.get('[data-footnotes] [data-footnote-backref]').first().click();
    cy.location('hash').should('equal', '#user-content-fnref-1');
  });
});
