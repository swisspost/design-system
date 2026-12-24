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

  describe('state changes', { baseUrl: null }, () => {
    beforeEach(() => {
      cy.visit(FIXTURE_PATH);
      cy.get('#by-id post-collapsible[data-hydrated]').as('collapsible');
      cy.get('#by-id post-collapsible-trigger .btn').as('trigger');
    });

    it('starts from the current height when toggled during an animation', () => {
      cy.get('@collapsible').then($collapsible => {
        const element = $collapsible[0];
        const animate = element.animate.bind(element);

        cy.stub(element, 'animate')
          .callsFake((keyframes, options) => {
            const animation = animate(keyframes, options);
            animation.pause();
            return animation;
          })
          .as('animate');
      });

      cy.get('@trigger').click();
      cy.get('@collapsible').then($collapsible => {
        const element = $collapsible[0];
        const expandedHeight = element.scrollHeight;
        element.getAnimations()[0].currentTime = 175;

        const interruptedHeight = getComputedStyle(element).height;
        expect(Number.parseFloat(interruptedHeight)).to.be.within(1, expandedHeight - 1);

        cy.get('@trigger').click();
        cy.get('@animate').its('secondCall.args.0.0.height').should('eq', interruptedHeight);
      });

      cy.get('@collapsible').shadow().find('div').should('not.have.attr', 'hidden');
      cy.get('@collapsible').then($collapsible => {
        const animations = $collapsible[0].getAnimations();
        expect(animations).to.have.length(1);
        animations[0].finish();
      });

      cy.get('@collapsible').should('not.have.attr', 'data-animating');
      cy.get('@collapsible').invoke('prop', 'offsetHeight').should('be.greaterThan', 0);
      cy.get('@collapsible').should($collapsible => {
        expect($collapsible[0].getAnimations()).to.have.length(0);
      });
    });

    it('settles in the state of the last toggle when toggled repeatedly', () => {
      cy.get('@collapsible')
        .then($collapsible => {
          const collapsible = $collapsible[0] as HTMLPostCollapsibleElement;
          return Promise.all([collapsible.toggle(), collapsible.toggle(), collapsible.toggle()]);
        })
        .should('deep.equal', [false, false, false]);

      cy.get('@collapsible').should('not.have.attr', 'data-animating');
      cy.get('@collapsible').should('have.prop', 'offsetHeight', 0);
      cy.get('@collapsible').shadow().find('div').should('have.attr', 'hidden');
      cy.get('@trigger').should('have.attr', 'aria-expanded', 'false');
    });

    it('settles in the new state when its animation is cancelled externally', () => {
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
      cy.get('@collapsible').then($collapsible => {
        $collapsible[0].getAnimations().forEach(animation => animation.cancel());
      });

      cy.get('@collapsible').should('not.have.attr', 'data-animating');
      cy.get('@collapsible').should('have.prop', 'offsetHeight', 0);
      cy.get('@collapsible').shadow().find('div').should('have.attr', 'hidden');
      cy.get('@trigger').should('have.attr', 'aria-expanded', 'false');
    });

    it('applies the final state without animating when reduced motion is preferred', () => {
      cy.window().then(win => {
        const matchMedia = win.matchMedia.bind(win);
        cy.stub(win, 'matchMedia').callsFake((query: string) =>
          query === '(prefers-reduced-motion: reduce)'
            ? ({ matches: true, media: query } as MediaQueryList)
            : matchMedia(query),
        );
      });

      cy.get('@collapsible').then($collapsible => {
        const collapsible = $collapsible[0] as HTMLPostCollapsibleElement;
        const animate = cy.spy(collapsible, 'animate');
        const content = collapsible.shadowRoot.querySelector('div');

        return collapsible.toggle(false).then(() => {
          expect(animate).to.have.callCount(0);
          expect(collapsible.offsetHeight).to.equal(0);
          expect(content).to.have.attr('hidden');
          expect(collapsible).not.to.have.attr('data-animating');

          return collapsible.toggle(true).then(() => {
            expect(animate).to.have.callCount(0);
            expect(collapsible.offsetHeight).to.be.greaterThan(0);
            expect(content).not.to.have.attr('hidden');
          });
        });
      });
    });

    it('applies changes of the "collapsed" property made outside of toggle', () => {
      cy.get('@collapsible').then($collapsible => {
        const collapsible = $collapsible[0] as HTMLPostCollapsibleElement;
        const content = collapsible.shadowRoot.querySelector('div');

        collapsible.collapsed = true;
        expect(collapsible.offsetHeight).to.equal(0);
        expect(content).to.have.attr('hidden');

        collapsible.collapsed = false;
        expect(collapsible.offsetHeight).to.be.greaterThan(0);
        expect(content).not.to.have.attr('hidden');
      });
    });

    it('emits "postToggle" once per actual change of the "collapsed" property', () => {
      cy.get('@collapsible').then($collapsible => {
        const collapsible = $collapsible[0] as HTMLPostCollapsibleElement;
        const onToggle = cy.spy().as('onToggle');
        collapsible.addEventListener('postToggle', (e: CustomEvent<boolean>) => onToggle(e.detail));

        collapsible.collapsed = true;
        collapsible.collapsed = true;
        collapsible.setAttribute('collapsed', '');
        collapsible.removeAttribute('collapsed');
        collapsible.collapsed = false;
      });

      cy.get('@onToggle').should('have.been.calledTwice');
      cy.get('@onToggle').its('firstCall.args.0').should('equal', false);
      cy.get('@onToggle').its('secondCall.args.0').should('equal', true);
      cy.get('@trigger').should('have.attr', 'aria-expanded', 'true');
    });

    it('updates the triggers referring to it by id as soon as the state changes', () => {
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
      cy.get('@trigger').should('have.attr', 'aria-expanded', 'false');
    });

    it('settles and updates the triggers when hidden during the animation', () => {
      cy.get('@collapsible')
        .then($collapsible => {
          const collapsible = $collapsible[0] as HTMLPostCollapsibleElement;
          const section = collapsible.closest('section');

          const toggled = collapsible.toggle(false);
          section.hidden = true;

          return toggled.finally(() => (section.hidden = false));
        })
        .should('equal', false);

      cy.get('@collapsible').should('have.prop', 'offsetHeight', 0);
      cy.get('@trigger').should('have.attr', 'aria-expanded', 'false');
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
