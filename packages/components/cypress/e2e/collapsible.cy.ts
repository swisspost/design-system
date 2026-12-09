const COLLAPSIBLE_ID = '6a91848c-16ec-4a23-bc45-51c797b5b2c3';
const FIXTURE_PATH = './cypress/fixtures/post-collapsible.test.html';

describe('collapsible', () => {
  describe('default', () => {
    beforeEach(() => {
      cy.getComponents(COLLAPSIBLE_ID, 'default', 'post-collapsible', 'post-collapsible-trigger');
      cy.get('@collapsible-trigger').find('.btn').as('trigger');
    });

    it('should have a collapsible', () => {
      cy.get('@collapsible').should('exist');
    });

    it('should have a trigger', () => {
      cy.get('@trigger').should('exist');
    });

    it('should show the collapsible', () => {
      cy.get('@collapsible').should('be.visible');
    });

    it('should set the correct ARIA attribute on the trigger', () => {
      cy.get('@collapsible')
        .invoke('attr', 'id')
        .then(collapsibleId => {
          cy.get('@trigger').should('have.attr', 'aria-controls', collapsibleId);
        });

      cy.get('@trigger').should('have.attr', 'aria-expanded', 'true');
    });

    it('should hide the collapsible after clicking on the trigger once', () => {
      cy.get('@trigger').click();
      cy.get('@collapsible').should('be.hidden');
    });

    it('should update the "aria-expanded" attribute after hiding the collapsible', () => {
      cy.get('@trigger').click();
      cy.get('@trigger').should('have.attr', 'aria-expanded', 'false');
    });

    it('should show the collapsible after clicking on the trigger twice', () => {
      cy.get('@trigger').dblclick();
      cy.get('@collapsible').should('be.visible');
    });

    it('should update the "aria-expanded" attribute after showing the collapsible', () => {
      cy.get('@trigger').dblclick();
      cy.get('@trigger').should('have.attr', 'aria-expanded', 'true');
    });

  });

  describe('initially collapsed', () => {
    beforeEach(() => {
      cy.getComponents(
        COLLAPSIBLE_ID,
        'initially-collapsed',
        'post-collapsible',
        'post-collapsible-trigger',
      );
      cy.get('@collapsible-trigger').find('.btn').as('trigger');
    });

    it('should hide the collapsible', () => {
      cy.get('@collapsible').should('be.hidden');
    });

    it('should show the collapsible after clicking on the trigger once', () => {
      cy.get('@trigger').click();
      cy.get('@collapsible').should('be.visible');
    });

    it('should hide the collapsible after clicking on the trigger twice', () => {
      cy.get('@trigger').dblclick();
      cy.get('@collapsible').should('be.hidden');
    });
  });

  describe('wrapped collapsible', () => {
    beforeEach(() => {
      cy.getComponents(
        COLLAPSIBLE_ID,
        'wrapped-collapsible',
        'post-collapsible',
        'post-collapsible-trigger',
      );
      cy.get('@collapsible-trigger').find('.btn').as('trigger');
    });

    it('should have a collapsible', () => {
      cy.get('@collapsible').should('exist');
    });

    it('should show the collapsible', () => {
      cy.get('@collapsible').should('be.visible');
    });

    it('should set aria-controls to an auto-generated id on the trigger', () => {
      cy.get('@collapsible')
        .invoke('attr', 'id')
        .then(collapsibleId => {
          expect(collapsibleId).to.match(/^collapsible-/);
          cy.get('@trigger').should('have.attr', 'aria-controls', collapsibleId);
        });
    });

    it('should set aria-expanded to true when the collapsible is expanded', () => {
      cy.get('@trigger').should('have.attr', 'aria-expanded', 'true');
    });

    it('should hide the collapsible after clicking on the trigger once', () => {
      cy.get('@trigger').click();
      cy.get('@collapsible').should('be.hidden');
    });

    it('should update aria-expanded to false after hiding the collapsible', () => {
      cy.get('@trigger').click();
      cy.get('@trigger').should('have.attr', 'aria-expanded', 'false');
    });

    it('should show the collapsible after clicking on the trigger twice', () => {
      cy.get('@trigger').dblclick();
      cy.get('@collapsible').should('be.visible');
    });

    it('should update aria-expanded to true after showing the collapsible', () => {
      cy.get('@trigger').dblclick();
      cy.get('@trigger').should('have.attr', 'aria-expanded', 'true');
    });
  });

  describe('content visibility', { baseUrl: null }, () => {
    beforeEach(() => {
      cy.visit(FIXTURE_PATH);
      cy.get('#nested-inner-button post-collapsible[data-hydrated]').as('collapsible');
      cy.get('[data-testid="real-trigger"]').as('trigger');
    });

    it('shows initially expanded content', () => {
      cy.get('@collapsible')
        .shadow()
        .find('div')
        .should('be.visible')
        .and('not.have.attr', 'hidden');
      cy.get('@collapsible').find('button').should('be.visible');
    });

    it('hides initially collapsed content', () => {
      cy.document().then(document => {
        const collapsible = document.createElement('post-collapsible');
        collapsible.id = 'initially-collapsed-content';
        collapsible.setAttribute('collapsed', '');
        collapsible.innerHTML = '<button>Initially collapsed content</button>';
        document.body.append(collapsible);
      });

      cy.get('#initially-collapsed-content[data-hydrated]')
        .shadow()
        .find('div')
        .should('not.be.visible')
        .and('have.attr', 'hidden');
      cy.get('#initially-collapsed-content button').should('not.be.visible');
    });

    it('hides content after closing and shows it when opening starts', () => {
      cy.get('@collapsible').then($collapsible => {
        const element = $collapsible[0];
        const animate = element.animate.bind(element);

        cy.stub(element, 'animate').callsFake((keyframes, options) => {
          const animation = animate(keyframes, options);
          animation.pause();
          return animation;
        });
      });

      cy.get('@trigger').click();
      cy.get('@collapsible').should('have.attr', 'data-animating');
      cy.get('@collapsible').shadow().find('div').should('not.have.attr', 'hidden');
      cy.get('@collapsible').then($collapsible => {
        $collapsible[0].getAnimations().forEach(animation => animation.finish());
      });
      cy.get('@collapsible')
        .shadow()
        .find('div')
        .should('not.be.visible')
        .and('have.attr', 'hidden');
      cy.get('@collapsible').find('button').should('not.be.visible');

      cy.get('@trigger').click();
      cy.get('@collapsible').should('have.attr', 'data-animating');
      cy.get('@collapsible').shadow().find('div').should('not.have.attr', 'hidden');
      cy.get('@collapsible').then($collapsible => {
        $collapsible[0].getAnimations().forEach(animation => animation.finish());
      });
      cy.get('@collapsible').shadow().find('div').should('be.visible');
      cy.get('@collapsible').find('button').should('be.visible');
    });
  });

  describe('trigger wiring ignores buttons inside the collapsible panel', { baseUrl: null }, () => {
    beforeEach(() => {
      cy.visit(FIXTURE_PATH);

      cy.get('#nested-inner-button').as('section');
      cy.get('@section').find('post-collapsible[data-hydrated]').as('collapsible');

      cy.get('[data-testid="real-trigger"]').as('trigger');
    });

    it('wires the button outside the panel, not the one inside it', () => {
      cy.get('@collapsible').should('be.visible');

      cy.get('@trigger').click();

      cy.get('@collapsible').should('be.hidden');
    });

    it('does not toggle when the inner button is clicked', () => {
      cy.get('@collapsible').should('be.visible');

      cy.get('@collapsible').find('button').contains('Button inside the panel').click();

      cy.get('@collapsible').should('be.visible');
      cy.get('@trigger').should('have.attr', 'aria-expanded', 'true');
    });
  });
});

describe('Accessibility', () => {
  it('Has no detectable a11y violations on load for all variants', () => {
    cy.getSnapshots('collapsible');
    cy.checkA11y('#root-inner', undefined, violations => {
      expect(violations).to.have.length(0);
    });
  });
});
