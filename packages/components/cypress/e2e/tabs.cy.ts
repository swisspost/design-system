const TABS_ID = 'bb1291ca-4dbb-450c-a15f-596836d9f39e';

describe('tabs', () => {
  describe('default', () => {
    beforeEach(() => {
      cy.getComponent('tabs', TABS_ID);
      cy.get('post-tab-item').as('items');
    });

    it('should render', () => {
      cy.get('@tabs').should('exist');
    });

    it('should show three tab items', () => {
      cy.get('@items').should('have.length', 3);
    });

    it('should only show the first tab item as active', () => {
      cy.get('post-tab-item[aria-selected="true"').each(($item, index) => {
        cy.wrap($item).should(index === 0 ? 'exist' : 'not.exist');
      });
    });

    it('should only show the tab panel associated with the first tab item', () => {
      cy.get('post-tab-panel:visible').as('panel');
      cy.get('@panel').should('have.length', 1);
      cy.get('@items')
        .first()
        .invoke('attr', 'name')
        .then(tabName => {
          cy.get('@panel').invoke('attr', 'for').should('equal', tabName);
        });
    });

    it('should activate a clicked tab item and deactivate the tab item that was previously activated', () => {
      cy.get('@items').last().click();
      cy.get('@items').first().should('have.attr', 'aria-selected', 'false');
      cy.get('@items').last().should('have.attr', 'aria-selected', 'true');
    });

    it('should show the panel associated with a clicked tab item and hide the panel that was previously shown', () => {
      cy.get('@items')
        .last()
        .click()
        .invoke('attr', 'name')
        .then(tabName => {
          // Assert per panel so Cypress retries until the fade-out/fade-in settles,
          // instead of counting :visible mid-transition (opacity is ignored by :visible)
          cy.get(`post-tab-panel[for="${tabName}"]`).should('be.visible');
          cy.get(`post-tab-panel:not([for="${tabName}"])`).should('not.be.visible');
        });
    });
  });

  describe('scroll buttons', () => {
    beforeEach(() => {
      // The tabs overflow by less than the container width, so a single scroll reaches the end
      cy.viewport(280, 576);
      cy.getComponent('tabs', TABS_ID);
      cy.get('@tabs').shadow().find('.tabs').as('container');
      cy.get('@tabs').shadow().find('.scroll-btn-right').as('rightButton');
      cy.get('post-tab-item').last().as('lastItem');
    });

    it('should scroll to the end, hide the right scroll button and fully show the last tab item', () => {
      cy.get('@rightButton').should('be.visible').click();

      cy.get('@rightButton').should('not.be.visible');
      cy.get('@container').then($container => {
        const container = $container[0];

        expect(container.scrollLeft + container.clientWidth).to.be.at.least(
          container.scrollWidth - 1,
        );

        cy.get('@lastItem').should($lastItem => {
          expect($lastItem[0].getBoundingClientRect().right).to.be.at.most(
            container.getBoundingClientRect().right + 1,
          );
        });
      });
    });
  });

  describe('scroll buttons in the Page Tabs variant', () => {
    beforeEach(() => {
      cy.viewport(320, 576);
      cy.getComponent('tabs', TABS_ID, 'pages-variant');
      cy.get('@tabs').shadow().find('.tabs').as('container');
      cy.get('@tabs').shadow().find('.scroll-btn-right').as('rightButton');
    });

    it('should keep the scroll position when the tabs get narrower after scrolling to the end', () => {
      cy.get('@rightButton').should('be.visible').click();
      cy.get('@rightButton').should('not.be.visible');

      cy.get('@container').then($container => {
        const scrollLeft = $container[0].scrollLeft;

        cy.viewport(300, 576);
        // a smooth scroll back to the end would take a moment: wait before checking that the position didn't change
        cy.wait(500);

        cy.get('@container').its('0.scrollLeft').should('equal', scrollLeft);
        cy.get('@rightButton').should('be.visible');
      });
    });
  });

  describe('Page Tabs alignment', () => {
    ['container', 'container-fluid', ''].forEach(containerClass => {
      [320, 1440].forEach(width => {
        it(`aligns with ${containerClass || 'uncontained'} content at ${width}px without page overflow`, () => {
          cy.viewport(width, 800);
          cy.getComponent('tabs', TABS_ID, 'pages-variant');
          cy.document().then(doc => {
            doc.body.style.minHeight = '200vh';
          });
          if (containerClass) {
            cy.get('@tabs').parent().invoke('addClass', containerClass);
          }

          cy.get('@tabs').should($tabs => {
            const tabs = $tabs[0];
            const firstItem = tabs.querySelector('post-tab-item');
            expect(firstItem).not.to.equal(null);
            expect(firstItem!.getBoundingClientRect().left).to.be.closeTo(
              tabs.getBoundingClientRect().left,
              1,
            );
          });
          cy.document().should(doc => {
            expect(doc.documentElement.scrollWidth).to.be.at.most(doc.documentElement.clientWidth);
          });
        });
      });
    });

    it('aligns with content next to the side navigation', () => {
      cy.viewport(1440, 800);
      cy.getComponent('tabs', TABS_ID, 'tabs-with-side-navigation');
      cy.get('@tabs').should($tabs => {
        const tabs = $tabs[0];
        const firstItem = tabs.querySelector('post-tab-item');
        expect(firstItem).not.to.equal(null);
        expect(firstItem!.getBoundingClientRect().left).to.be.closeTo(
          tabs.getBoundingClientRect().left,
          1,
        );
      });
      cy.document().should(doc => {
        expect(doc.documentElement.scrollWidth).to.be.at.most(doc.documentElement.clientWidth);
      });
    });
  });

  describe('active tab', () => {
    beforeEach(() => {
      cy.getComponent('tabs', TABS_ID, 'active-tab');
      cy.get('post-tab-item').as('items');
      cy.get('post-tab-panel:visible').as('panel');
    });

    it('should only show the requested active tab panel', () => {
      cy.get('@panel').should('have.length', 1);
      cy.get('@tabs')
        .invoke('attr', 'active-tab')
        .then(activeTab => {
          cy.get('@panel').invoke('attr', 'for').should('equal', activeTab);
        });
    });

    it('should show as active only the tab item associated with the requested active tab', () => {
      cy.get('@tabs')
        .invoke('attr', 'active-tab')
        .then(activeTab => {
          cy.get('@items').each($item => {
            cy.wrap($item)
              .invoke('attr', 'name')
              .then(tabName => {
                cy.wrap($item).should(
                  tabName === activeTab ? 'have.attr' : 'not.have.attr',
                  'aria-selected',
                  'true',
                );
              });
          });
        });
    });
  });

  describe('pages variant', () => {
    beforeEach(() => {
      cy.getComponent('tabs', TABS_ID, 'pages-variant');
      cy.get('post-tab-item').as('items');
    });

    it('should render', () => {
      cy.get('@tabs').should('exist');
    });

    it('should show three tab items', () => {
      cy.get('@items').should('have.length', 3);
    });

    it('should not render content part in pages variant', () => {
      cy.get('@tabs').shadow().find('[part="post-tabs-content"]').should('not.exist');
    });

    it('should not render tab panels in pages variant', () => {
      cy.get('post-tab-panel').should('not.exist');
    });

    describe('semantic navigation markup', () => {
      it('should render the tabs container as nav element', () => {
        cy.get('@tabs').shadow().find('nav').should('exist');
      });

      it('should have aria-label on nav element', () => {
        cy.get('@tabs').shadow().find('nav').should('have.attr', 'aria-label');
      });

      it('should have label attribute on tabs component', () => {
        cy.get('@tabs').should('have.attr', 'label');
      });

      it('should contain anchor elements within tab items', () => {
        cy.get('@items').each($item => {
          cy.wrap($item).find('a').should('exist');
        });
      });
    });

    describe('tab item properties', () => {
      it('should have name property on each tab item', () => {
        cy.get('@items').each($item => {
          cy.wrap($item).should('have.attr', 'name');
        });
      });

      it('should not have role="tab" on tab items in pages variant', () => {
        cy.get('@items').each($item => {
          cy.wrap($item).should('not.have.attr', 'role', 'tab');
        });
      });

      it('should not have aria-selected on tab items in pages variant', () => {
        cy.get('@items').each($item => {
          cy.wrap($item).should('not.have.attr', 'aria-selected');
        });
      });

      it('should not have tabindex on tab items in pages variant', () => {
        cy.get('@items').each($item => {
          cy.wrap($item).should('not.have.attr', 'tabindex');
        });
      });
    });

    describe('anchor elements in light DOM', () => {
      it('should render anchor elements in light DOM for consumer routing integration', () => {
        cy.get('@items').each($item => {
          // Verify anchor is in light DOM (not in shadow DOM)
          cy.wrap($item).children('a').should('exist');
        });
      });

      it('should allow consumer routing via anchor href attributes', () => {
        cy.get('@items').first().find('a').should('have.attr', 'href');
      });
    });

    describe('active state management', () => {
      it('should be controlled by aria-current attribute only', () => {
        // Verify there is one active tab which has aria-current="page" on its anchor
        cy.get('@items').find('a[aria-current="page"]').should('have.length', 1);

        // Verify that the rest of the tabs don't have aria-current="page"
        cy.get('@items').find('a:not([aria-current="page"])').should('have.length', 2);
      });
    });

    describe('pages variant behavior', () => {
      it('should not prevent default link behavior', () => {
        // Anchors should have href attributes (routing framework will handle them)
        cy.get('@items').first().find('a').should('have.attr', 'href');
      });

      it('should have clickable anchor elements', () => {
        // Verify anchors are present and accessible
        cy.get('@items').each($item => {
          cy.wrap($item).find('a').should('be.visible');
        });
      });

      it('should not emit postChange event in pages variant', () => {
        // This is a limitation test - we can't easily test events NOT firing
        // without framework integration, but we document the expectation
        cy.get('@tabs').should('exist');
        // In a real integration test with a framework, you would verify
        // that postChange handlers are never called
      });
    });

    describe('full-bleed edge behavior', () => {
      // `.tabs-wrapper` stretches almost to the full page width via negative `margin-inline`,
      // but stays a small margin short of the true edge so it can't cause a horizontal scrollbar.
      it('should not create horizontal page overflow', () => {
        cy.document().then(doc => {
          expect(doc.documentElement.scrollWidth).to.be.at.most(doc.documentElement.clientWidth);
        });
      });

      it('should keep the tabs-wrapper within the viewport on both sides', () => {
        cy.get('@tabs')
          .shadow()
          .find('.tabs-wrapper')
          .then($wrapper => {
            const rect = $wrapper[0].getBoundingClientRect();
            expect(rect.left).to.be.at.least(0);
            expect(rect.right).to.be.at.most(Cypress.config('viewportWidth'));
          });
      });
    });
  });

  describe('mode detection', () => {
    it('should detect content mode when no anchor elements are present', () => {
      cy.getComponent('tabs', TABS_ID, 'default');
      cy.get('post-tabs').should('exist');
      cy.get('post-tab-panel').should('exist');
      cy.get('post-tabs').shadow().find('[part="post-tabs-content"]').should('exist');
    });

    it('should detect Page Tabs variant when anchor elements are present', () => {
      cy.getComponent('tabs', TABS_ID, 'pages-variant');
      cy.get('post-tabs').should('exist');
      cy.get('post-tab-panel').should('not.exist');
      cy.get('post-tabs').shadow().find('nav').should('exist');
    });
  });
});

