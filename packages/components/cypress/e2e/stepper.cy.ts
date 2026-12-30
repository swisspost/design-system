describe('stepper', { baseUrl: null }, () => {
  beforeEach(() => {
    cy.visit('./cypress/fixtures/post-stepper.test.html');
    cy.get('post-stepper[data-hydrated]').its('0.selectedIndex').should('equal', -1);
    cy.get('post-stepper[data-hydrated] post-stepper-item').should($items => {
      expect($items).to.have.length(5);
      expect($items[0].style.getPropertyValue('--step-number')).to.equal('"1"');
    });
  });

  afterEach(() => {
    cy.reload();
  });

  it('should render the post-stepper component', () => {
    cy.get('post-stepper').should('exist');
  });

  // Errors

  it('should log an error if the current label is missing', () => {
    cy.window().then(win => {
      cy.spy(win.console, 'error').as('consoleError');
    });
    cy.get('post-stepper[data-hydrated]').invoke('attr', 'text-current-step', null);
    cy.get('@consoleError').should('be.called');
  });

  it('should log an error if the completed label is missing', () => {
    cy.window().then(win => {
      cy.spy(win.console, 'error').as('consoleError');
    });
    cy.get('post-stepper[data-hydrated]').invoke('attr', 'text-completed-step', null);
    cy.get('@consoleError').should('be.called');
  });

  it('should log an error if the mobile step label does not contain {number}', () => {
    cy.window().then(win => {
      cy.spy(win.console, 'error').as('consoleError');
    });
    cy.get('post-stepper[data-hydrated]').invoke('attr', 'text-step-number', 'Step:');
    cy.get('@consoleError').should('be.called');
  });

  it('should log an error if the mobile step label is missing', () => {
    cy.window().then(win => {
      cy.spy(win.console, 'error').as('consoleError');
    });
    cy.get('post-stepper[data-hydrated]').invoke('attr', 'text-step-number', null);
    cy.get('@consoleError').should('be.called');
  });

  // Dynamic classes

  it('should set all inactive classes when current-index is negative', () => {
    cy.get('post-stepper').invoke('attr', 'current-index', -1);
    cy.get('post-stepper')
      .find('post-stepper-item')
      .should($items => {
        expect($items.filter('.stepper-item-inactive').length).to.equal(5);
      });
  });

  it('should set first step as active when current-index is 0', () => {
    cy.get('post-stepper').invoke('attr', 'current-index', 0);
    cy.get('post-stepper')
      .find('post-stepper-item')
      .should($items => {
        expect($items[0]).to.have.class('stepper-item-current');
        expect($items.filter('.stepper-item-inactive').length).to.equal(4);
      });
  });

  it('should set third step as active when current-index is 2', () => {
    cy.get('post-stepper').invoke('attr', 'current-index', 2);
    cy.get('post-stepper')
      .find('post-stepper-item')
      .should($items => {
        expect($items[2]).to.have.class('stepper-item-current');
        expect($items.filter('.stepper-item-completed').length).to.equal(2);
        expect($items.filter('.stepper-item-inactive').length).to.equal(2);
      });
  });

  it('should set all steps as complete but the last when current-index is last element', () => {
    cy.get('post-stepper').invoke('attr', 'current-index', 4);
    cy.get('post-stepper')
      .find('post-stepper-item')
      .should($items => {
        expect($items[4]).to.have.class('stepper-item-current');
        expect($items.filter('.stepper-item-completed').length).to.equal(4);
        expect($items.filter('.stepper-item-inactive').length).to.equal(0);
      });
  });

  it('should set all steps as complete when current-index is bigger than the steps length', () => {
    cy.get('post-stepper').invoke('attr', 'current-index', 5);
    cy.get('post-stepper')
      .find('post-stepper-item')
      .should($items => {
        expect($items.filter('.stepper-item-current').length).to.equal(0);
        expect($items.filter('.stepper-item-completed').length).to.equal(5);
        expect($items.filter('.stepper-item-inactive').length).to.equal(0);
      });
  });

  // Accessibility and labels

  it('should set aria-current="step" on the current step', () => {
    cy.get('post-stepper').invoke('attr', 'current-index', 1);
    cy.get('post-stepper').invoke('attr', 'selected-index', 1);
    cy.get('post-stepper')
      .find('post-stepper-item')
      .eq(1)
      .should('have.attr', 'aria-current', 'step');
  });

  it('should set aria-live="polite" on the current step', () => {
    cy.get('post-stepper').invoke('attr', 'current-index', 1);
    cy.get('post-stepper').invoke('attr', 'selected-index', 1);
    cy.get('post-stepper')
      .find('post-stepper-item')
      .eq(1)
      .should('have.attr', 'aria-live', 'polite');
  });

  it('should not have aria-live="polite" on future step', () => {
    cy.get('post-stepper').invoke('attr', 'current-index', 1);
    cy.get('post-stepper').invoke('attr', 'selected-index', 1);
    cy.get('post-stepper-item').eq(1).should('have.attr', 'aria-live', 'polite');
    cy.get('post-stepper').find('post-stepper-item').eq(2).should('not.have.attr', 'aria-live');
  });

  it('should set current label on the current step', () => {
    cy.get('post-stepper').invoke('attr', 'current-index', 1);
    cy.get('post-stepper').invoke('attr', 'selected-index', 1);
    cy.get('post-stepper')
      .find('post-stepper-item')
      .eq(1)
      .find('.step-hidden-label')
      .should('have.text', 'Current step: ');
  });

  it('should set completed label on completed step', () => {
    cy.get('post-stepper').invoke('attr', 'current-index', 1);
    cy.get('post-stepper')
      .find('post-stepper-item')
      .eq(0)
      .find('.step-hidden-label')
      .should('have.text', 'Completed step: ');
  });

  it('should set current label on a completed and active step', () => {
    cy.get('post-stepper').invoke('attr', 'current-index', 3);
    cy.get('post-stepper').invoke('attr', 'selected-index', 1);
    cy.get('post-stepper')
      .find('post-stepper-item')
      .eq(1)
      .find('.step-hidden-label')
      .should('have.text', 'Completed step: Current step: ');
  });

  it('should set correct mobile label on stepper', () => {
    cy.get('post-stepper').invoke('attr', 'current-index', 1);
    cy.get('post-stepper').invoke('attr', 'selected-index', 1);
    cy.get('post-stepper').find('.active-step').should('have.text', 'Step 2: Step 2');
  });

  it('should default selected step to the initial current step when selected-index is not set', () => {
    cy.get('post-stepper').then($original => {
      const stepper = $original[0].ownerDocument.createElement('post-stepper');
      stepper.setAttribute('text-current-step', 'Current step');
      stepper.setAttribute('text-completed-step', 'Completed step');
      stepper.setAttribute('text-step-number', 'Step {number}:');
      stepper.setAttribute('current-index', '2');
      stepper.innerHTML = $original[0].innerHTML;
      $original[0].replaceWith(stepper);
    });
    cy.get('post-stepper[data-hydrated]')
      .find('post-stepper-item')
      .eq(2)
      .should('have.class', 'stepper-item-selected')
      .should('have.attr', 'aria-current', 'step');
  });

  // Dynamically added/removed steps

  it('should add correct class and step number when a new step is added dynamically', () => {
    cy.get('post-stepper').find('post-stepper-item').should('have.length', 5);
    cy.get('post-stepper').then($stepper => {
      $stepper[0].append($stepper[0].ownerDocument.createElement('post-stepper-item'));
      cy.get('post-stepper')
        .find('post-stepper-item')
        .should($items => {
          expect($items).to.have.length(6);
          expect($items[5]).to.have.class('stepper-item-inactive');
          expect($items[5].style.getPropertyValue('--step-number')).to.equal('"6"');
        });
    });
  });

  it('should throw an error if there is only one step', () => {
    cy.window().then(win => {
      cy.spy(win.console, 'error').as('consoleError');
    });
    cy.get('post-stepper').find('post-stepper-item').should('have.length', 5);

    cy.get('post-stepper').then($stepper => {
      const stepper = $stepper[0];
      const allButFirstStep = stepper.querySelectorAll('post-stepper-item:not(:first-child)');
      allButFirstStep.forEach(step => step.remove());
    });

    cy.get('post-stepper').find('post-stepper-item').should('have.length', 1);
    cy.get('@consoleError').should('be.called');
  });

  it('should set --step-number CSS custom property with correct sequential values on each step', () => {
    cy.get('post-stepper').invoke('attr', 'current-index', 2);
    cy.get('post-stepper-item').eq(2).should('have.class', 'stepper-item-current');
    cy.get('post-stepper')
      .find('post-stepper-item')
      .should($items => {
        $items.each((i, el) => {
          expect(el.style.getPropertyValue('--step-number')).to.equal(`"${i + 1}"`);
        });
      });
  });

  // Temporary tests for links and buttons support until the official interactive stepper is implemented
  describe('with links and buttons', () => {
    const longLabel = 'Step 1 with a very long label that wraps onto several lines';

    beforeEach(() => {
      cy.get('post-stepper[data-hydrated] post-stepper-item').then($items => {
        $items[0].innerHTML = `<a href="#step-1">${longLabel}</a>`;
        $items[1].innerHTML = '<button type="button">Step 2</button>';
      });

      // Content changes inside the items do not trigger an update, setting the indexes does
      cy.get('post-stepper').invoke('attr', 'current-index', 2);
      cy.get('post-stepper').invoke('attr', 'selected-index', 0);
      cy.get('post-stepper-item').first().should('have.class', 'stepper-item-selected');
    });

    it('should mark only steps containing a link or button as interactive', () => {
      cy.get('post-stepper-item').should($items => {
        expect($items[0]).to.have.class('stepper-item-interactive');
        expect($items[1]).to.have.class('stepper-item-interactive');
        expect($items.filter('.stepper-item-interactive').length).to.equal(2);
      });
    });

    it('should copy only the text of a step containing a link into the mobile caption', () => {
      cy.get('post-stepper')
        .find('.active-step')
        .should('contain.text', longLabel)
        .find('a, button')
        .should('not.exist');
    });

    describe('on desktop', () => {
      beforeEach(() => {
        cy.viewport(1280, 800);
      });

      it('should make the links and buttons reachable by keyboard', () => {
        cy.get('body').focus();
        cy.press(Cypress.Keyboard.Keys.TAB);
        cy.focused().should('have.prop', 'tagName', 'A');
        cy.press(Cypress.Keyboard.Keys.TAB);
        cy.focused().should('have.prop', 'tagName', 'BUTTON');
      });

      it('should not scroll the clamped label when a long link is focused', () => {
        cy.get('post-stepper-item').first().find('a').focus();
        cy.get('post-stepper-item')
          .first()
          .shadow()
          .find('.stepper-item-content')
          .should('have.prop', 'scrollTop', 0);
      });
    });

    describe('on mobile', () => {
      beforeEach(() => {
        cy.viewport(375, 800);
      });

      it('should cover the step indicator with the link', () => {
        cy.get('post-stepper-item')
          .first()
          .then($item => {
            const indicator = $item[0].shadowRoot.querySelector('.stepper-item-content');
            const { left, top } = indicator.getBoundingClientRect();
            const elementAtIndicator = $item[0].ownerDocument.elementFromPoint(left + 16, top + 16);

            expect(elementAtIndicator).to.equal($item[0].querySelector('a'));
          });
      });

      it('should keep plain text step labels available to assistive technologies', () => {
        cy.get('post-stepper-item')
          .last()
          .shadow()
          .find('.label')
          .should('have.css', 'display')
          .and('not.equal', 'none');
      });
    });
  });
});
