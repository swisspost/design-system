import 'cypress-real-events';

describe('hidden collapsible content', { baseUrl: null }, () => {
  beforeEach(() => {
    cy.visit('./cypress/fixtures/post-collapsible.test.html');
    cy.get('#hidden-panel[data-hydrated]').as('panel');
    cy.get('#hidden-content post-collapsible-trigger button').as('trigger');
  });

  it('hides collapsed content even when consumer styles give the host height', () => {
    cy.get('@panel').invoke('css', 'height', '100px');
    cy.get('@panel').shadow().find('div').should('have.attr', 'hidden');
    cy.get('@panel').find('a').should('not.be.visible');
    cy.get('@trigger').focus().realPress('Tab');
    cy.get('#after-ordinary-hidden-content').should('be.focused');
  });

  it('reveals before opening and hides only after the closing animation', () => {
    cy.get<JQuery<HTMLPostCollapsibleElement>>('@panel').then(async ([panel]) => {
      await panel.toggle(true);
      expect(panel.shadowRoot?.querySelector('div')?.hidden).to.equal(false);

      const started = new Promise<Animation>(resolve => {
        panel.addEventListener(
          'postToggle',
          () => {
            const [animation] = panel.getAnimations();
            animation.pause();
            resolve(animation);
          },
          { once: true },
        );
      });
      const finished = panel.toggle(false);
      const animation = await started;
      await animation.ready;
      expect(panel.shadowRoot?.querySelector('div')?.hidden).to.equal(false);
      animation.finish();
      await finished;
    });
    cy.get('@panel').shadow().find('div').should('have.attr', 'hidden');
    cy.get('@trigger').should('have.attr', 'aria-expanded', 'false');
  });

  for (const expanded of [true, false]) {
    it(`keeps the final ${expanded ? 'open' : 'closed'} state after reversing an animation`, () => {
      cy.get<JQuery<HTMLPostCollapsibleElement>>('@panel').then(([panel]) =>
        Promise.all([
          panel.toggle(true),
          panel.toggle(false),
          ...(expanded ? [panel.toggle(true)] : []),
        ]),
      );
      cy.get('@panel').should('not.have.attr', 'data-animating');
      cy.get('@panel')
        .shadow()
        .find('div')
        .should(expanded ? 'not.have.attr' : 'have.attr', 'hidden');
      cy.get('@trigger').should('have.attr', 'aria-expanded', String(expanded));
    });
  }

  it('synchronizes visibility and trigger state when collapsed is assigned directly', () => {
    cy.get('@panel').invoke('prop', 'collapsed', false);
    cy.get('@panel').find('a').should('be.visible');
    cy.get('@trigger').should('have.attr', 'aria-expanded', 'true');
    cy.get('@panel').invoke('prop', 'collapsed', true);
    cy.get('@panel').shadow().find('div').should('have.attr', 'hidden');
    cy.get('@trigger').should('have.attr', 'aria-expanded', 'false');
  });

  it('hides collapsed accordion content through the same panel', () => {
    cy.visit('./cypress/fixtures/post-accordion-item.test.html');
    cy.get('post-accordion-item[data-hydrated]').invoke('prop', 'collapsed', true);
    cy.get('post-accordion-item')
      .shadow()
      .find('post-collapsible')
      .shadow()
      .find('div')
      .should('have.attr', 'hidden');
    cy.get('post-accordion-item').find('p').should('not.be.visible');
  });
});
