import { DESKTOP_BREAKPOINT, NON_DESKTOP_VIEWPORT_WIDTH } from '../../../support/breakpoints';

describe('Pre-configured Header docs', () => {
  const DOCS_ID = 'ebb11274-091b-4cb7-9a3f-3e0451c9a865--docs';
  const STORY_ID = 'ebb11274-091b-4cb7-9a3f-3e0451c9a865--default';

  const getControlRow = (name: string) => cy.contains('.docblock-argstable tbody tr', name);

  const visitDocs = (viewportWidth: number) => {
    cy.viewport(viewportWidth, 900);
    cy.visit(`/iframe.html?id=${DOCS_ID}&viewMode=docs`);

    // Query aliases are re-run on every use, so they also resolve after the iframe reloads
    cy.get(`iframe[src*="id=${STORY_ID}"]`).its('0.contentWindow').as('storyWindow');
    cy.get(`iframe[src*="id=${STORY_ID}"]`)
      .its('0.contentDocument.body')
      .find('swisspost-internet-header')
      .as('storyInternetHeader');
    cy.get('@storyInternetHeader').find('post-header[data-hydrated]').as('storyHeader');
  };

  [NON_DESKTOP_VIEWPORT_WIDTH, 1920].forEach(viewportWidth => {
    it(`should scroll the iframe without overflowing its canvas at ${viewportWidth}px`, () => {
      visitDocs(viewportWidth);

      cy.get(`iframe[src*="id=${STORY_ID}"]`)
        .closest('.docs-story')
        .children()
        .first()
        .should($wrapper => {
          expect($wrapper[0].scrollHeight).to.equal($wrapper[0].clientHeight);
        });

      cy.get('@storyWindow').should(win => {
        const doc = win.document.documentElement;
        expect(doc.scrollHeight).to.be.greaterThan(doc.clientHeight);
        win.scrollTo(0, 100);
        expect(win.scrollY).to.be.greaterThan(0);
      });
    });
  });

  it('should show the non-desktop header when the preview is narrower than the desktop breakpoint', () => {
    visitDocs(NON_DESKTOP_VIEWPORT_WIDTH);

    cy.window().its('innerWidth').should('be.gte', DESKTOP_BREAKPOINT);
    cy.get('@storyWindow').its('innerWidth').should('be.lt', DESKTOP_BREAKPOINT);

    cy.get('@storyHeader').shadow().find('.burger-button').should('exist');
    cy.get('@storyHeader').shadow().find('.audience').should('not.exist');
  });

  it('should show the desktop header when the preview is wider than the desktop breakpoint', () => {
    visitDocs(1920);

    cy.get('@storyWindow').its('innerWidth').should('be.gte', DESKTOP_BREAKPOINT);

    cy.get('@storyHeader').shadow().find('.burger-button').should('not.exist');
    cy.get('@storyHeader').shadow().find('.audience').should('exist');
  });

  it('should update the story and the code snippet when the controls change', () => {
    visitDocs(NON_DESKTOP_VIEWPORT_WIDTH);

    cy.get('.sbdocs-preview').first().find('pre').as('source');
    cy.get('@source').should('contain.text', 'language="en"');

    getControlRow('language').find('input[type="radio"][value="de"]').check({ force: true });

    cy.get('@storyInternetHeader').should('have.attr', 'language', 'de');
    cy.get('@source').should('contain.text', 'language="de"');
  });
});
