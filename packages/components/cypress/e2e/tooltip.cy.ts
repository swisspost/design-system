import { PLACEMENT_TYPES } from '../../src/types';
import { POPOVER_OPEN_SELECTOR } from './helper/popovercontainer';

// Components that change the page height while they hydrate
const LAYOUT_COMPONENTS = [
  'post-tooltip-trigger',
  'post-tabs',
  'post-tab-item',
  'post-tab-panel',
  'post-accordion',
  'post-accordion-item',
  'post-collapsible',
  'post-rating',
  'post-pagination',
];

describe('post-tooltip', { baseUrl: null, includeShadowDom: true }, () => {
  // prettier-ignore
  const shouldBeOpen = () => cy.get(POPOVER_OPEN_SELECTOR).should('exist');
  const shouldBeClosed = (alias: string) => cy.get(alias).should('not.be.visible');
  // A wrapped tooltip is linked as an element, so the aria-describedby attribute itself stays empty
  const shouldBeDescribedByElement = (trigger: string, tooltip: string) =>
    cy.get(tooltip).then($tooltip => {
      cy.get(trigger).should($trigger => {
        const elements = [...($trigger[0].ariaDescribedByElements ?? [])];
        expect(elements).to.have.ordered.members([$tooltip[0]]);
      });
    });

  // Suppress ResizeObserver errors that fire during animations in every test.
  // cy.on (not Cypress.on) binds to the window of the current test's page,
  // which is what cy.visit() creates. Cypress.on would run too early.
  beforeEach(() => {
    cy.on('uncaught:exception', err => {
      if (err.message.includes('ResizeObserver loop')) return false;
    });
  });

  describe('default', () => {
    beforeEach(() => {
      cy.visit('./cypress/fixtures/post-tooltip.test.html');
      cy.get('#target1').as('target1');
      cy.get('#target2').as('target2');
      cy.get('#tooltip-one').find('post-popovercontainer[popover]').as('tooltip');
      cy.get('post-tooltip-trigger[for="tooltip-one"]').as('trigger');
    });

    it('should contain an HTML element inside the trigger, not just plain text', () => {
      cy.get('@trigger').children().should('have.length.at.least', 1);
    });

    it('should display a tooltip', () => {
      cy.get('@tooltip').should('not.be.visible');
      cy.get('@target2').focus();
      cy.get(POPOVER_OPEN_SELECTOR).should('exist');
      cy.get('@target2').blur();
      cy.get('@tooltip').should('not.be.visible');
    });

    it('should patch aria after trigger is inserted', () => {
      cy.document().then(doc => {
        const trigger = doc.createElement('post-tooltip-trigger');
        trigger.setAttribute('for', 'tooltip-one');

        const btn = doc.createElement('button');
        btn.id = 'added-later';
        btn.textContent = 'added after the fact';

        trigger.append(btn);
        doc.body.append(trigger);
      });

      cy.get('#added-later').should('exist').and('have.attr', 'aria-describedby', 'tooltip-one');
    });

    describe('trigger behavior', () => {
      it('should initialize trigger with correct attributes', () => {
        cy.get('@trigger')
          .first()
          .within(() => {
            cy.get('button')
              .should('have.attr', 'aria-describedby')
              .then(ariaDescribedBy => {
                expect(ariaDescribedBy).to.include('tooltip-one');
              });
          });
      });

      it('should show tooltip on trigger hover', () => {
        cy.get('@tooltip').should('not.be.visible');
        cy.get('@trigger').first().trigger('pointerenter');
        cy.get(POPOVER_OPEN_SELECTOR).should('exist');
      });

      it('should hide tooltip on trigger pointerout', () => {
        cy.get('@trigger').first().trigger('pointerenter');
        cy.get(POPOVER_OPEN_SELECTOR).should('exist');
        cy.get('@trigger').first().trigger('pointerleave');
        cy.get('@tooltip').should('not.be.visible');
      });

      it('should show tooltip on trigger focus', () => {
        cy.get('@tooltip').should('not.be.visible');
        cy.get('@trigger').first().find('button').focus();
        cy.get(POPOVER_OPEN_SELECTOR).should('exist');
      });

      it('should hide tooltip on trigger blur', () => {
        cy.get('@trigger').first().find('button').focus();
        cy.get(POPOVER_OPEN_SELECTOR).should('exist');
        cy.get('@trigger').first().find('button').blur();
        cy.get('@tooltip').should('not.be.visible');
      });
    });
  });

  describe('with child element', () => {
    beforeEach(() => {
      cy.visit('./cypress/fixtures/post-tooltip.test.html');
      cy.get('#target-child-element').as('target');
      cy.get('#target-child-element span').as('target-child');
      cy.get('#tooltip-one').find('post-popovercontainer[popover]').as('tooltip');
    });

    it('should show tooltip on hovered child element', () => {
      cy.get('@tooltip').should('not.be.visible');
      cy.get('@target-child').trigger('pointerenter');
      cy.get(POPOVER_OPEN_SELECTOR).should('exist');
    });
  });

  describe('non-focusable element', () => {
    beforeEach(() => {
      cy.visit('./cypress/fixtures/post-tooltip.test.html');
      cy.get('#non-focusable-span').as('target');
    });

    it('should add tabindex', () => {
      cy.get('@target').should('have.attr', 'tabindex').and('eq', '0');
    });
  });

  describe('wrapped tooltip', () => {
    beforeEach(() => {
      cy.visit('./cypress/fixtures/post-tooltip.test.html', {
        onBeforeLoad(win) {
          cy.spy(win.console, 'error').as('consoleError');
        },
      });
      cy.get('post-tooltip-trigger[data-hydrated][data-cy-id="trigger-wrapped"]').as('trigger');
      cy.get('@trigger').find('post-tooltip').as('wrappedTooltip');
      cy.get('@wrappedTooltip').find('post-popovercontainer[popover]').as('tooltip');
      cy.get('#wrapped-trigger').as('target');
    });

    it('should not require an id on the wrapped tooltip', () => {
      cy.get('@consoleError').should('not.be.calledWithMatch', /No id set/);
      cy.get('@consoleError').should('not.be.calledWithMatch', /No tooltip linked/);
    });

    it('should link the trigger to the wrapped tooltip without an id', () => {
      shouldBeDescribedByElement('@target', '@wrappedTooltip');
      cy.get('@wrappedTooltip').should('not.have.attr', 'id');
    });

    it('should keep an existing id on the wrapped tooltip', () => {
      shouldBeDescribedByElement('#wrapped-first-trigger', '#tooltip-wrapped-first');
    });

    it('should stay linked when the id of the wrapped tooltip changes', () => {
      shouldBeDescribedByElement('@target', '@wrappedTooltip');
      cy.get('@wrappedTooltip').invoke('attr', 'id', 'changed-id');
      shouldBeDescribedByElement('@target', '#changed-id');
    });

    it('should keep the ids of an existing aria-describedby', () => {
      cy.get('#wrapped-described-trigger').should(
        'have.attr',
        'aria-describedby',
        'existing-value tooltip-wrapped-described',
      );
    });

    it('should find a tooltip that is nested deeper', () => {
      cy.get('[data-cy-id="trigger-wrapped-nested"] post-tooltip').as('nestedTooltip');

      shouldBeDescribedByElement('#wrapped-nested-trigger', '@nestedTooltip');
      cy.get('#wrapped-nested-trigger').focus();
      cy.get('@nestedTooltip').should('have.attr', 'open');
    });

    it('should use the first element that is not the tooltip as trigger', () => {
      cy.get('#tooltip-wrapped-first').should('not.have.attr', 'tabindex');
      cy.get('#tooltip-wrapped-first').should('not.have.attr', 'aria-describedby');
      cy.get('#wrapped-first-trigger').focus();
      cy.get('#tooltip-wrapped-first').should('have.attr', 'open');
    });

    it('should show the tooltip on focus and hide it on blur', () => {
      cy.get('@tooltip').should('not.be.visible');
      cy.get('@target').focus();
      cy.get('@wrappedTooltip').should('have.attr', 'open');
      cy.get(POPOVER_OPEN_SELECTOR).should('exist');
      cy.get('@target').blur();
      cy.get('@tooltip').should('not.be.visible');
    });

    it('should show the tooltip on hover and hide it on pointerleave', () => {
      cy.get('@trigger').trigger('pointerenter');
      cy.get('@wrappedTooltip').should('have.attr', 'open');
      cy.get('@trigger').trigger('pointerleave');
      cy.get('@tooltip').should('not.be.visible');
    });

    it('should stay open when the pointer moves from the tooltip back to a child of the trigger', () => {
      cy.get('@trigger').trigger('pointerenter');
      cy.get('@wrappedTooltip').should('have.attr', 'open');

      cy.get('#wrapped-trigger-child').then($child => {
        // the post-tooltip host uses `display: contents`, which Cypress considers not visible
        cy.get('@wrappedTooltip').trigger('pointerleave', {
          eventConstructor: 'PointerEvent',
          relatedTarget: $child[0],
          force: true,
        });
      });

      cy.get('@wrappedTooltip').should('have.attr', 'open');
    });

    it('should link a tooltip that is added to the trigger later', () => {
      cy.document().then(doc => {
        const trigger = doc.createElement('post-tooltip-trigger');
        const btn = doc.createElement('button');
        btn.id = 'wrapped-added-later';
        btn.textContent = 'added after the fact';
        trigger.append(btn);
        doc.body.append(trigger);
      });

      cy.get('#wrapped-added-later').should('not.have.attr', 'aria-describedby');

      cy.document().then(doc => {
        const tooltip = doc.createElement('post-tooltip');
        tooltip.id = 'tooltip-added-later';
        tooltip.textContent = 'Tooltip added later';
        doc.getElementById('wrapped-added-later').after(tooltip);
      });

      shouldBeDescribedByElement('#wrapped-added-later', '#tooltip-added-later');
      cy.get('#wrapped-added-later').focus();
      cy.get('#tooltip-added-later').should('have.attr', 'open');
    });

    it('should log an error if there is neither a for reference nor a wrapped tooltip', () => {
      cy.document().then(doc => {
        const trigger = doc.createElement('post-tooltip-trigger');
        const btn = doc.createElement('button');
        btn.textContent = 'no tooltip';
        trigger.append(btn);
        doc.body.append(trigger);
      });

      cy.get('@consoleError').should('be.calledWithMatch', /No tooltip linked/);
    });
  });

  describe('wrapped tooltip in a browser without ariaDescribedByElements', () => {
    it('should link the trigger to the wrapped tooltip with a generated id', () => {
      cy.visit('./cypress/fixtures/post-tooltip.test.html', {
        onBeforeLoad(win) {
          Reflect.deleteProperty(win.Element.prototype, 'ariaDescribedByElements');
        },
      });

      cy.get('post-tooltip-trigger[data-hydrated][data-cy-id="trigger-wrapped"] post-tooltip')
        .invoke('attr', 'id')
        .should('match', /^tooltip-/)
        .then(id => {
          cy.get('#wrapped-trigger').should('have.attr', 'aria-describedby', id);
        });
    });
  });

  describe('dynamic changes', () => {
    beforeEach(() => {
      cy.visit('./cypress/fixtures/post-tooltip.test.html');
      cy.get('post-tooltip-trigger[data-hydrated][data-cy-id="trigger-wrapped"]').as('trigger');
      cy.get('@trigger').find('post-tooltip').as('wrappedTooltip');
    });

    it('should keep working after the trigger is moved in the DOM', () => {
      cy.get('@trigger').then($trigger => {
        $trigger[0].ownerDocument.body.prepend($trigger[0]);
      });

      shouldBeDescribedByElement('#wrapped-trigger', '@wrappedTooltip');
      cy.get('#wrapped-trigger').focus();
      cy.get('@wrappedTooltip').should('have.attr', 'open');
    });

    it('should remove the link when the wrapped tooltip is removed', () => {
      shouldBeDescribedByElement('#wrapped-trigger', '@wrappedTooltip');
      cy.get('@wrappedTooltip').invoke('remove');
      cy.get('#wrapped-trigger').should('not.have.attr', 'aria-describedby');
    });

    it('should link the new tooltip when the for property changes', () => {
      cy.get('post-tooltip-trigger[data-hydrated][for="tooltip-arrow"]').invoke(
        'attr',
        'for',
        'tooltip-methods',
      );

      cy.get('#arrow-trigger').should('have.attr', 'aria-describedby', 'tooltip-methods');
      cy.get('#arrow-trigger').focus();
      cy.get('#tooltip-methods').should('have.attr', 'open');
      cy.get('#tooltip-arrow').should('not.have.attr', 'open');
    });
  });

  describe('placement prop', () => {
    beforeEach(() => {
      cy.viewport(1400, 900);
      cy.visit('./cypress/fixtures/post-tooltip.test.html');
      cy.get('#tooltip-one').find('post-popovercontainer[popover]').as('tooltip');
      cy.get('#target2').as('trigger');
    });

    PLACEMENT_TYPES.forEach(placement => {
      it(`renders without error for placement="${placement}"`, () => {
        cy.get('#tooltip-one').invoke('attr', 'placement', placement);
        cy.get('@trigger').focus();
        shouldBeOpen();
        cy.get('@trigger').blur();
      });
    });

    it('positions the tooltip above the trigger by default (placement=top)', () => {
      cy.get('@trigger').focus();
      shouldBeOpen();
      cy.get('@trigger').then($trigger => {
        cy.get('@tooltip').should($tooltip => {
          expect($tooltip[0].style.top).not.to.equal('');
          expect($tooltip[0].style.left).not.to.equal('');
          expect($tooltip[0].getBoundingClientRect().bottom).to.be.lessThan(
            $trigger[0].getBoundingClientRect().top + 5,
          );
        });
      });
      cy.get('@trigger').blur();
    });

    it('positions the tooltip below the trigger for placement=bottom', () => {
      cy.get('#tooltip-one').invoke('attr', 'placement', 'bottom');
      cy.get('@trigger').focus();
      shouldBeOpen();
      cy.get('@trigger').then($trigger => {
        cy.get('@tooltip').should($tooltip => {
          expect($tooltip[0].style.top).not.to.equal('');
          expect($tooltip[0].style.left).not.to.equal('');
          expect($tooltip[0].getBoundingClientRect().top).to.be.greaterThan(
            $trigger[0].getBoundingClientRect().bottom - 5,
          );
        });
      });
      cy.get('@trigger').blur();
    });

    it('positions the tooltip to the right for placement=right', () => {
      cy.get('#tooltip-one').invoke('attr', 'placement', 'right');
      cy.get('@trigger').focus();
      shouldBeOpen();
      cy.get('@trigger').then($trigger => {
        cy.get('@tooltip').should($tooltip => {
          expect($tooltip[0].style.top).not.to.equal('');
          expect($tooltip[0].style.left).not.to.equal('');
          expect($tooltip[0].getBoundingClientRect().left).to.be.greaterThan(
            $trigger[0].getBoundingClientRect().right - 5,
          );
        });
      });
      cy.get('@trigger').blur();
    });

    it('positions the tooltip to the left for placement=left', () => {
      cy.get('#tooltip-one').invoke('attr', 'placement', 'left');
      cy.get('@trigger').focus();
      shouldBeOpen();
      cy.get('@trigger').then($trigger => {
        cy.get('@tooltip').should($tooltip => {
          expect($tooltip[0].style.top).not.to.equal('');
          expect($tooltip[0].style.left).not.to.equal('');
          expect($tooltip[0].getBoundingClientRect().right).to.be.lessThan(
            $trigger[0].getBoundingClientRect().left + 5,
          );
        });
      });
      cy.get('@trigger').blur();
    });
  });

  describe('open prop', () => {
    beforeEach(() => {
      cy.visit('./cypress/fixtures/post-tooltip.test.html');
      cy.get('#tooltip-methods').as('tooltip');
    });

    it('reflects open=true when shown programmatically', () => {
      cy.get('#method-trigger').then($el => {
        cy.get('@tooltip').then($tooltip => {
          ($tooltip[0] as HTMLPostTooltipElement).show($el[0]);
        });
      });
      cy.get('@tooltip').should('have.attr', 'open');
    });

    it('reflects open=false after hide()', () => {
      cy.get('#method-trigger').then($el => {
        cy.get('@tooltip').then($tooltip => {
          ($tooltip[0] as HTMLPostTooltipElement).show($el[0]);
        });
      });
      cy.get('@tooltip').then($tooltip => {
        ($tooltip[0] as HTMLPostTooltipElement).hide();
      });
      cy.get('@tooltip').should('not.have.attr', 'open');
    });

    it('makes the host element visible when open', () => {
      cy.get('#method-trigger').then($el => {
        cy.get('@tooltip').then($tooltip => {
          ($tooltip[0] as HTMLPostTooltipElement).show($el[0]);
        });
      });
      cy.get('@tooltip').should('not.have.css', 'display', 'none');
    });
  });

  describe('arrow prop', () => {
    beforeEach(() => {
      cy.visit('./cypress/fixtures/post-tooltip.test.html');
    });

    it('renders without an arrow by default', () => {
      cy.get('#tooltip-one').find('post-popovercontainer').should('not.have.class', 'has-arrow');
    });

    it('renders with an arrow when arrow prop is set', () => {
      cy.get('#arrow-trigger').then($el => {
        cy.get('#tooltip-arrow').then($tooltip => {
          ($tooltip[0] as HTMLPostTooltipElement).show($el[0]);
        });
      });
      cy.get('#tooltip-arrow').find('post-popovercontainer').should('have.class', 'has-arrow');
      cy.get('#tooltip-arrow').then($tooltip => {
        ($tooltip[0] as HTMLPostTooltipElement).hide();
      });
    });
  });

  describe('show() method', () => {
    beforeEach(() => {
      cy.visit('./cypress/fixtures/post-tooltip.test.html');
      cy.get('#tooltip-methods').find('post-popovercontainer[popover]').as('tooltip');
    });

    it('shows the tooltip programmatically', () => {
      shouldBeClosed('@tooltip');
      cy.get('#method-trigger').then($el => {
        cy.get('#tooltip-methods').then($tooltip => {
          ($tooltip[0] as HTMLPostTooltipElement).show($el[0]);
        });
      });
      shouldBeOpen();
    });

    it('does nothing if tooltip is already open', () => {
      cy.get('#method-trigger').then($el => {
        cy.get('#tooltip-methods').then($tooltip => {
          ($tooltip[0] as HTMLPostTooltipElement).show($el[0]);
        });
      });
      shouldBeOpen();
      cy.get('#method-trigger').then($el => {
        cy.get('#tooltip-methods').then($tooltip => {
          ($tooltip[0] as HTMLPostTooltipElement).show($el[0]);
        });
      });
      shouldBeOpen();
    });
  });

  describe('hide() method', () => {
    beforeEach(() => {
      cy.visit('./cypress/fixtures/post-tooltip.test.html');
      cy.get('#tooltip-methods').find('post-popovercontainer[popover]').as('tooltip');
    });

    it('hides the tooltip programmatically', () => {
      cy.get('#method-trigger').then($el => {
        cy.get('#tooltip-methods').then($tooltip => {
          ($tooltip[0] as HTMLPostTooltipElement).show($el[0]);
        });
      });
      shouldBeOpen();
      cy.get('#tooltip-methods').then($tooltip => {
        ($tooltip[0] as HTMLPostTooltipElement).hide();
      });
      shouldBeClosed('@tooltip');
    });
  });

  describe('toggle() method', () => {
    beforeEach(() => {
      cy.visit('./cypress/fixtures/post-tooltip.test.html');
      cy.get('#tooltip-methods').find('post-popovercontainer[popover]').as('tooltip');
    });

    it('opens the tooltip when closed', () => {
      shouldBeClosed('@tooltip');
      cy.get('#method-trigger').then($el => {
        cy.get('#tooltip-methods').then($tooltip => {
          ($tooltip[0] as HTMLPostTooltipElement).toggle($el[0]);
        });
      });
      shouldBeOpen();
    });

    it('closes the tooltip when open', () => {
      cy.get('#method-trigger').then($el => {
        cy.get('#tooltip-methods').then($tooltip => {
          ($tooltip[0] as HTMLPostTooltipElement).show($el[0]);
        });
      });
      shouldBeOpen();
      cy.get('#method-trigger').then($el => {
        cy.get('#tooltip-methods').then($tooltip => {
          ($tooltip[0] as HTMLPostTooltipElement).toggle($el[0]);
        });
      });
      shouldBeClosed('@tooltip');
    });

    it('forces open with force=true', () => {
      shouldBeClosed('@tooltip');
      cy.get('#method-trigger').then($el => {
        cy.get('#tooltip-methods').then($tooltip => {
          ($tooltip[0] as HTMLPostTooltipElement).toggle($el[0], true);
        });
      });
      shouldBeOpen();
    });

    it('forces closed with force=false', () => {
      cy.get('#method-trigger').then($el => {
        cy.get('#tooltip-methods').then($tooltip => {
          ($tooltip[0] as HTMLPostTooltipElement).show($el[0]);
        });
      });
      shouldBeOpen();
      cy.get('#method-trigger').then($el => {
        cy.get('#tooltip-methods').then($tooltip => {
          ($tooltip[0] as HTMLPostTooltipElement).toggle($el[0], false);
        });
      });
      shouldBeClosed('@tooltip');
    });
  });

  describe('page layout', () => {
    beforeEach(() => {
      cy.visit('./cypress/fixtures/post-tooltip.test.html');
      // components change the page height while hydrating: wait for them before measuring
      LAYOUT_COMPONENTS.forEach(component => {
        cy.get(`${component}[data-hydrated]`, { timeout: 10000 }).should('exist');
      });
      cy.get('#tooltip-layout').find('post-popovercontainer[popover]').as('layoutTooltip');
    });

    const showLayoutTooltip = (triggerId = '#layout-trigger') => {
      cy.get(triggerId).then($el => {
        cy.get('#tooltip-layout').then($tooltip => {
          ($tooltip[0] as HTMLPostTooltipElement).show($el[0]);
        });
      });
      cy.get(POPOVER_OPEN_SELECTOR).should('exist');
      // Wait for floating-ui positioning to settle before measuring layout.
      cy.wait(100);
    };

    const hideLayoutTooltip = () => {
      cy.get('#tooltip-layout').then($tooltip => {
        ($tooltip[0] as HTMLPostTooltipElement).hide();
      });
    };

    const snapRect = (selector: string) =>
      cy.get(selector).then($el => $el[0].getBoundingClientRect());

    // Asserts that an element does not shift position (top + left) when the tooltip is shown.
    // Pass triggerId to use a different trigger than the default #layout-trigger.
    const assertNoLayoutShift = (selector: string, triggerId?: string) => {
      snapRect(selector).then(before => {
        showLayoutTooltip(triggerId);
        cy.get(selector).then($el => {
          const after = $el[0].getBoundingClientRect();
          expect(after.top).to.equal(before.top);
          expect(after.left).to.equal(before.left);
        });
        hideLayoutTooltip();
      });
    };

    it('does not shift the button group above the trigger', () => {
      snapRect('#layout-button-group').then(before => {
        showLayoutTooltip();
        cy.get('#layout-button-group').then($el => {
          const after = $el[0].getBoundingClientRect();
          expect(after.top).to.equal(before.top);
          expect(after.left).to.equal(before.left);
          expect(after.height).to.equal(before.height);
        });
        hideLayoutTooltip();
      });
    });

    it('does not shift the tabs above the trigger', () => {
      snapRect('#layout-tabs').then(before => {
        showLayoutTooltip();
        cy.get('#layout-tabs').then($el => {
          const after = $el[0].getBoundingClientRect();
          expect(after.top).to.equal(before.top);
          expect(after.left).to.equal(before.left);
          expect(after.height).to.equal(before.height);
        });
        hideLayoutTooltip();
      });
    });

    it('does not shift the accordion above the trigger', () =>
      assertNoLayoutShift('#layout-accordion-item'));

    it('does not reflow paragraph text before the trigger', () => {
      snapRect('#paragraph-before').then(before => {
        showLayoutTooltip();
        cy.get('#paragraph-before').then($el => {
          const after = $el[0].getBoundingClientRect();
          expect(after.top).to.equal(before.top);
          expect(after.height).to.equal(before.height);
        });
        hideLayoutTooltip();
      });
    });

    it('does not reflow paragraph text after the trigger', () => {
      snapRect('#paragraph-after').then(before => {
        showLayoutTooltip();
        cy.get('#paragraph-after').then($el => {
          const after = $el[0].getBoundingClientRect();
          expect(after.top).to.equal(before.top);
          expect(after.height).to.equal(before.height);
        });
        hideLayoutTooltip();
      });
    });

    it('does not shift inline text after the trigger', () =>
      assertNoLayoutShift('#text-after-trigger'));

    it('does not shift sibling reference boxes when tooltip is shown', () =>
      assertNoLayoutShift('#reference-box', '#layout-trigger-2'));

    it('does not shift a second sibling reference box when tooltip is shown', () =>
      assertNoLayoutShift('#reference-box-2', '#layout-trigger-2'));

    it('does not shift the rating below the trigger', () => assertNoLayoutShift('#layout-rating'));

    it('does not shift the pagination below the trigger', () =>
      assertNoLayoutShift('#layout-pagination'));

    it('does not shift the form input below the trigger', () => assertNoLayoutShift('#test-input'));

    it('does not change the trigger element dimensions when tooltip is shown', () => {
      snapRect('#layout-trigger').then(before => {
        showLayoutTooltip();
        cy.get('#layout-trigger').then($el => {
          const after = $el[0].getBoundingClientRect();
          expect(after.width).to.equal(before.width);
          expect(after.height).to.equal(before.height);
          expect(after.top).to.equal(before.top);
          expect(after.left).to.equal(before.left);
        });
        hideLayoutTooltip();
      });
    });

    it('tooltip is rendered out of flow and does not push content', () => {
      showLayoutTooltip();
      cy.get('@layoutTooltip').should($el => {
        const position = globalThis.getComputedStyle($el[0]).position;
        expect(['fixed', 'absolute']).to.include(position);
      });
      hideLayoutTooltip();
    });
  });

  describe('resize loop regression (width: inherit removal)', () => {
    beforeEach(() => {
      cy.visit('./cypress/fixtures/post-tooltip.test.html');
      cy.get('#target-constrained').as('targetConstrained');
      cy.get('#tooltip-constrained').find('post-popovercontainer[popover]').as('tooltip');
    });

    it('does not throw a ResizeObserver loop error when opening in a width-constrained container', () => {
      let resizeObserverLoopFired = false;

      cy.on('uncaught:exception', err => {
        if (err.message.includes('ResizeObserver loop')) {
          resizeObserverLoopFired = true;
          return false;
        }
        return true;
      });

      cy.get('@targetConstrained').focus();
      cy.get(POPOVER_OPEN_SELECTOR).should('exist');
      cy.wait(200);

      cy.then(() => {
        expect(resizeObserverLoopFired, 'ResizeObserver loop error was thrown').to.equal(false);
      });
    });

    it('settles on a stable width shortly after opening in a width-constrained container', () => {
      cy.get('@targetConstrained').focus();
      cy.get(POPOVER_OPEN_SELECTOR).should('exist');
      cy.wait(100); // let the first calculatePosition pass actually run before measuring

      cy.get('@tooltip').then($tooltip => {
        const widthAfterSettle = $tooltip[0].getBoundingClientRect().width;
        // sanity check: catches the case where we measured too early and got 0,
        // which would otherwise make the closeTo assertion below pass vacuously
        expect(
          widthAfterSettle,
          'tooltip should have a real measured width by now',
        ).to.be.greaterThan(0);

        cy.wait(150); // if width: inherit's chase were still happening, it would keep drifting here

        cy.get('@tooltip').then($tooltipLater => {
          const widthLater = $tooltipLater[0].getBoundingClientRect().width;
          expect(widthLater).to.be.closeTo(widthAfterSettle, 1);
        });
      });
    });
  });

  describe('resize loop regression (width: inherit removal)', () => {
    beforeEach(() => {
      cy.viewport(1500, 900); // wider than the 1440px constrained container, leaving ~60px of edge space
      cy.visit('./cypress/fixtures/post-tooltip.test.html');
      cy.get('#target-constrained').as('targetConstrained');
      cy.get('#tooltip-constrained').find('post-popovercontainer[popover]').as('tooltip');
    });

    it('does not throw a ResizeObserver loop error when opening at the edge of a constrained container', () => {
      let resizeObserverLoopFired = false;

      cy.on('uncaught:exception', err => {
        if (err.message.includes('ResizeObserver loop')) {
          resizeObserverLoopFired = true;
          return false;
        }
        return true;
      });

      cy.get('@targetConstrained').focus();
      cy.get(POPOVER_OPEN_SELECTOR).should('exist');
      cy.wait(200);

      cy.then(() => {
        expect(resizeObserverLoopFired, 'ResizeObserver loop error was thrown').to.equal(false);
      });
    });

    it('settles on a stable width shortly after opening at the edge of a constrained container', () => {
      cy.get('@targetConstrained').focus();
      cy.get(POPOVER_OPEN_SELECTOR).should('exist');
      cy.wait(100);

      cy.get('@tooltip').then($tooltip => {
        const widthAfterSettle = $tooltip[0].getBoundingClientRect().width;
        expect(
          widthAfterSettle,
          'tooltip should have a real measured width by now',
        ).to.be.greaterThan(0);

        cy.wait(150);

        cy.get('@tooltip').then($tooltipLater => {
          const widthLater = $tooltipLater[0].getBoundingClientRect().width;
          expect(widthLater).to.be.closeTo(widthAfterSettle, 1);
        });
      });
    });
  });

  describe('accessibility', () => {
    beforeEach(() => {
      cy.visit('./cypress/fixtures/post-tooltip.test.html');
      cy.injectAxe();
    });

    it('Has no detectable a11y violations on load', () => {
      cy.checkA11y('post-tooltip', undefined, violations => {
        expect(violations).to.have.length(0);
      });
    });
  });
});
