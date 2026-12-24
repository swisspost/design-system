describe('Deprecated user menu docs', () => {
  const docsId = '45fc1125-467a-4499-bfd3-e1e9d1d84f8d--docs';
  const storyId = '45fc1125-467a-4499-bfd3-e1e9d1d84f8d';

  for (const story of ['logged-out', 'logged-in']) {
    it(`aligns the ${story} header with its iframe edges`, () => {
      cy.viewport(1280, 900);
      cy.visit(`/iframe.html?id=${docsId}&viewMode=docs`);
      cy.get(`iframe[src*="id=${storyId}--${story}"]`)
        .its('0.contentDocument.body')
        .find('post-header[data-hydrated]')
        .should($header => {
          const { top, left } = $header[0].getBoundingClientRect();
          expect(top).to.equal(0);
          expect(left).to.equal(0);
        })
        .as('header');

      if (story === 'logged-out') {
        cy.get('@header').find('a[slot="post-login"]').should('be.visible');
      } else {
        cy.get('@header').find('post-menu-trigger button').click();
        cy.get('@header').find('post-menu-item a').first().should('be.visible');
      }
    });
  }
});
