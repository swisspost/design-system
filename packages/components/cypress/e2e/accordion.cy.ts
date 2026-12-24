const ACCORDION_ID = '4d1b4185-e04d-494a-ab38-2b56c1778b0b';

describe('accordion', () => {
  describe('default', () => {
    beforeEach(() => {
      cy.getComponent('accordion', ACCORDION_ID);
      cy.get('@accordion').find('post-accordion-item').as('collapsibles');
    });

    it('should render', () => {
      cy.get('@accordion').should('exist');
    });

    it('should show three post-collapsible elements', () => {
      cy.get('@collapsibles').should('have.length', 3);
    });

    it('should only show the first element as expanded', () => {
      cy.get('@collapsibles').first().shadow().find('post-collapsible').should('be.visible');
    });

    it('should show the last element as expanded after clicking it', () => {
      cy.get('@collapsibles').last().click();
      cy.get('@collapsibles').last().shadow().find('post-collapsible').should('be.visible');
    });

    it('should not show the first element as expanded after clicking the last element', () => {
      cy.get('@collapsibles').last().click();
      cy.get('@collapsibles').first().shadow().find('post-collapsible').should('be.hidden');
    });

    it('should propagate "postToggle" event from post-accordion-item on post-accordion', () => {
      const eventHandlerMock = cy.spy();

      cy.get('@accordion').then($el => {
        Cypress.$($el.get(0)).on('postToggle', eventHandlerMock);
      });

      cy.get('@collapsibles')
        .last()
        .click()
        .then(() => {
          cy.wrap(eventHandlerMock).should('have.been.calledTwice');
        });
    });

    describe('state', () => {
      const getButton = (index: number) =>
        cy.get('@collapsibles').eq(index).shadow().find('.accordion-button');
      const getCollapsible = (index: number) =>
        cy.get('@collapsibles').eq(index).shadow().find('post-collapsible');

      it('should update "aria-expanded" on the item buttons when toggling', () => {
        getButton(0).should('have.attr', 'aria-expanded', 'true');
        getButton(2).should('have.attr', 'aria-expanded', 'false');

        getButton(2).click({ force: true });

        getButton(2).should('have.attr', 'aria-expanded', 'true');
        getButton(0).should('have.attr', 'aria-expanded', 'false');
      });

      it('should only reference the item collapsible in "aria-controls" after toggling', () => {
        getButton(2).click({ force: true });
        getCollapsible(2).should('be.visible');
        getButton(2).click({ force: true });
        getCollapsible(2).should('be.hidden');

        cy.get('@collapsibles').should($items => {
          $items.each((_, item) => {
            const button = item.shadowRoot.querySelector('.accordion-button');
            const collapsible = item.shadowRoot.querySelector('post-collapsible');
            expect(button).to.have.attr('aria-controls', collapsible.id);
          });
        });
      });

      it('should keep a single item expanded when clicking the items in quick succession', () => {
        cy.get('@collapsibles').then(async $items => {
          const buttons = $items
            .toArray()
            .map(item => item.shadowRoot.querySelector('.accordion-button') as HTMLButtonElement);

          // Each click in its own task, like user clicks, all within one animation
          for (const index of [1, 2, 0, 2, 1]) {
            buttons[index].click();
            await new Promise(resolve => setTimeout(resolve));
          }
        });

        getCollapsible(1).should('be.visible');
        getCollapsible(0).should('be.hidden');
        getCollapsible(2).should('be.hidden');
        getButton(1).should('have.attr', 'aria-expanded', 'true');
        getButton(0).should('have.attr', 'aria-expanded', 'false');
        getButton(2).should('have.attr', 'aria-expanded', 'false');
      });

      it('should keep a single item expanded after an item was collapsed programmatically', () => {
        cy.get('@collapsibles')
          .first()
          .then($item => {
            ($item.get(0) as HTMLPostAccordionItemElement).collapsed = true;
          });
        getCollapsible(0).should('be.hidden');

        getButton(2).click({ force: true });
        getCollapsible(2).should('be.visible');

        getButton(0).click({ force: true });
        getCollapsible(0).should('be.visible');
        getCollapsible(2).should('be.hidden');
      });

      it('should collapse the other items when an item is expanded programmatically', () => {
        cy.get('@collapsibles')
          .eq(2)
          .then($item => {
            ($item.get(0) as HTMLPostAccordionItemElement).collapsed = false;
          });

        getCollapsible(2).should('be.visible');
        getCollapsible(0).should('be.hidden');
        getButton(2).should('have.attr', 'aria-expanded', 'true');
        getButton(0).should('have.attr', 'aria-expanded', 'false');
      });
    });

    describe('icon rotation behavior', () => {
      it('should have icons in all accordion items', () => {
        cy.get('@collapsibles').each($item => {
          cy.wrap($item).shadow().find('post-icon[name="chevronup"]').should('exist');
        });
      });

      it('should show expanded icon (no collapsed class) for the first item initially', () => {
        cy.get('@collapsibles')
          .first()
          .shadow()
          .find('.accordion-button')
          .should('not.have.class', 'collapsed');
      });

      it('should show collapsed icons (collapsed class) for non-expanded items initially', () => {
        cy.get('@collapsibles')
          .not(':first')
          .each($item => {
            cy.wrap($item).shadow().find('.accordion-button').should('have.class', 'collapsed');
          });
      });

      it('should rotate icon when clicking to expand collapsed item', () => {
        cy.get('@collapsibles')
          .last()
          .shadow()
          .find('.accordion-button')
          .should('have.class', 'collapsed');

        cy.get('@collapsibles').last().shadow().find('.accordion-button').click({ force: true });

        cy.get('@collapsibles')
          .last()
          .shadow()
          .find('.accordion-button')
          .should('not.have.class', 'collapsed');
      });

      it('should rotate icon when clicking to collapse expanded item', () => {
        cy.get('@collapsibles')
          .first()
          .shadow()
          .find('.accordion-button')
          .should('not.have.class', 'collapsed');
        cy.get('@collapsibles').first().shadow().find('.accordion-button').click({ force: true });

        cy.get('@collapsibles')
          .first()
          .shadow()
          .find('.accordion-button')
          .should('have.class', 'collapsed');
      });

      it('should have correct icon transform states for collapsed vs expanded', () => {
        cy.get('@collapsibles')
          .first()
          .shadow()
          .find('post-icon')
          .then($expandedIcon => {
            const expandedTransform = $expandedIcon.css('transform');

            cy.get('@collapsibles')
              .last()
              .shadow()
              .find('post-icon')
              .then($collapsedIcon => {
                const collapsedTransform = $collapsedIcon.css('transform');

                expect(expandedTransform).to.not.equal(collapsedTransform);
              });
          });
      });
    });
  });

  describe('methods', () => {
    beforeEach(() => {
      cy.getComponent('accordion', ACCORDION_ID, 'multiple-open-panels');
      cy.get('@accordion').find('post-accordion-item').as('collapsibles');
    });

    it('post-accordion-item.toggle(force) expands the item and resolves true', () => {
      cy.get('@collapsibles')
        .last()
        .then($item => {
          const el = $item.get(0) as HTMLPostAccordionItemElement;
          return el.toggle(true).then((result: boolean) => {
            expect(result).to.equal(true);
          });
        })
        .then(() => {
          cy.get('@collapsibles').last().shadow().find('post-collapsible').should('be.visible');
        });
    });

    it('post-collapsible.toggle(shouldExpand) toggles visibility and returns boolean', () => {
      cy.get('@collapsibles')
        .first()
        .then($item => {
          const itemEl = $item.get(0) as HTMLPostAccordionItemElement;
          return itemEl.toggle(false).then(() => $item);
        })
        .then($item => {
          cy.wrap($item)
            .shadow()
            .find('post-collapsible')
            .then($coll => {
              const collEl = $coll.get(0) as HTMLPostCollapsibleElement;
              return collEl.toggle(true).then((res: boolean) => {
                expect(res).to.equal(true);
              });
            })
            .then(() => {
              cy.get('@collapsibles')
                .first()
                .shadow()
                .find('post-collapsible')
                .should('be.visible');
            });
        });
    });

    it('post-accordion.toggle(id) toggles the given item and emits postToggle', () => {
      cy.get('@collapsibles')
        .last()
        .then($item => {
          const accordionItem = $item.get(0) as HTMLPostAccordionItemElement;
          const itemId = 'accordion-item-toggle-target';
          accordionItem.id = itemId;
          return accordionItem.toggle(false).then(() => itemId);
        })
        .then(itemId => {
          const eventHandlerMock = cy.spy();

          cy.get('@accordion')
            .then($acc => {
              const accordion = $acc.get(0) as HTMLPostAccordionElement;
              Cypress.$(accordion).on('postToggle', eventHandlerMock);
              return accordion.toggle(itemId);
            })
            .then(() => {
              cy.get('@collapsibles').last().shadow().find('post-collapsible').should('be.visible');
              cy.wrap(eventHandlerMock).should('have.been.called');
            });
        });
    });

    it('post-accordion.expandAll() expands every item', () => {
      cy.get('@accordion')
        .then($acc => {
          const accordion = $acc.get(0) as HTMLPostAccordionElement;
          return accordion.expandAll();
        })
        .then(() => {
          cy.get('@collapsibles').each($item => {
            cy.wrap($item).shadow().find('post-collapsible').should('be.visible');
          });
        });
    });

    it('post-accordion.collapseAll() collapses every item', () => {
      cy.get('@accordion')
        .then($acc => {
          const accordion = $acc.get(0) as HTMLPostAccordionElement;
          return accordion.expandAll().then(() => accordion.collapseAll());
        })
        .then(() => {
          cy.get('@collapsibles').each($item => {
            cy.wrap($item).shadow().find('post-collapsible').should('be.hidden');
          });
        });
    });
  });

  describe('nested', () => {
    beforeEach(() => {
      cy.getComponent('accordion', ACCORDION_ID, 'nested');
      cy.get('@accordion').find('post-accordion-item').as('collapsibles');
    });

    it('should show the first nested element of the first element', () => {
      cy.get('@collapsibles').eq(1).click();
      cy.get('@collapsibles').eq(1).shadow().find('post-collapsible').should('be.visible');
    });

    it('should not show the first nested element as expanded after clicking the last nested element', () => {
      cy.get('@collapsibles').eq(2).click();
      cy.get('@collapsibles').eq(1).shadow().find('post-collapsible').should('be.hidden');
      cy.get('@collapsibles').eq(2).shadow().find('post-collapsible').should('be.visible');
    });

    it('should show the first nested element wrapped in a div in the second parent accordion element', () => {
      cy.get('@collapsibles').eq(4).click();
      cy.get('@collapsibles').eq(5).click();
      cy.get('@collapsibles').eq(4).shadow().find('post-collapsible').should('be.visible');
      cy.get('@collapsibles').eq(5).shadow().find('post-collapsible').should('be.visible');
    });

    it('should not show the first nested element wrapped in a div as expanded after clicking the last nested element', () => {
      cy.get('@collapsibles').eq(4).click();
      cy.get('@collapsibles').eq(7).click();
      cy.get('@collapsibles').eq(5).shadow().find('post-collapsible').should('be.hidden');
      cy.get('@collapsibles').eq(4).shadow().find('post-collapsible').should('be.visible');
      cy.get('@collapsibles').eq(7).shadow().find('post-collapsible').should('be.visible');
    });

    it('should propagate "postToggle" event from nested post-accordion', () => {
      cy.document().then(document => {
        const eventHandlerMock = cy.spy();
        const accordionElement = document.querySelector('post-accordion');
        expect(accordionElement).to.not.equal(null);
        Cypress.$(accordionElement as HTMLPostAccordionElement).on('postToggle', eventHandlerMock);

        cy.get('@collapsibles')
          .eq(3)
          .click()
          .then(() => {
            cy.wrap(eventHandlerMock).should('have.been.called');
          });
      });
    });
  });

  describe('multiple open panels', () => {
    beforeEach(() => {
      cy.getComponent('accordion', ACCORDION_ID, 'multiple-open-panels');
      cy.get('@accordion').find('post-accordion-item').as('collapsibles');
    });

    it('should show the last element as expanded after clicking it', () => {
      cy.get('@collapsibles').last().click();
      cy.get('@collapsibles').last().shadow().find('post-collapsible').should('be.visible');
    });

    it('should still show the first element as expanded after clicking the last element', () => {
      cy.get('@collapsibles').last().click();
      cy.get('@collapsibles').first().shadow().find('post-collapsible').should('be.visible');
    });
  });
});

describe('Accessibility', () => {
  it('Has no detectable a11y violations on load for all variants', () => {
    cy.getSnapshots('accordion');
    cy.checkA11y('#root-inner', undefined, violations => {
      expect(violations).to.have.length(0);
    });
  });
});
