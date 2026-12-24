const BREADCRUMB_ITEM_ID = 'b7db7391-f893-4b1e-a125-b30c6f0b028d';
const BREADCRUMBS_ID = 'b7db7391-f893-4b1e-a125-b30c6f0b028b';

describe('breadcrumbs', () => {
  // Checks text home joins the shared overflow menu no later than the last item wraps, across a
  // range of widths rather than one fragile pixel value. Requires a `@breadcrumbs` alias.
  function assertHomeCollapsesNoLaterThanLastItemWraps() {
    const widths = [500, 400, 320, 280, 240, 200, 180, 160, 140, 120, 100, 90, 80];
    let homeCollapsedWidth: number | null = null;
    let standaloneWidth: number | null = null;

    widths.forEach(width => {
      cy.viewport(width, 400);
      cy.wait(100);

      cy.get('@breadcrumbs')
        .shadow()
        .then($shadow => {
          if (
            homeCollapsedWidth === null &&
            $shadow.find('nav:not(.invisible) .menu post-menu-item slot[name="home"]').length > 0
          ) {
            homeCollapsedWidth = width;
          }
        });

      cy.get('@breadcrumbs').then($breadcrumbs => {
        const selected = $breadcrumbs
          .find('post-breadcrumb-item[selected]:not([selected="false"])')
          .filter((_, el) => !el.closest('.invisible'));
        if (standaloneWidth === null && selected.is('[standalone]:not([standalone="false"])')) {
          standaloneWidth = width;
        }
      });
    });

    cy.then(() => {
      expect(homeCollapsedWidth, 'home never collapsed across the tested width range').to.not.equal(
        null,
      );
      expect(standaloneWidth, 'last item never wrapped across the tested width range').to.not.equal(
        null,
      );
      expect(homeCollapsedWidth).to.be.at.least(standaloneWidth);
    });
  }

  describe('item', () => {
    describe('default (internal anchor)', () => {
      beforeEach(() => {
        cy.getComponent('breadcrumb-item', BREADCRUMB_ITEM_ID);
      });

      it('should render its own anchor in the shadow DOM when the url prop is set', () => {
        cy.get('post-breadcrumb-item').shadow().find('a').should('exist');
        cy.get('post-breadcrumb-item').children('a').should('not.exist');
      });
    });

    describe('client-side routing (slotted anchor)', () => {
      beforeEach(() => {
        cy.getComponent('breadcrumbs', BREADCRUMBS_ID, 'client-side-routing');
        cy.get('post-breadcrumb-item[data-hydrated]', { timeout: 30000 }).first().as('item');
      });

      it('should not render an internal anchor in the shadow DOM', () => {
        cy.get('@item').shadow().find('a').should('not.exist');
      });

      it('should keep the slotted anchor in the light DOM so consumer routing can intercept clicks', () => {
        cy.get('@item').children('a').should('exist').and('have.attr', 'href');
      });

      it('should not auto-apply aria-current to the slotted anchor when selected changes', () => {
        cy.get('@item').children('a').invoke('removeAttr', 'aria-current');
        cy.get('@item').invoke('attr', 'selected', 'false');
        cy.get('@item').invoke('attr', 'selected', 'true');
        cy.get('@item').children('a').should('not.have.attr', 'aria-current');
      });

      it('should react to the slotted anchor being removed after the initial render', () => {
        cy.get('@item').invoke('attr', 'url', '/section2');
        cy.get('@item').shadow().find('a').should('not.exist');

        cy.get('@item').then($item => {
          $item.find('a').remove();
        });
        cy.get('@item').shadow().find('a').should('exist');
      });
    });
  });

  describe('concatenation', () => {
    describe('visible item cap', () => {
      beforeEach(() => {
        cy.getComponent('breadcrumbs', BREADCRUMBS_ID, 'default');
        cy.get('post-breadcrumbs[data-hydrated]', { timeout: 30000 }).as('breadcrumbs');
      });

      it('should not collapse any items when everything fits comfortably', () => {
        cy.get('@breadcrumbs').find('post-breadcrumb-item[variant="menuitem"]').should('not.exist');
      });
    });

    describe('collapse ordering', () => {
      beforeEach(() => {
        cy.getComponent('breadcrumbs', BREADCRUMBS_ID, 'concatenated');
        cy.get('post-breadcrumbs[data-hydrated]', { timeout: 30000 }).as('breadcrumbs');
      });

      it('should never show more than the maximum number of visible items, even with ample width', () => {
        cy.viewport(1920, 800);
        // The off-screen measurement clone always force-expands to variant="listitem", so it
        // never matches [variant="menuitem"] and doesn't need to be filtered out here.
        cy.get('@breadcrumbs')
          .find('post-breadcrumb-item[variant="menuitem"]')
          .should('have.length', 15 - 6); // itemCount (15, Concatenated story) minus MAX_VISIBLE_ITEMS
      });

      it('should collapse items starting from the earliest segment, closest to home', () => {
        cy.get('@breadcrumbs')
          .find('post-breadcrumb-item')
          // Excludes the off-screen measurement clone, which duplicates every item.
          .filter((_, el) => !el.closest('.invisible'))
          .then($items => {
            const variants = $items.toArray().map(item => item.getAttribute('variant'));
            const firstListItemIndex = variants.indexOf('listitem');
            expect(variants.slice(0, firstListItemIndex)).to.satisfy((v: string[]) =>
              v.every(variant => variant === 'menuitem'),
            );
          });
      });

      it('should not mark the last item standalone while middle items are still visible', () => {
        cy.get('@breadcrumbs')
          .find('post-breadcrumb-item[variant="menuitem"]')
          .should('have.length.greaterThan', 0);
        cy.get('@breadcrumbs')
          .find('post-breadcrumb-item[selected]:not([selected="false"])')
          .filter((_, el) => !el.closest('.invisible'))
          // `standalone` reflects as an empty-string attribute when true, not the text "true".
          .should('not.match', '[standalone]:not([standalone="false"])');
      });
    });

    // Degrade order for text home: middle items collapse first -> home joins the shared overflow
    // menu -> only then does the last item wrap. Icon-only home remains visible throughout.
    describe('three-stage degrade sequence', () => {
      beforeEach(() => {
        cy.getComponent('breadcrumbs', BREADCRUMBS_ID, 'default');
        cy.get('post-breadcrumbs[data-hydrated]', { timeout: 30000 }).as('breadcrumbs');
      });

      it('should collapse middle items first while icon-only home remains visible', () => {
        cy.viewport(280, 400);
        cy.get('@breadcrumbs')
          .find('post-breadcrumb-item[variant="menuitem"]')
          .should('have.length.greaterThan', 0);
        cy.get('@breadcrumbs').shadow().find('nav:not(.invisible) .home.icon').should('exist');
        cy.get('@breadcrumbs')
          .shadow()
          .find('nav:not(.invisible) .menu post-menu-item slot[name="home"]')
          .should('not.exist');
        cy.get('@breadcrumbs')
          .find('post-breadcrumb-item[selected]:not([selected="false"])')
          .filter((_, el) => !el.closest('.invisible'))
          .should('not.match', '[standalone]:not([standalone="false"])');
      });

      it('should wrap the last item when there is no room for the icon-only home and segments', () => {
        cy.viewport(120, 400);
        cy.get('@breadcrumbs').shadow().find('nav:not(.invisible) .home.icon').should('exist');
        cy.get('@breadcrumbs')
          .find('post-breadcrumb-item[selected]:not([selected="false"])')
          .filter((_, el) => !el.closest('.invisible'))
          .should('match', '[standalone]:not([standalone="false"])');
      });

      it('should restore all items once space is available again', () => {
        cy.viewport(120, 400);
        cy.get('@breadcrumbs').shadow().find('nav:not(.invisible) .home.icon').should('exist');

        cy.viewport(1920, 800);
        cy.get('@breadcrumbs').find('post-breadcrumb-item[variant="menuitem"]').should('not.exist');
        cy.get('@breadcrumbs').shadow().find('nav:not(.invisible) .home.icon').should('exist');
        cy.get('@breadcrumbs')
          .find('post-breadcrumb-item[selected]:not([selected="false"])')
          .filter((_, el) => !el.closest('.invisible'))
          .should('not.match', '[standalone]:not([standalone="false"])');
      });

      it('should keep reacting to viewport changes after being moved in the DOM', () => {
        cy.viewport(1920, 800);
        cy.get('@breadcrumbs').find('post-breadcrumb-item[variant="menuitem"]').should('not.exist');

        cy.get('@breadcrumbs')
          .its(0)
          .then(element => element.parentElement.append(element));

        cy.viewport(280, 400);
        cy.get('@breadcrumbs')
          .find('post-breadcrumb-item[variant="menuitem"]')
          .should('have.length.greaterThan', 0);
      });
    });
  });

  describe('overflow menu trigger', () => {
    const MIN_TARGET_SIZE = 32;

    beforeEach(() => {
      cy.getComponent('breadcrumbs', BREADCRUMBS_ID, 'concatenated');
      cy.get('post-breadcrumbs[data-hydrated]', { timeout: 30000 }).as('breadcrumbs');
      cy.viewport(375, 667);
    });

    it(`should have a clickable area of at least ${MIN_TARGET_SIZE}x${MIN_TARGET_SIZE}px`, () => {
      cy.get('@breadcrumbs')
        .shadow()
        .find('nav:not(.invisible) .menu button')
        .should('be.visible')
        .then($button => {
          const button = $button[0];
          const shadowRoot = button.getRootNode() as ShadowRoot;
          const { left, top, width, height } = button.getBoundingClientRect();
          const centerX = left + width / 2;
          const centerY = top + height / 2;

          // Points just inside the edges of the minimum target area, centered on the button.
          const offset = MIN_TARGET_SIZE / 2 - 1;
          const points = [
            [centerX - offset, centerY],
            [centerX + offset, centerY],
            [centerX, centerY - offset],
            [centerX, centerY + offset],
          ];

          points.forEach(([x, y]) => {
            expect(shadowRoot.elementFromPoint(x, y), `element at (${x}, ${y})`).to.equal(button);
          });
        });
    });
  });

  describe('ids', () => {
    beforeEach(() => {
      cy.getComponent('breadcrumbs', BREADCRUMBS_ID, 'concatenated');
      cy.get('post-breadcrumbs[data-hydrated]', { timeout: 30000 }).as('breadcrumbs');
    });

    it('should not render duplicated ids in its shadow root', () => {
      cy.get('@breadcrumbs')
        .shadow()
        .then($shadow => {
          const ids = $shadow
            .find('[id]')
            .toArray()
            .map(element => element.id);

          expect(ids).to.have.length.greaterThan(0);
          expect(new Set(ids).size, `ids: ${ids.join(', ')}`).to.equal(ids.length);
        });
    });

    it('should update the overflow menu id when the host id changes', () => {
      cy.get('@breadcrumbs').invoke('attr', 'id', 'custom-breadcrumbs');
      cy.get('@breadcrumbs')
        .shadow()
        .find('nav:not(.invisible)')
        .within(() => {
          cy.get('post-menu').should('have.attr', 'id', 'custom-breadcrumbs-menu');
          cy.get('post-menu-trigger').should('have.attr', 'for', 'custom-breadcrumbs-menu');
        });

      cy.get('@breadcrumbs').invoke('removeAttr', 'id');
      cy.get('@breadcrumbs')
        .shadow()
        .find('nav:not(.invisible) post-menu')
        .invoke('attr', 'id')
        .should('match', /^b.+-menu$/);
    });
  });

  describe('home link', () => {
    describe('client-side routing (slotted anchor)', () => {
      beforeEach(() => {
        cy.getComponent('breadcrumbs', BREADCRUMBS_ID, 'client-side-routing');
        cy.get('post-breadcrumbs[data-hydrated]', { timeout: 50000 }).as('breadcrumbs');
      });

      it('should render the slotted anchor instead of the internal one built from home-url', () => {
        // Scoped to the visible nav — the off-screen measurement clone also embeds a copy.
        cy.get('@breadcrumbs').shadow().find('nav:not(.invisible) a[href="/"]').should('not.exist');
        cy.get('@breadcrumbs').children('a[slot="home"]').should('exist').and('have.attr', 'href');
      });
    });

    describe('overflow measurement', () => {
      it('should collapse the same number of items whether the home link is internal or slotted', () => {
        cy.getComponent('breadcrumbs', BREADCRUMBS_ID, 'concatenated');
        cy.get('post-breadcrumb-item[variant="menuitem"]')
          .should('have.length.greaterThan', 0)
          .its('length')
          .then(defaultCollapsedCount => {
            cy.visit(
              `/iframe.html?id=${BREADCRUMBS_ID}--client-side-routing&args=itemCount:15&story=ClientSideRouting`,
            );
            cy.get('post-breadcrumb-item[data-hydrated]', { timeout: 30000 });
            cy.get('post-breadcrumb-item[variant="menuitem"]').should(
              'have.length',
              defaultCollapsedCount,
            );
          });
      });
    });

    describe('home text-only', () => {
      beforeEach(() => {
        cy.getComponent('breadcrumbs', BREADCRUMBS_ID, 'home-text-only');
        cy.get('post-breadcrumbs[data-hydrated]', { timeout: 30000 }).as('breadcrumbs');
      });

      it('should hide the home icon and display text-home visibly when home-text-only is true', () => {
        cy.viewport(2000, 400);
        cy.get('@breadcrumbs')
          .shadow()
          .find('nav:not(.invisible) .home post-icon')
          .should('not.exist');
        cy.get('@breadcrumbs')
          .shadow()
          .find('nav:not(.invisible) .home span')
          .should('not.have.class', 'visually-hidden')
          .and('have.text', 'Private customers');
      });

      it('should restore the default home icon when home-text-only is set back to false', () => {
        cy.viewport(2000, 400);
        cy.get('@breadcrumbs').invoke('removeAttr', 'home-text-only');
        cy.get('@breadcrumbs').shadow().find('nav:not(.invisible) .home post-icon').should('exist');
        cy.get('@breadcrumbs')
          .shadow()
          .find('nav:not(.invisible) .home span')
          .should('have.class', 'visually-hidden');
      });

      it('should render the home item in full, not wrapped, when there is enough space for it', () => {
        cy.viewport(2000, 400);
        cy.get('@breadcrumbs')
          .shadow()
          .find('nav:not(.invisible) .home')
          .should('exist')
          .and('not.have.class', 'home-collapsed');
        cy.get('@breadcrumbs')
          .shadow()
          .find('nav:not(.invisible) .menu post-menu-item slot[name="home"]')
          .should('not.exist');
      });

      it('should never truncate the last (selected) segment, wrapping it instead', () => {
        cy.viewport(120, 400);
        cy.get('@breadcrumbs')
          .find('post-breadcrumb-item[selected]:not([selected="false"])')
          .shadow()
          .find('a, span')
          .then($selected => {
            expect($selected.get(0).scrollWidth).to.be.at.most($selected.get(0).clientWidth + 1);
          });
      });

      it('should collapse the middle segments into the overflow menu when there is not enough space for them', () => {
        cy.viewport(400, 400);
        cy.get('@breadcrumbs')
          .find('post-breadcrumb-item[variant="menuitem"]')
          .should('have.length.greaterThan', 0);

        cy.get('@breadcrumbs')
          .find('post-breadcrumb-item[selected]:not([selected="false"])')
          .should('not.have.attr', 'variant', 'menuitem');
      });

      it('should collapse the home item at a width no narrower than where the last item starts wrapping', () => {
        assertHomeCollapsesNoLaterThanLastItemWraps();
      });

      it('should only wrap the last item once home has also collapsed and there is still no room', () => {
        cy.viewport(120, 400);

        cy.get('@breadcrumbs')
          .shadow()
          .find('nav:not(.invisible) .menu post-menu-item slot[name="home"]')
          .should('exist');
        cy.get('@breadcrumbs')
          .find('post-breadcrumb-item[selected]:not([selected="false"])')
          .filter((_, el) => !el.closest('.invisible'))
          .should('match', '[standalone]:not([standalone="false"])');
      });
    });
  });
});
