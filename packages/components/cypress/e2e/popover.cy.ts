import { POPOVER_OPEN_SELECTOR } from './helper/popovercontainer';

// The popovercontainer ignores `hide()` and `toggle()` calls within 10ms of its last state change,
// to prevent instant double toggles. Calls made through the API have to wait for that to pass.
const TOGGLE_GUARD_DELAY = 50;

describe('popover', { baseUrl: null, includeShadowDom: true }, () => {
  describe('default', () => {
    beforeEach(() => {
      cy.visit('./cypress/fixtures/post-popover.test.html');

      // For/id relationship case
      cy.get('post-popover[data-hydrated][id="popover-one"]').as('popover');
      cy.get('post-popover-trigger[data-hydrated][for="popover-one"]').as('popoverTrigger');
      cy.get('post-popover-trigger[data-hydrated][for="popover-one"]')
        .find('button')
        .as('triggerButton');
      cy.get('#testtext').as('content');

      cy.get('@popover').find('post-closebutton').as('closebutton');

      // Wrapped popover case
      cy.get('post-popover-trigger[data-hydrated][data-cy-id="popover-two"]').as('popoverTrigger2');
    });

    it('if the element inside the trigger is not interactive, it should at least have a set tabindex="0" and role="button"', () => {
      cy.get('@triggerButton').invoke(
        'replaceWith',
        '<div id="not-interactive">No interactive content.</div>',
      );
      cy.get('#not-interactive')
        .should('have.attr', 'tabindex', '0')
        .and('have.attr', 'role', 'button');
    });

    it('preserves the tabindex and role of a focusable trigger', () => {
      cy.get('@triggerButton').invoke(
        'replaceWith',
        '<button id="focusable-popover-trigger" tabindex="-1">Trigger</button>',
      );
      cy.get('#focusable-popover-trigger')
        .should('have.attr', 'aria-expanded', 'false')
        .and('have.attr', 'tabindex', '-1')
        .and('not.have.attr', 'role');
    });

    it('if the trigger is empty', () => {
      cy.window().then(win => {
        cy.spy(win.console, 'error').as('consoleError');
      });

      cy.get('@triggerButton')
        .invoke('replaceWith', '')
        .then($children => {
          if ($children.length === 0) {
            cy.get('@consoleError').should(
              'be.calledWith',
              'No content found in the post-popover-trigger slot. Please insert a focusable element or content that can receive focus.',
            );
          }
        });
    });

    it('should show up on click', () => {
      cy.get('@content').should('not.be.visible');
      cy.get(POPOVER_OPEN_SELECTOR).should('not.exist');
      cy.get('@triggerButton').should('have.attr', 'aria-expanded', 'false');
      cy.get('@triggerButton').click();
      cy.get('@content').should('be.visible');
      cy.get(POPOVER_OPEN_SELECTOR).should('exist');
      cy.get('@triggerButton').should('have.attr', 'aria-expanded', 'true');

      // Void click light dismiss does not work in cypress for closing
    });

    it('should show up when clicking on a nested element inside the trigger', () => {
      // Modify trigger by adding a nested span
      cy.get('@triggerButton').then($trigger => {
        const originalText = $trigger.text();
        $trigger.html(`<span class="nested-element">${originalText}</span>`);
      });

      cy.get('@content').should('not.be.visible');
      cy.get(POPOVER_OPEN_SELECTOR).should('not.exist');
      cy.get('@triggerButton').should('have.attr', 'aria-expanded', 'false');
      cy.get('.nested-element').click();
      cy.get('@content').should('be.visible');
      cy.get(POPOVER_OPEN_SELECTOR).should('exist');
      cy.get('@triggerButton').should('have.attr', 'aria-expanded', 'true');
      cy.get('@closebutton').click();
      cy.get('@content').should('not.be.visible');
      cy.get(POPOVER_OPEN_SELECTOR).should('not.exist');
      cy.get('@triggerButton').should('have.attr', 'aria-expanded', 'false');
    });

    it('should show up when clicking on a deeply nested element inside the trigger', () => {
      // Set up a trigger with a deeply nested structure
      cy.get('@triggerButton').then($trigger => {
        const originalText = $trigger.text();
        $trigger.html(`
                <div class="level-1">
                  <div class="level-2">
                    <span class="level-3">${originalText}</span>
                  </div>
                </div>
              `);
      });

      cy.get('@content').should('not.be.visible');
      cy.get(POPOVER_OPEN_SELECTOR).should('not.exist');
      cy.get('.level-3').click();
      cy.get('@content').should('be.visible');
      cy.get(POPOVER_OPEN_SELECTOR).should('exist');
      cy.get('@triggerButton').should('have.attr', 'aria-expanded', 'true');
    });

    it('should close on X click', () => {
      cy.get('@triggerButton').click();
      cy.get('@content').should('be.visible');
      cy.get(POPOVER_OPEN_SELECTOR).should('exist');
      cy.get('@closebutton').click();
      cy.get('@content').should('not.be.visible');
      cy.get(POPOVER_OPEN_SELECTOR).should('not.exist');
    });

    it('should open on enter and first focusable element should be focused', () => {
      cy.get('@content').should('not.be.visible');
      cy.get(POPOVER_OPEN_SELECTOR).should('not.exist');
      cy.get('@triggerButton').focus().type('{enter}');
      cy.get('@content').should('be.visible');
      cy.get(POPOVER_OPEN_SELECTOR).should('exist');
      // find the first focusable element (e.g., button, input, link, etc.)
      cy.get('@content')
        .find('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
        .first()
        .should('have.focus');
    });

    it('should switch position', () => {
      cy.get('@popover').invoke('attr', 'placement', 'top');
      cy.get('@content').should('not.be.visible');
      cy.get(POPOVER_OPEN_SELECTOR).should('not.exist');

      // The trigger sits at the top of the page, so there is no room above it and the popover flips
      // below the trigger. The popover has to be open to measure its position.
      cy.get('@triggerButton').click();
      cy.get('@content').should('be.visible');

      cy.get('@triggerButton').then($trigger => {
        cy.get('@content').should($content => {
          const t = $trigger[0].getBoundingClientRect();
          const p = $content[0].getBoundingClientRect();
          expect(t.top).to.be.lessThan(p.top);
        });
      });
    });

    it('should log an error if there is a for reference set but no popover in the DOM with this ID', () => {
      cy.window().then(win => {
        cy.spy(win.console, 'error').as('consoleError');
      });

      cy.get('@popoverTrigger')
        .invoke('attr', 'for')
        .then(forId => {
          cy.get(`post-popover#${forId}`).should('exist');

          cy.get('@triggerButton').click();
          cy.get('@consoleError').should('not.be.called');

          // remove popover
          cy.get(`post-popover#${forId}`).invoke('remove');

          cy.get('@triggerButton').click();
          cy.get('@consoleError').should(
            'be.calledWithMatch',
            new RegExp(`No post-popover found with ID: ${forId}\\.`),
          );
        });
    });

    it('should log an error if there is no internal popover wrapped', () => {
      cy.window().then(win => {
        cy.spy(win.console, 'error').as('consoleError');
      });

      cy.get('@popoverTrigger2').find('post-popover').invoke('remove');

      cy.get('@popoverTrigger2').find('button').click();

      cy.get('@consoleError').should(
        'be.calledWithMatch',
        /No post-popover found inside the <post-popover-trigger>/,
      );
    });
    it('should Open and Close with the API', () => {
      cy.get('@content').should('not.be.visible');
      cy.get(POPOVER_OPEN_SELECTOR).should('not.exist');
      let trigger: HTMLButtonElement;
      let popover: HTMLPostPopoverElement;
      cy.get<HTMLButtonElement>('@triggerButton').then($trigger => (trigger = $trigger[0]));
      cy.get<HTMLPostPopoverElement>('@popover').then($popover => (popover = $popover[0]));

      cy.then(() => popover.show(trigger));
      cy.get('@content').should('be.visible');
      cy.get(POPOVER_OPEN_SELECTOR).should('exist');

      cy.wait(TOGGLE_GUARD_DELAY).then(() => popover.hide());
      cy.get('@content').should('not.be.visible');
      cy.get(POPOVER_OPEN_SELECTOR).should('not.exist');

      cy.wait(TOGGLE_GUARD_DELAY).then(() => popover.toggle(trigger));
      cy.get('@content').should('be.visible');
      cy.get(POPOVER_OPEN_SELECTOR).should('exist');

      cy.wait(TOGGLE_GUARD_DELAY).then(() => popover.toggle(trigger));
      cy.get('@content').should('not.be.visible');
      cy.get(POPOVER_OPEN_SELECTOR).should('not.exist');
    });
  });

  describe('Accessibility', () => {
    beforeEach(() => {
      cy.visit('./cypress/fixtures/post-popover.test.html');
      cy.injectAxe();
    });

    it('Has no detectable a11y violations on load', () => {
      cy.checkA11y('post-popover', undefined, violations => {
        expect(violations).to.have.length(0);
      });
    });
  });
});
