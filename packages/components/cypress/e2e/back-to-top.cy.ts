import 'cypress-real-events';

const BACK_TO_TOP_ID = '1a1b4cab-d0a8-4b01-bd85-b70e18668cb5';

describe('Back-to-top', () => {
  describe('default', () => {
    beforeEach(() => {
      cy.getComponent('post-back-to-top', BACK_TO_TOP_ID);
    });

    it('should render the post-back-to-top component', () => {
      cy.get('post-back-to-top').should('exist');
    });

    it('should log a message if the textBackToTop label is removed', () => {
      cy.window().then(win => {
        cy.spy(win.console, 'error').as('consoleError');
      });

      cy.get('post-back-to-top').then($el => {
        $el[0].removeAttribute('text-back-to-top');
      });

      cy.get('@consoleError').should('be.called');
    });

    it('should hide the textBackToTop label visually', () => {
      cy.get('post-back-to-top').shadow().find('span.visually-hidden').should('exist');
    });

    it('should scroll to top and focus the main content when clicked', () => {
      cy.scrollTo(0, 3000);
      cy.window().its('scrollY').should('be.greaterThan', 0);
      cy.window().then(win => {
        const scrollEnd = cy.stub().as('scrollEnd');
        win.document.addEventListener('scrollend', () => scrollEnd(win.scrollY));
      });
      cy.get('post-back-to-top').shadow().find('.back-to-top').click({ scrollBehavior: false });
      cy.get('@scrollEnd').should('have.been.calledWith', 0);
      cy.get('main').should('be.focused');
      cy.window().its('scrollY').should('equal', 0);
    });

    it('should toggle visibility based on scroll position', () => {
      cy.window().then(win => {
        win.scrollTo(0, 0);
        cy.get('post-back-to-top').should('have.prop', 'hidden', true);

        win.scrollTo(0, 3000);
        cy.get('post-back-to-top').should('have.prop', 'hidden', false);
      });
    });

    it('should not overlap other page content while hidden', () => {
      cy.window().then(win => {
        win.scrollTo(0, 0);
        cy.get('post-back-to-top').should($el => {
          const rect = $el[0].getBoundingClientRect();
          expect(rect.width).to.equal(0);
          expect(rect.height).to.equal(0);
        });
      });
    });

    it('should play a fade animation when becoming visible', () => {
      cy.window().then(win => {
        win.scrollTo(0, 3000);
        cy.get('post-back-to-top').should($el => {
          const animations = $el[0].getAnimations();
          expect(animations.length).to.be.greaterThan(0);
        });
      });
    });
  });
  describe('Focus navigation', () => {
    beforeEach(() => {
      cy.getComponent('post-back-to-top', BACK_TO_TOP_ID);
      cy.scrollTo(0, 3000);
    });

    it('should move focus to main without scrolling when the focused button disappears', () => {
      cy.get('post-back-to-top')
        .shadow()
        .find('button')
        .should('be.visible')
        .then($button => $button[0].focus({ preventScroll: true }));
      cy.get('post-back-to-top').shadow().find('button').should('be.focused');

      cy.window().then(win => win.scrollTo(0, win.innerHeight / 2));
      cy.get('post-back-to-top').should('have.prop', 'hidden', true);
      cy.get('main').should('be.focused').and('have.attr', 'tabindex', '-1');
      cy.window().then(win => expect(win.scrollY).to.equal(Math.round(win.innerHeight / 2)));
      cy.press(Cypress.Keyboard.Keys.TAB);
      cy.get('main a').first().should('be.focused');
      cy.get('main').should('not.have.attr', 'tabindex');
    });

    it('should not move focus when another element is focused as the button disappears', () => {
      cy.get('post-back-to-top').shadow().find('button').should('be.visible');
      cy.get('main a')
        .first()
        .then($link => $link[0].focus({ preventScroll: true }));
      cy.window().then(win => win.scrollTo(0, win.innerHeight / 2));
      cy.get('post-back-to-top').should('have.prop', 'hidden', true);
      cy.get('main a').first().should('be.focused');
    });

    it('should not move focus if it leaves the button during the hide animation', () => {
      cy.get('post-back-to-top')
        .shadow()
        .find('button')
        .should('be.visible')
        .then($button => $button[0].focus({ preventScroll: true }));
      cy.get('main a')
        .first()
        .then($link => {
          const win = $link[0].ownerDocument.defaultView;
          win.scrollTo(0, win.innerHeight / 2);
          $link[0].focus({ preventScroll: true });
        });
      cy.get('post-back-to-top').should('have.prop', 'hidden', true);
      cy.get('main a').first().should('be.focused');
    });

    for (const key of ['Enter', 'Space'] as const) {
      it(`should move focus to main content on ${key} and continue tabbing from there`, () => {
        cy.get('post-back-to-top')
          .shadow()
          .find('button')
          .should('be.visible')
          .then($button => $button[0].focus({ preventScroll: true }));
        cy.get('post-back-to-top').shadow().find('button').should('be.focused');
        cy.realPress(key);
        cy.get('main').should('be.focused').and('have.attr', 'tabindex', '-1');
        cy.window().its('scrollY').should('equal', 0);

        cy.press(Cypress.Keyboard.Keys.TAB);
        cy.get('main a').first().should('be.focused');
        cy.get('main').should('not.have.attr', 'tabindex');
      });
    }

    it('should focus an ARIA main landmark when there is no main element', () => {
      cy.get('main').then($main => {
        const main = $main[0];
        const content = main.ownerDocument.createElement('div');
        content.setAttribute('role', 'main');
        content.append(...main.childNodes);
        main.replaceWith(content);
      });

      cy.get('post-back-to-top').shadow().find('button').click();
      cy.get('[role="main"]').should('be.focused');
      cy.window().its('scrollY').should('equal', 0);
    });

    it('should focus the first main landmark in document order', () => {
      cy.document().then(doc => {
        const main = doc.createElement('div');
        main.setAttribute('role', 'main');
        doc.body.prepend(main);
      });

      cy.get('post-back-to-top').shadow().find('button').click();
      cy.get('[role="main"]').should('be.focused');
    });

    it('should focus the body when there is no main landmark', () => {
      cy.get('body').should('not.have.attr', 'tabindex');
      cy.get('main').then($main => {
        $main[0].replaceWith(...$main[0].childNodes);
      });

      cy.get('post-back-to-top').shadow().find('button').click();
      cy.get('body')
        .should($body => {
          expect($body[0].ownerDocument.activeElement).to.equal($body[0]);
        })
        .and('have.attr', 'tabindex', '-1');
      cy.window().its('scrollY').should('equal', 0);
      cy.get('main').should('not.exist');
    });

    it('should ignore a hidden main landmark', () => {
      cy.document().then(doc => {
        const hiddenMain = doc.createElement('main');
        hiddenMain.hidden = true;
        doc.body.prepend(hiddenMain);
      });

      cy.get('post-back-to-top').shadow().find('button').click();
      cy.get('main:not([hidden])').should('be.focused');
    });

    it('should ignore an inert main landmark', () => {
      cy.document().then(doc => {
        const inertMain = doc.createElement('main');
        inertMain.inert = true;
        doc.body.prepend(inertMain);
      });

      cy.get('post-back-to-top').shadow().find('button').click();
      cy.get('main:not([inert])').should('be.focused');
      cy.get('main[inert]').should('not.have.attr', 'tabindex');
    });

    for (const attribute of ['hidden', 'inert']) {
      it(`should ignore main landmarks inside a container with ${attribute}`, () => {
        cy.document().then(doc => {
          const wrapper = doc.createElement('div');
          wrapper.setAttribute(attribute, '');
          wrapper.innerHTML = '<main></main><div role="main"></div>';
          doc.body.prepend(wrapper);
        });

        cy.get('post-back-to-top').shadow().find('button').click();
        cy.get('main').last().should('be.focused');
        cy.get(`[${attribute}] :where(main, [role="main"])`).should('not.have.attr', 'tabindex');
      });

      it(`should focus the body when the only main landmark is inside a container with ${attribute}`, () => {
        cy.document().then(doc => {
          const main = doc.querySelector('main');
          main.replaceWith(...main.childNodes);
          const wrapper = doc.createElement('div');
          wrapper.setAttribute(attribute, '');
          wrapper.innerHTML = '<main></main>';
          doc.body.prepend(wrapper);
        });

        cy.get('post-back-to-top').shadow().find('button').click();
        cy.get('body').should($body => {
          expect($body[0].ownerDocument.activeElement).to.equal($body[0]);
        });
        cy.get(`[${attribute}] main`).should('not.have.attr', 'tabindex');
      });
    }

    it('should ignore an inert ARIA main landmark', () => {
      cy.get('main').then($main => {
        const doc = $main[0].ownerDocument;
        $main[0].replaceWith(...$main[0].childNodes);
        const inertMain = doc.createElement('div');
        inertMain.setAttribute('role', 'main');
        inertMain.inert = true;
        doc.body.prepend(inertMain);
        const main = doc.createElement('div');
        main.setAttribute('role', 'main');
        doc.body.append(main);
      });

      cy.get('post-back-to-top').shadow().find('button').click();
      cy.get('[role="main"]:not([inert])').should('be.focused');
      cy.get('[role="main"][inert]').should('not.have.attr', 'tabindex');
    });

    ['-1', '0'].forEach(tabindex => {
      it(`should preserve an existing tabindex="${tabindex}" after focus leaves`, () => {
        cy.get('main').invoke('attr', 'tabindex', tabindex);
        cy.get('post-back-to-top').shadow().find('button').click();
        cy.get('main').should('be.focused');
        cy.window().its('scrollY').should('equal', 0);

        cy.press(Cypress.Keyboard.Keys.TAB);
        cy.get('main a').first().should('be.focused');
        cy.get('main').should('have.attr', 'tabindex', tabindex);
      });
    });
  });
  describe('Accessibility', () => {
    it('Has no detectable a11y violations on load for all variants', () => {
      cy.getSnapshots('post-back-to-top');
      cy.checkA11y('post-back-to-top', undefined, violations => {
        expect(violations).to.have.length(0);
      });
    });
  });
});
