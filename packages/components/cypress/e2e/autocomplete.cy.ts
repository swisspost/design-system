import 'cypress-real-events';
import { POPOVER_OPEN_SELECTOR } from './helper/popovercontainer';

const FIXTURE_PATH = './cypress/fixtures/post-autocomplete.test.html';
const DEBOUNCE_TIMEOUT = 300;

describe('autocomplete', { baseUrl: null, includeShadowDom: true }, () => {
  [
    { name: 'nested', autocomplete: '#autocomplete-nested', input: '#nested-input' },
    { name: 'detached', autocomplete: '#autocomplete-detached', input: '#detached-input' },
  ].forEach(({ name, autocomplete, input }) => {
    it(`should reflect light dismiss and reopen the ${name} listbox`, () => {
      cy.visit(FIXTURE_PATH);
      cy.get(`post-autocomplete${autocomplete}[data-hydrated]`).as('autocomplete');
      cy.get(input).as('input');
      cy.get('@input')
        .invoke('attr', 'aria-controls')
        .then(id => cy.get(`post-listbox#${id}`).find('post-popovercontainer').as('popover'));

      cy.get('@input').realClick();
      cy.get('@popover').should('match', POPOVER_OPEN_SELECTOR);
      cy.get('@autocomplete').should('have.attr', 'open');
      cy.get('@input').should('have.attr', 'aria-expanded', 'true').type('{downarrow}');
      cy.get('@input').should('have.attr', 'aria-activedescendant');

      cy.get('@input').realClick();
      cy.get('@popover').should('not.match', POPOVER_OPEN_SELECTOR);
      cy.get('@autocomplete').should('not.have.attr', 'open');
      cy.get('@input')
        .should('have.attr', 'aria-expanded', 'false')
        .and('not.have.attr', 'aria-activedescendant');
      cy.get('@autocomplete').shadow().find('output').should('be.empty');

      cy.wait(20);
      cy.get('@input').realClick();
      cy.get('@popover').should('match', POPOVER_OPEN_SELECTOR);
      cy.get('@autocomplete').should('have.attr', 'open');
      cy.get('@input').should('have.attr', 'aria-expanded', 'true');
    });
  });

  describe('nested listbox', () => {
    beforeEach(() => {
      cy.visit(FIXTURE_PATH);
      cy.get('post-autocomplete#autocomplete-nested[data-hydrated]').as('autocomplete');
      cy.get('@autocomplete').find('input').as('input');
      cy.get('@autocomplete').find('post-listbox[data-hydrated]').as('listbox');
      cy.get('@listbox').find('post-popovercontainer').as('popovercontainer');
    });

    afterEach(() => {
      cy.viewport(1000, 660);
    });

    it('should initialize the input with combobox semantics', () => {
      cy.get('@input')
        .should('have.attr', 'role', 'combobox')
        .and('have.attr', 'aria-autocomplete', 'list')
        .and('have.attr', 'aria-expanded', 'false');

      cy.get('@listbox').should('have.attr', 'id', 'nested-input-listbox');
      cy.get('@input').should('have.attr', 'aria-controls', 'nested-input-listbox');
    });

    it('should resolve the lowercase chevron icon', () => {
      cy.get('@autocomplete')
        .shadow()
        .find('post-icon.autocomplete-icon')
        .shadow()
        .find('span')
        .should('have.css', 'mask-image')
        .and('include', '/chevrondown.svg');
    });

    it('should filter options and open the listbox after typing', () => {
      cy.get('@input').type('por');
      cy.wait(DEBOUNCE_TIMEOUT);

      cy.get('@autocomplete').should('have.attr', 'open');
      cy.get('@input').should('have.attr', 'aria-expanded', 'true');
      cy.get('@listbox').should('not.have.attr', 'hidden');
      cy.get('@listbox')
        .find('post-listbox-option[value="Portugal"]')
        .should('not.have.attr', 'hidden');
      cy.get('@listbox').find('post-listbox-option[value="Germany"]').should('have.attr', 'hidden');
    });

    it('should navigate and select the active option with the keyboard', () => {
      cy.get('@input').type('po');
      cy.wait(DEBOUNCE_TIMEOUT);
      cy.get('@input').type('{downarrow}');

      cy.get('@input').should('have.attr', 'aria-activedescendant');
      cy.get('@listbox')
        .find('post-listbox-option[value="Portugal"]')
        .should('have.attr', 'highlighted');

      cy.get('@input').type('{enter}');

      cy.get('@input').should('have.value', 'Portugal');
      cy.get('@listbox')
        .find('post-listbox-option[value="Portugal"]')
        .should('have.attr', 'selected');
      cy.get('@autocomplete').should('not.have.attr', 'open');
      cy.get('@input').should('have.attr', 'aria-expanded', 'false');
      cy.get('@popovercontainer').should('not.match', POPOVER_OPEN_SELECTOR);
    });

    it('should open the listbox and select the last option with the up arrow', () => {
      cy.get('@input').focus().type('{uparrow}');

      cy.get('@autocomplete').should('have.attr', 'open');
      cy.get('@input').should('have.attr', 'aria-expanded', 'true');
      cy.get('@popovercontainer').should('match', POPOVER_OPEN_SELECTOR);
      cy.get('@listbox')
        .find('post-listbox-option[value="Sweden"]')
        .should($option => expect($option).to.have.attr('highlighted'))
        .invoke('attr', 'id')
        .then(id => cy.get('@input').should('have.attr', 'aria-activedescendant', id));

      cy.get('@input').type('{uparrow}');
      cy.get('@listbox')
        .find('post-listbox-option[value="Belgium"]')
        .should('have.attr', 'highlighted');
      cy.get('@input').type('{enter}').should('have.value', 'Belgium');
    });

    it('should clear the active descendant when hiding an already closed listbox', () => {
      cy.get('@input').focus().type('{home}');
      cy.get('@input').should('have.attr', 'aria-activedescendant');
      cy.get('@input').type('{esc}');
      cy.get('@input').should('not.have.attr', 'aria-activedescendant');

      cy.get('@input').type('{end}');
      cy.get('@input').should('have.attr', 'aria-activedescendant');
      cy.get('@input').blur();
      cy.get('@input').should('not.have.attr', 'aria-activedescendant');
    });

    it('should scroll the active option into view after opening in a short viewport', () => {
      cy.viewport(640, 300);
      cy.get('@input').focus().type('{uparrow}');

      cy.get('@listbox')
        .find('post-listbox-option[value="Sweden"]')
        .should($option => expect($option).to.have.attr('highlighted'))
        .then($option => {
          cy.get('@popovercontainer')
            .shadow()
            .find('[part="post-popovercontainer-content"]')
            .should($content => {
              const optionRect = $option[0].getBoundingClientRect();
              const contentRect = $content[0].getBoundingClientRect();
              expect(optionRect.top).to.be.at.least(contentRect.top);
              expect(optionRect.bottom).to.be.at.most(contentRect.bottom);
            });
        });
    });

    it('should select the last option when pressing enter after opening with the up arrow', () => {
      cy.get('@input').focus().type('{uparrow}{enter}').should('have.value', 'Sweden');
    });

    it('should restore the selected value on blur', () => {
      cy.get('@input').type('po');
      cy.wait(DEBOUNCE_TIMEOUT);
      cy.get('@input').type('{downarrow}{enter}');
      cy.get('@input').clear().type('temporary');
      cy.wait(DEBOUNCE_TIMEOUT);
      cy.get('@input').blur();

      cy.get('@input').should('have.value', 'Portugal');
      cy.get('@autocomplete').should('not.have.attr', 'open');
      cy.get('@popovercontainer').should('not.match', POPOVER_OPEN_SELECTOR);
    });

    it('should clear the selected value when clicking the clear button', () => {
      cy.get('@input').type('po');
      cy.wait(DEBOUNCE_TIMEOUT);
      cy.get('@listbox').find('post-listbox-option[value="Portugal"]').click();

      cy.get('@autocomplete').shadow().find('.autocomplete-clear').click();

      cy.get('@input').should('have.value', '');
      cy.get('@listbox')
        .find('post-listbox-option[value="Portugal"]')
        .should('not.have.attr', 'selected');
      cy.get('@autocomplete').should('not.have.attr', 'open');
      cy.get('@popovercontainer').should('not.match', POPOVER_OPEN_SELECTOR);
    });

    it('should close the listbox when pressing escape', () => {
      cy.get('@input').click();
      cy.get('@autocomplete').should('have.attr', 'open');

      cy.get('@input').type('{esc}');

      cy.get('@autocomplete').should('not.have.attr', 'open');
      cy.get('@input').should('have.attr', 'aria-expanded', 'false');
      cy.get('@popovercontainer').should('not.match', POPOVER_OPEN_SELECTOR);
    });

    it('should match the input width when opened and resized', () => {
      cy.get('@input').invoke('css', 'width', '320px').click();
      cy.get('@input').then($input => {
        cy.get('@popovercontainer')
          .shadow()
          .find('[part="post-popovercontainer-content"]')
          .as('content')
          .should($content => {
            expect($content[0].getBoundingClientRect().width).to.be.closeTo(
              $input[0].getBoundingClientRect().width,
              1,
            );
          });

        cy.wrap($input).invoke('css', 'width', '240px');
        cy.get('@content').should($content => {
          expect($content[0].getBoundingClientRect().width).to.be.closeTo(
            $input[0].getBoundingClientRect().width,
            1,
          );
        });
      });
    });

    it('should match an input that spans the viewport', () => {
      cy.viewport(320, 480);
      cy.get('@input').invoke(
        'attr',
        'style',
        'position: fixed; top: 200px; left: 0; width: 100%; box-sizing: border-box',
      );
      cy.get('@input').click();
      cy.get('@input').then($input => {
        cy.get('@popovercontainer')
          .shadow()
          .find('[part="post-popovercontainer-content"]')
          .should($content => {
            const rect = $content[0].getBoundingClientRect();
            expect(rect.width).to.be.closeTo($input[0].getBoundingClientRect().width, 1);
            expect(rect.left).to.be.at.least(-1);
            expect(rect.right).to.be.at.most(321);
          });
      });
    });

    [8, 180].forEach(top => {
      it(`should scroll all options into view near viewport position ${top}`, () => {
        cy.viewport(320, 240);
        cy.get('@autocomplete').invoke(
          'attr',
          'style',
          `position: fixed; top: ${top}px; left: 16px; width: 200px`,
        );
        cy.get('@input').click();
        cy.get('@popovercontainer')
          .shadow()
          .find('[part="post-popovercontainer-content"]')
          .as('content')
          .should($content => {
            expect($content[0].scrollHeight).to.be.greaterThan($content[0].clientHeight);
          })
          .scrollTo('bottom', { ensureScrollable: true });

        cy.get('@content').then($content => {
          cy.get('@listbox')
            .find('post-listbox-option')
            .last()
            .should($option => {
              expect($option[0].getBoundingClientRect().bottom).to.be.at.most(
                $content[0].getBoundingClientRect().bottom + 1,
              );
            });
        });
      });
    });
  });

  describe('detached listbox', () => {
    beforeEach(() => {
      cy.visit(FIXTURE_PATH);
      cy.get('post-autocomplete#autocomplete-detached[data-hydrated]').as('autocomplete');
      cy.get('#detached-input').as('input');
      cy.get('post-listbox#detached-listbox[data-hydrated]').as('listbox');
      cy.get('@listbox').find('post-popovercontainer').as('popovercontainer');
    });

    it('should connect to an detached listbox via the listbox property', () => {
      cy.get('@input').should('have.attr', 'aria-controls', 'detached-listbox');
      cy.get('@input').type('fra');
      cy.wait(DEBOUNCE_TIMEOUT);

      cy.get('@autocomplete').should('have.attr', 'open');
      cy.get('@popovercontainer').should('match', POPOVER_OPEN_SELECTOR);
      cy.get('@listbox')
        .find('post-listbox-option[value="France"]')
        .should('not.have.attr', 'hidden');
      cy.get('@listbox')
        .find('post-listbox-option[value="Portugal"]')
        .should('have.attr', 'hidden');

      cy.get('@listbox').find('post-listbox-option[value="France"]').click();

      cy.get('@input').should('have.value', 'France');
      cy.get('@autocomplete').should('not.have.attr', 'open');
      cy.get('@popovercontainer').should('not.match', POPOVER_OPEN_SELECTOR);
    });

    it('should match the detached input width', () => {
      cy.get('@input').invoke('css', 'width', '280px').click();
      cy.get('@input').then($input => {
        cy.get('@popovercontainer')
          .shadow()
          .find('[part="post-popovercontainer-content"]')
          .should($content => {
            expect($content[0].getBoundingClientRect().width).to.be.closeTo(
              $input[0].getBoundingClientRect().width,
              1,
            );
          });
      });
    });
  });

  describe('filter threshold', () => {
    beforeEach(() => {
      cy.visit(FIXTURE_PATH);
      cy.get('post-autocomplete#autocomplete-nested[data-hydrated]').as('autocomplete');
      cy.get('#nested-input').as('input');
      cy.get('@autocomplete').find('post-listbox[data-hydrated]').as('listbox');
      cy.get('@autocomplete').invoke('attr', 'filter-threshold', '3');
    });

    it('should not filter before the threshold is reached', () => {
      cy.get('@input').type('it');
      cy.wait(DEBOUNCE_TIMEOUT);

      cy.get('@listbox')
        .find('post-listbox-option')
        .each($option => cy.wrap($option).should('not.have.attr', 'hidden'));
    });

    it('should filter once the threshold is reached', () => {
      cy.get('@input').type('ita');
      cy.wait(DEBOUNCE_TIMEOUT);

      cy.get('@autocomplete').should('have.attr', 'open');
      cy.get('@listbox')
        .find('post-listbox-option[value="Italy"]')
        .should('not.have.attr', 'hidden');
      cy.get('@listbox').find('post-listbox-option[value="Austria"]').should('have.attr', 'hidden');
    });
  });

  describe('cancelable filtering event', () => {
    beforeEach(() => {
      cy.visit(FIXTURE_PATH);
      cy.document().then(document => {
        const output = document.createElement('output');
        output.id = 'cancel-event-value';
        document.body.append(output);

        const autocomplete: HTMLPostAutocompleteElement = document.querySelector(
          'post-autocomplete#autocomplete-nested',
        );

        autocomplete.addEventListener('postFilteringEvent', event => {
          output.textContent = event.detail;
          event.preventDefault();
        });
      });

      cy.get('post-autocomplete#autocomplete-nested[data-hydrated]').as('autocomplete');
      cy.get('#nested-input').as('input');
      cy.get('@autocomplete').find('post-listbox[data-hydrated]').as('listbox');
      cy.get('#cancel-event-value').as('eventValue');
    });

    it('should allow consumers to prevent the default filtering behavior', () => {
      cy.get('@input').type('er');
      cy.wait(DEBOUNCE_TIMEOUT);

      cy.get('@eventValue').should('have.text', 'er');
      cy.get('@listbox')
        .find('post-listbox-option')
        .each($option => cy.wrap($option).should('not.have.attr', 'hidden'));
    });
  });

  describe('announcements', () => {
    beforeEach(() => {
      cy.visit(FIXTURE_PATH);
      cy.get('post-autocomplete#autocomplete-nested[data-hydrated]').as('autocomplete');
      cy.get('@autocomplete').find('input').as('input');
      cy.get('@autocomplete').shadow().find('output').as('output');
    });

    it('should render an output element in the shadow dom', () => {
      cy.get('@output').should('exist');
    });

    it('should announce the total count when the listbox opens', () => {
      cy.get('@input').click();

      cy.get('@output').should('have.text', '10 suggestions available');
    });

    it('should announce the filtered count after typing', () => {
      cy.get('@input').type('por');
      cy.wait(DEBOUNCE_TIMEOUT);

      cy.get('@output').should('have.text', '1 suggestions available');
    });

    it('should announce zero when no options match', () => {
      cy.get('@input').type('zzz');
      cy.wait(DEBOUNCE_TIMEOUT);

      cy.get('@output').should('have.text', '0 suggestions available');
    });
  });

  describe('Accessibility', () => {
    beforeEach(() => {
      cy.visit(FIXTURE_PATH);
      cy.injectAxe();
    });

    it('Has no detectable a11y violations on load', () => {
      cy.checkA11y('body', undefined, violations => {
        expect(violations).to.have.length(0);
      });
    });
  });
});
