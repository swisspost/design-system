import { POPOVER_OPEN_SELECTOR } from './helper/popovercontainer';

const LANGUAGE_MENU_ID = 'decbb10c-2b39-4f47-b67d-337d8111a3ae';
const LANGUAGE_OPTION_ID = '3753ab83-a659-47b5-a2f2-ac452ec97916';

describe('post-language-menu', () => {
  describe('list variant', () => {
    beforeEach(() => {
      cy.getComponent('language-menu', LANGUAGE_MENU_ID);
    });

    it('should render', () => {
      cy.get('@language-menu').should('exist');
    });

    it('should have three language menu item elements', () => {
      cy.get('@language-menu').find('post-language-menu-item').as('language-options');
      cy.get('@language-options').should('have.length', 3);
    });

    it('should render as a list', () => {
      cy.get('@language-menu').find('.post-language-menu-list').should('exist');
    });

    it('should not render dropdown elements', () => {
      cy.get('@language-menu').find('post-menu-trigger').should('not.exist');
      cy.get('@language-menu').find('post-menu').should('not.exist');
    });

    it('should have the correct ARIA attributes', () => {
      cy.get('@language-menu')
        .find('[role="list"]')
        .should('have.attr', 'aria-label', 'Change the language')
        .and('have.attr', 'aria-describedby');

      cy.get('@language-menu')
        .find('[aria-describedby]')
        .should('contain.text', 'The currently selected language is English.');
    });

    it('should correctly set the active language menu item on click', () => {
      cy.get('@language-menu')
        .find('post-language-menu-item[code="en"]')
        .should('have.attr', 'active');
      cy.get('@language-menu')
        .find('post-language-menu-item[code="fr"]')
        .should('have.attr', 'active', 'false');
      cy.get('@language-menu')
        .find('post-language-menu-item[code="de"]')
        .should('have.attr', 'active', 'false');

      cy.get('@language-menu').find('post-language-menu-item[code="de"]').click();

      cy.get('@language-menu')
        .find('post-language-menu-item[code="de"]')
        .should('have.attr', 'active');
      cy.get('@language-menu')
        .find('post-language-menu-item[code="en"]')
        .should('not.have.attr', 'active', 'false');
      cy.get('@language-menu')
        .find('post-language-menu-item[code="fr"]')
        .should('not.have.attr', 'active', 'false');
    });

    it('should keep the active language when postChange is prevented', () => {
      cy.get('@language-menu').then($menu => {
        $menu[0].addEventListener('postChange', event => event.preventDefault());
      });

      cy.get('@language-menu').find('post-language-menu-item[code="de"]').click();

      cy.get('@language-menu')
        .find('post-language-menu-item[code="en"]')
        .should('have.attr', 'active');
      cy.get('@language-menu')
        .find('post-language-menu-item[code="de"]')
        .should('have.attr', 'active', 'false');
    });
  });

  describe('menu variant', () => {
    beforeEach(() => {
      cy.getComponent('language-menu', LANGUAGE_MENU_ID);
      cy.get('@language-menu').invoke('prop', 'variant', 'menu');
      // Wait for post-menu-trigger to be fully hydrated after the variant re-render.
      // aria-expanded is set in componentDidLoad of post-menu-trigger — its presence
      // confirms the trigger is ready to receive clicks.
      cy.get('@language-menu')
        .find('post-menu-trigger')
        .find('button')
        .should('have.attr', 'aria-expanded', 'false');
      cy.get('@language-menu').find('post-menu-trigger').as('trigger');
    });

    it('should render as a dropdown menu', () => {
      cy.get('@language-menu').find('post-menu-trigger').should('exist');
      cy.get('@language-menu').find('post-menu').should('exist');
    });

    it('should not render list elements', () => {
      cy.get('@language-menu').find('[role="list"]').should('not.exist');
    });

    it('should display the active language in the trigger button', () => {
      cy.get('@trigger').should('contain.text', 'en');
    });

    it('should show the menu on trigger click', () => {
      cy.get('@trigger').find('button').click();
      cy.get('@language-menu').find('post-popovercontainer').should('match', POPOVER_OPEN_SELECTOR);
      cy.get('@language-menu').find('post-language-menu-item button').should('be.visible');
    });

    it('should correctly switch language and hide menu on option click', () => {
      cy.get('@trigger').find('button').click();
      cy.get('@language-menu').find('post-popovercontainer').should('match', POPOVER_OPEN_SELECTOR);
      cy.get('@language-menu').find('post-language-menu-item[code="de"]').click();

      cy.get('@trigger').should('contain.text', 'de');
      cy.get('@language-menu').find('post-language-menu-item').should('not.be.visible');
    });

    it('should have correct ARIA roles', () => {
      cy.get('@trigger').find('button').click();
      cy.get('@language-menu').find('post-popovercontainer').should('match', POPOVER_OPEN_SELECTOR);
      cy.get('@language-menu').find('post-menu').should('have.attr', 'role', 'menu');
      cy.get('@language-menu')
        .find('post-language-menu-item')
        .find('button[role="menuitem"]:visible')
        .should('have.length', 2);
    });

    it('should keep the trigger language when postChange is prevented', () => {
      cy.get('@language-menu').then($menu => {
        $menu[0].addEventListener('postChange', event => event.preventDefault());
      });

      cy.get('@trigger').find('button').click();
      cy.get('@language-menu').find('post-language-menu-item[code="de"]').click();

      cy.get('@trigger').should('contain.text', 'en');
      cy.get('@language-menu').find('post-language-menu-item').should('not.be.visible');
    });

    it('should update the trigger language when active is set on another item', () => {
      cy.get('@language-menu')
        .find('post-language-menu-item[code="de"]')
        .invoke('prop', 'active', true);

      cy.get('@trigger').should('contain.text', 'de');
      cy.get('@language-menu')
        .find('post-language-menu-item[code="en"]')
        .should('not.have.attr', 'active');
    });
  });

  describe('language-menu-item', () => {
    describe('button', () => {
      beforeEach(() => {
        cy.getComponent('language-menu-item', LANGUAGE_OPTION_ID);
        cy.get('@language-menu-item').find('button').as('button');
      });

      it('should render', () => {
        cy.get('@language-menu-item').should('exist');
      });

      it('should not render an anchor', () => {
        cy.get('@language-menu-item').find('a').should('not.exist');
      });

      it('should render a button with correct properties', () => {
        cy.get('@button')
          .should('exist')
          .and('have.attr', 'aria-current', 'true')
          .and('have.attr', 'lang', 'en');
      });

      it('should emit postChange event when clicked', () => {
        cy.get('@language-menu-item').then($languageOption => {
          $languageOption.on('postChange', cy.spy().as('postChangeSpy'));
        });
        cy.get('@button').click({ force: true });
        cy.get('@postChangeSpy').should('have.been.called');
      });
    });

    describe('anchor', () => {
      beforeEach(() => {
        cy.getComponent('language-menu-item', LANGUAGE_OPTION_ID, 'anchor');
        cy.get('@language-menu-item').find('a').as('anchor');
      });

      it('should render', () => {
        cy.get('@language-menu-item').should('exist');
      });

      it('should not render a button', () => {
        cy.get('@language-menu-item').find('button').should('not.exist');
      });

      it('should render an anchor', () => {
        cy.get('@anchor')
          .should('exist')
          .and('have.attr', 'aria-current', 'page')
          .and('have.attr', 'href', 'https://www.post.ch/en')
          .and('have.attr', 'hrefLang', 'en')
          .and('have.attr', 'lang', 'en');
      });

      it('should replace its own anchor with an anchor slotted after load', () => {
        cy.get('@language-menu-item').then($languageOption => {
          const anchor = $languageOption[0].ownerDocument.createElement('a');
          anchor.href = '/en';
          anchor.textContent = 'EN';
          $languageOption[0].append(anchor);
        });

        cy.get('@language-menu-item')
          .find('a[data-post-language-menu-item-internal]')
          .should('not.exist');
        cy.get('@language-menu-item')
          .find('a')
          .should('have.length', 1)
          .and('have.attr', 'href', '/en');
      });
    });

    describe('client-side routing (slotted anchor)', () => {
      beforeEach(() => {
        cy.getComponent('language-menu-item', LANGUAGE_OPTION_ID, 'client-side-routing');
      });

      it('should not render an internal button', () => {
        cy.get('@language-menu-item').find('button').should('not.exist');
      });

      it('should emit postChange when the slotted anchor is clicked', () => {
        cy.get('@language-menu-item').then($languageOption => {
          $languageOption.on('postChange', cy.spy().as('postChangeSpy'));
        });
        cy.get('@language-menu-item').children('a').trigger('click');
        cy.get('@postChangeSpy').should(spy => {
          expect(spy).to.have.callCount(1);
          expect(spy.firstCall.args[0].detail).to.eq('en');
        });
      });

      it('should not emit postChange when the slotted anchor is opened in a new tab', () => {
        cy.get('@language-menu-item').then($languageOption => {
          $languageOption.on('postChange', cy.spy().as('postChangeSpy'));
        });
        cy.get('@language-menu-item').children('a').trigger('click', { ctrlKey: true });
        cy.get('@language-menu-item').children('a').trigger('click', { metaKey: true });
        cy.get('@postChangeSpy').should('not.have.been.called');
      });

      it('should render its own button when the slotted anchor is removed', () => {
        cy.get('@language-menu-item').find('a').invoke('remove');

        cy.get('@language-menu-item').find('button').should('exist');
      });
    });
  });

  describe('Accessibility', () => {
    it('Has no detectable a11y violations for all variants', () => {
      cy.getComponent('language-menu', LANGUAGE_MENU_ID);
      cy.checkA11y('#root-inner', undefined, violations => {
        expect(violations).to.have.length(0);
      });
      cy.getComponent('language-menu', LANGUAGE_MENU_ID);
      cy.get('post-language-menu').invoke('prop', 'variant', 'menu');
      cy.get('post-language-menu[data-hydrated]')
        .find('post-menu-trigger')
        .find('button')
        .should('have.attr', 'aria-expanded', 'false');
      cy.checkA11y('#root-inner', undefined, violations => {
        expect(violations).to.have.length(0);
      });
    });
  });
});