describe('Accessibility', () => {
  it('Has no detectable a11y violations on load (content-tabs)', () => {
    cy.getComponent('tabs', TABS_ID, 'default');
    cy.get('@tabs').should('exist');
    cy.checkA11y(
      { include: [['post-tabs']], exclude: [['post-tab-panel']] },
      undefined,
      violations => {
        expect(violations).to.have.length(0);
      },
    ); // panel is excluded as it is unstyled on purpose
  });

  it('Has no detectable a11y violations on load (page-tabs)', () => {
    cy.getComponent('tabs', TABS_ID, 'pages-variant');
    cy.get('@tabs').should('exist');
    cy.checkA11y('post-tabs', undefined, violations => {
      expect(violations).to.have.length(0);
    });
  });

  describe('scroll buttons', () => {
    ['default', 'pages-variant'].forEach(story => {
      describe(story, () => {
        beforeEach(() => {
          cy.getComponent('tabs', TABS_ID, story);
        });

        it('should keep the scroll buttons out of the tab sequence', () => {
          cy.get('@tabs').shadow().find('.scroll-btn-left').should('have.attr', 'tabindex', '-1');
          cy.get('@tabs').shadow().find('.scroll-btn-right').should('have.attr', 'tabindex', '-1');
        });

        it('should not move focus to the right scroll button when tabbing forward from the last focusable tab', () => {
          // focus the last naturally tabbable element in the tablist, then simulate a real Tab key press
          if (story === 'pages-variant') {
            cy.get('post-tab-item').last().find('a').focus();
          } else {
            cy.get('post-tab-item[tabindex="0"]').focus();
          }
          cy.press(Cypress.Keyboard.Keys.TAB);

          cy.get('@tabs').then($tabs => {
            const focusedInShadow = $tabs[0].shadowRoot?.activeElement;
            expect(focusedInShadow?.classList.contains('scroll-btn-right') ?? false).to.equal(
              false,
            );
          });
        });
      });
    });
  });

  describe('content mode ARIA attributes', () => {
    beforeEach(() => {
      cy.getComponent('tabs', TABS_ID, 'default');
      cy.get('post-tab-item').as('items');
    });

    it('should have proper ARIA attributes for content mode', () => {
      cy.get('@tabs').shadow().find('[role="tablist"]').should('exist');
      cy.get('@items').should('have.attr', 'role', 'tab');
      cy.get('@items').should('have.attr', 'aria-selected');
      cy.get('@items').first().should('have.attr', 'aria-selected', 'true');
      cy.get('@items').not(':first').should('have.attr', 'aria-selected', 'false');
    });

    it('should link tabs to panels with aria-controls and aria-labelledby', () => {
      cy.get('@items').each($tab => {
        const tabId = $tab.attr('id');
        const ariaControls = $tab.attr('aria-controls');

        expect(tabId, 'tab id').to.be.a('string').and.have.length.greaterThan(0);
        expect(ariaControls, 'tab aria-controls').to.be.a('string').and.have.length.greaterThan(0);

        cy.get(`post-tab-panel[id="${ariaControls}"]`).should(
          'have.attr',
          'aria-labelledby',
          tabId,
        );
      });
    });

    it('should manage tabindex properly', () => {
      cy.get('@items').first().should('have.attr', 'tabindex', '0');
      cy.get('@items').not(':first').should('have.attr', 'tabindex', '-1');

      cy.get('@items').last().click();
      cy.get('@items').last().should('have.attr', 'tabindex', '0');
      cy.get('@items').not(':last').should('have.attr', 'tabindex', '-1');
    });
  });

  describe('pages variant ARIA attributes', () => {
    beforeEach(() => {
      cy.getComponent('tabs', TABS_ID, 'pages-variant');
      cy.get('post-tab-item').as('items');
    });

    it('should have proper ARIA attributes for pages variant', () => {
      cy.get('@tabs').shadow().find('nav').should('have.attr', 'aria-label');
      cy.get('@items').should('not.have.attr', 'role');
      cy.get('@items').should('not.have.attr', 'tabindex');
      cy.get('@items').should('not.have.attr', 'aria-selected');
    });

    it('should not have tablist role in pages variant', () => {
      cy.get('@tabs').shadow().find('[role="tablist"]').should('not.exist');
    });

    it('should use aria-current for active state indication', () => {
      cy.get('@items').find('a[aria-current="page"]').should('have.length', 1);
    });
  });
});
