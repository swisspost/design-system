const BANNER_ID = '105e67d8-31e9-4d0b-87ff-685aba31fd4c';

describe('banner', () => {
  describe('default', () => {
    beforeEach(() => {
      cy.getComponent('banner', BANNER_ID);
    });

    it('should render', () => {
      cy.get('@banner').should('exist');
    });

    it('should not have a close button', () => {
      cy.get('@banner').find('post-closebutton').should('not.exist');
    });
  });

  describe('dismissible', () => {
    beforeEach(() => {
      cy.getComponent('banner', BANNER_ID, 'dismissible');
    });

    it('should have a close button', () => {
      cy.get('@banner').find('post-closebutton').should('be.visible');
    });

    it('should be removed after the dismiss button is clicked', () => {
      cy.get('@banner').find('post-closebutton').click();
      cy.get('@banner').should('not.exist');
    });
  });

  describe('role', () => {
    const ROLES = {
      info: 'status',
      success: 'status',
      warning: 'status',
      error: 'alert',
      grief: 'status',
    };

    Object.entries(ROLES).forEach(([type, role]) => {
      it(`should have role="${role}" on the ${type} banner`, () => {
        const story = type === 'error' ? 'error-banner' : 'default';
        const url =
          type === 'error'
            ? `/iframe.html?id=${BANNER_ID}--${story}`
            : `/iframe.html?id=${BANNER_ID}--${story}&args=type:${type}`;
        cy.visit(url);
        cy.get(`post-banner[data-hydrated]`, { timeout: 30000 }).as('banner');
        cy.get('@banner').should('have.attr', 'role', role);
      });
    });

    it('should keep the status role for unsupported types', () => {
      cy.visit(`/iframe.html?id=${BANNER_ID}--default&args=type:unsupported`);
      cy.get(`post-banner[data-hydrated]`, { timeout: 30000 }).as('banner');
      cy.get('@banner').should('have.attr', 'role', 'status');
    });

    it('should keep a role set by the user when the type changes', () => {
      cy.visit(`/iframe.html?id=${BANNER_ID}--default&args=type:warning`);
      cy.get(`post-banner[data-hydrated]`, { timeout: 30000 }).as('banner');
      cy.get('@banner').invoke('attr', 'role', 'alert');
      cy.get('@banner').invoke('attr', 'type', 'warning');
      cy.get('@banner').should('have.attr', 'role', 'alert');
    });

    it('should keep the default role when the type changes', () => {
      cy.visit(`/iframe.html?id=${BANNER_ID}--error-banner`);
      cy.get(`post-banner[data-hydrated]`, { timeout: 30000 }).as('banner');
      cy.get('@banner').invoke('attr', 'type', 'warning');
      cy.get('@banner').should('have.attr', 'role', 'alert');
    });
  });

  describe('color scheme', () => {
    const CONTENT_SCHEMES = {
      info: 'light',
      success: 'light',
      warning: 'light',
      error: 'light',
      grief: 'dark',
    };

    beforeEach(() => {
      cy.getComponent('banner', BANNER_ID);
    });

    Object.entries(CONTENT_SCHEMES).forEach(([type, scheme]) => {
      it(`should apply the ${scheme} scheme to the content of the ${type} banner, not to the host`, () => {
        cy.get('@banner').invoke('attr', 'type', type);
        cy.get('@banner').should('have.css', 'color-scheme', 'light');
        cy.get('@banner')
          .shadow()
          .find('.post-banner-content')
          .should('have.css', 'color-scheme', scheme);
      });
    });
  });
});

describe('Accessibility', () => {
  it('Has no detectable a11y violations on load for all variants', () => {
    cy.getSnapshots('banner');
    cy.checkA11y('#root-inner', undefined, violations => {
      expect(violations).to.have.length(0);
    });
  });
});
