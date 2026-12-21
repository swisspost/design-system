describe('Skiplinks', () => {
  ['light', 'dark'].forEach(scheme => {
    it(scheme, () => {
      cy.visit(`/iframe.html?id=snapshots--skiplinks-${scheme}`);
      cy.get('.skiplinks-container', { timeout: 30000 }).should('be.visible');
      cy.percySnapshot(`Skiplinks ${scheme}`, { widths: [1440] });
    });
  });
});
