describe('Tag', () => {
  it('tag (html)', () => {
    cy.visit('/iframe.html?id=snapshots--tag');
    cy.get('.tag post-icon', { timeout: 30000 }).should('be.visible');
    cy.percySnapshot('Tag (Standard HTML)', { widths: [1440] });
  });

  it('truncates long text while keeping signal icons visible', () => {
    cy.visit('/iframe.html?id=snapshots--tag');
    ['.tag-info:not(:has(post-icon))', '.tag-info:has(post-icon)'].forEach(selector => {
      cy.contains(selector, 'Long text - Lorem ipsum').parent().invoke('css', 'max-width', '160px');
      cy.contains(selector, 'Long text - Lorem ipsum')
        .find('.tag-text')
        .should('have.css', 'text-overflow', 'ellipsis')
        .and(text => expect(text[0].scrollWidth).to.be.greaterThan(text[0].clientWidth));
    });
    cy.contains('.tag-info:has(post-icon)', 'Long text - Lorem ipsum')
      .find('post-icon')
      .should('be.visible')
      .and('have.css', 'flex-shrink', '0');
  });
});
