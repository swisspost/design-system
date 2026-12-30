import 'cypress-real-events';
import {
  DATE_FORMAT_RANGE_SEPARATOR,
  DATE_FORMAT_STRING_OPTIONS,
} from '../../src/components/post-date-picker/constants';
import { UNICODE_BIDI } from '../../src/utils/locales';
import { LOCALES_MAP } from './helper/date-picker';
import { POPOVER_OPEN_SELECTOR } from './helper/popovercontainer';

const DATEPICKER_ID = 'eb77cd02-48b2-42e1-a3e4-cd8a973d431e';

const LABEL_PROPERTIES = [
  'text-next-month',
  'text-next-year',
  'text-next-decade',
  'text-previous-month',
  'text-previous-year',
  'text-previous-decade',
  'text-switch-year',
  'text-toggle-calendar',
];

describe('date-picker', { includeShadowDom: true }, () => {
  describe('default', () => {
    beforeEach(() => {
      cy.getComponent('date-picker', DATEPICKER_ID);
      cy.get('@date-picker').find('input').as('input');
      cy.get('@date-picker').shadow().find('button[aria-haspopup="true"]').as('toggle');
      cy.get('@date-picker').shadow().find('.air-datepicker-nav').as('navigation');
      cy.get('@date-picker').shadow().find('.datepicker-container').as('container');
    });

    it('should render', () => {
      cy.get('@date-picker').should('exist');
      cy.get('@input').should('exist');
    });

    describe('attributes & properties', () => {
      it('should have correct ARIA roles and labels', () => {
        cy.get('@toggle').click();

        cy.get('@container').find('[role="grid"]').should('exist');

        cy.get('@container')
          .find('.air-datepicker-nav--title button .visually-hidden')
          .should('have.text', ', Switch to year view');

        cy.get('@container')
          .find('[data-action="next"] button')
          .should('have.attr', 'aria-label', 'Next month');

        cy.get('@container')
          .find('[data-action="prev"] button')
          .should('have.attr', 'aria-label', 'Previous month');

        cy.get('@container')
          .find('.air-datepicker-cell')
          .first()
          .should('have.attr', 'role', 'gridcell');
      });

      LABEL_PROPERTIES.forEach(label => {
        it('should break if missing ' + label, () => {
          cy.window().then(win => {
            cy.spy(win.console, 'error').as('consoleError');
          });
          cy.get('@date-picker').invoke('attr', label, null);
          cy.get('@consoleError').should('be.called');
        });
      });
    });

    describe('popover behavior', () => {
      it('should open calendar popover on button click', () => {
        cy.get(POPOVER_OPEN_SELECTOR).should('not.exist');
        cy.get('@toggle').click();
        cy.get(POPOVER_OPEN_SELECTOR).should('exist');
      });

      it('should have correct order in navigation', () => {
        cy.get('@toggle').click();
        cy.get(POPOVER_OPEN_SELECTOR).should('exist');

        cy.get('@navigation')
          .find('div:first-child')
          .should('have.class', 'air-datepicker-nav--title');
        cy.get('@navigation').find('div:nth-child(2)').should('have.attr', 'data-action', 'prev');
        cy.get('@navigation').find('div:nth-child(3)').should('have.attr', 'data-action', 'next');
      });

      it('should open year view when clicking on title', () => {
        cy.get('@toggle').click();
        cy.get(POPOVER_OPEN_SELECTOR).should('exist');

        cy.get('@navigation').find('.air-datepicker-nav--title button').click();

        cy.get('@date-picker')
          .find('.air-datepicker-body.-years-')
          .should('exist')
          .should('not.have.class', '-hidden-');

        cy.get('@date-picker').find('.air-datepicker-body.-days-').should('have.class', '-hidden-');
      });

      it('should display the year view in complete rows of four', () => {
        cy.get('@toggle').click();
        cy.get(POPOVER_OPEN_SELECTOR).should('exist');

        cy.get('@navigation').find('.air-datepicker-nav--title button').click();

        // Every row is filled with exactly four year cells (no partial/orphan row).
        cy.get('@date-picker')
          .find('.air-datepicker-body.-years- .air-datepicker-body--cells.-years- .a11y-row')
          .each($row => {
            expect($row.find('.air-datepicker-cell.-year-').length).to.equal(4);
          });

        // The first year of the decade starts in the second column, after the hidden previous-decade year.
        cy.get('@date-picker')
          .find('.air-datepicker-body.-years- .a11y-row')
          .first()
          .find('.air-datepicker-cell.-year-')
          .then($cells => {
            expect($cells.eq(0)).to.have.class('-other-decade-');
            expect($cells.eq(1)).not.to.have.class('-other-decade-');
            expect(Number($cells.eq(1).attr('data-year')) % 10).to.equal(0);
          });

        cy.get('@date-picker')
          .find('.air-datepicker-body.-years- .air-datepicker-cell.-year-.-other-decade-')
          .should('have.length.greaterThan', 0)
          .each($cell => {
            expect($cell.css('visibility')).to.equal('hidden');
          });
      });

      it('should not focus a hidden adjacent-decade year', () => {
        cy.get('@input').then($input => {
          ($input[0] as HTMLInputElement).value = '2030-06-15';
        });

        cy.get('@toggle').click();
        cy.get(POPOVER_OPEN_SELECTOR).should('exist');
        cy.get('@navigation').find('.air-datepicker-nav--title button').click();

        // In the 2020s, the selected year 2030 is rendered as a hidden adjacent-decade cell
        cy.get('@navigation').find('[data-action="prev"] button').click();

        cy.get('@date-picker')
          .find('.air-datepicker-cell.-year-[tabindex="0"]')
          .should('not.have.class', '-other-decade-')
          .and('be.visible');
      });

      it('should return focus to the input on Escape', () => {
        cy.get('@toggle').click();

        cy.get('@container')
          .find('.air-datepicker-cell.-day-:not(.-other-month-)')
          .first()
          .focus()
          .trigger('keydown', { key: 'Escape' });

        cy.focused().should('have.prop', 'tagName', 'INPUT');
      });

      it('should move focus to a nav button tabbing forward from the active grid cell, and back on shift+tab', () => {
        cy.get('@toggle').click();
        cy.get(POPOVER_OPEN_SELECTOR).should('exist');

        cy.focused().should('have.attr', 'role', 'gridcell');
        cy.focused().trigger('keydown', { key: 'Tab' });
        cy.focused().should('match', '[data-action] button, .air-datepicker-nav--title button');

        cy.focused().trigger('keydown', { key: 'Tab', shiftKey: true });
        cy.focused().should('have.attr', 'role', 'gridcell');
      });

      it('should keep focus trapped in the popover container after clicking a navigation button with the mouse', () => {
        cy.get('@toggle').click();
        cy.get(POPOVER_OPEN_SELECTOR).should('exist');

        cy.get('@container').find('[data-action="next"] button').click();
        cy.focused().trigger('keydown', { key: 'Tab' });

        cy.focused().should($el => {
          const el = $el[0];
          const isTrapped =
            el.matches('[data-action] button, .air-datepicker-nav--title button') ||
            el.getAttribute('role') === 'gridcell';
          expect(isTrapped).to.equal(true);
        });
      });
    });

    describe('input focus behavior', () => {
      it('should place the cursor at the start of the input when focused via keyboard navigation', () => {
        cy.get('@input').focus();

        cy.get('@input').should($input => {
          const input = $input[0] as HTMLInputElement;
          expect(input.selectionStart).to.equal(0);
          expect(input.selectionEnd).to.equal(0);
        });
      });
    });
  });

  describe('with a value', () => {
    const TOGGLE_SELECTOR = 'button[aria-haspopup="true"]';

    // Whether a focus call lands depends on timing, so check that the toggle is never focused at all
    const expectToggleNotFocused = () => {
      cy.get<sinon.SinonSpy>('@focus').then(focusSpy => {
        const toggleFocusCalls = focusSpy
          .getCalls()
          .filter(call => (call.thisValue as HTMLElement).matches(TOGGLE_SELECTOR));
        expect(toggleFocusCalls).to.have.length(0);
      });
    };

    beforeEach(() => {
      cy.visit(`/iframe.html?id=${DATEPICKER_ID}--default&args=value:2026-03-10`, {
        onBeforeLoad(win) {
          cy.spy(win.HTMLElement.prototype, 'focus').as('focus');
        },
      });
      cy.get('post-date-picker[data-hydrated]', { timeout: 30000 }).as('date-picker');
      cy.get('@date-picker').find('input').as('input');
      cy.get('@date-picker').shadow().find(TOGGLE_SELECTOR).as('toggle');
      cy.get('@date-picker')
        .find('.air-datepicker-cell.-selected-')
        .should('have.attr', 'data-iso-date', '2026-03-10');

      // Let the picker finish reacting to its initial value
      cy.wait(500);
    });

    it('should not move focus when the page loads with a value', () => {
      cy.get('@date-picker')
        .find('.air-datepicker-cell.-selected-')
        .should('have.attr', 'aria-selected', 'true');

      expectToggleNotFocused();
    });

    it('should not move focus when the value is set programmatically', () => {
      cy.get<sinon.SinonSpy>('@focus').invoke('resetHistory');

      cy.get('@date-picker').then($datePicker => {
        const doc = $datePicker[0].ownerDocument;
        const heading = doc.createElement('h2');
        heading.id = 'step-heading';
        heading.tabIndex = -1;
        heading.textContent = 'Step 2';
        doc.body.prepend(heading);
        heading.focus();

        $datePicker[0].querySelector('input').value = '2026-04-15';
      });

      cy.get('@date-picker')
        .find('.air-datepicker-cell.-selected-')
        .should('have.attr', 'data-iso-date', '2026-04-15')
        .and('have.attr', 'aria-selected', 'true');

      cy.wait(500);
      expectToggleNotFocused();
      cy.focused().should('have.id', 'step-heading');
    });

    it('should move focus to the calendar toggle after the user selects a date', () => {
      cy.get('@toggle').click();
      cy.get(POPOVER_OPEN_SELECTOR).should('exist');
      cy.get('@date-picker').find('.air-datepicker-cell[data-iso-date="2026-03-20"]').click();

      cy.get('@input').should('have.value', '2026-03-20');
      cy.focused().should('match', TOGGLE_SELECTOR);
    });
  });

  describe('typed dates', () => {
    const addDatePicker = (attributes: Record<string, string> = {}) => {
      cy.getComponent('date-picker', DATEPICKER_ID);

      cy.get('@date-picker').then($datePicker => {
        const doc = $datePicker[0].ownerDocument;
        const input = doc.createElement('input');
        const datePicker = doc.createElement('post-date-picker');
        datePicker.setAttribute('locale', 'de-CH');
        LABEL_PROPERTIES.forEach(label => datePicker.setAttribute(label, label));
        Object.entries(attributes).forEach(([name, value]) => datePicker.setAttribute(name, value));

        // Listen before the date picker loads, like Angular's ngModel does
        const onInput = cy.stub().as('onInput');
        input.addEventListener('input', () => onInput(input.value));

        datePicker.append(input);
        $datePicker[0].replaceWith(datePicker);
      });

      cy.get('post-date-picker[data-hydrated]').as('date-picker');
      cy.get('@date-picker').find('input[inputmode="numeric"]').as('input');
    };

    const setProperty = (name: 'min' | 'max', value: string) => {
      cy.get('@date-picker').invoke('attr', name, value);
    };

    const typeDate = (digits: string) => {
      // The cursor is moved to the start of the input one frame after it receives focus
      cy.get('@input').focus().wait(100);
      cy.realType(digits);
    };

    // The field and the listener must always have the same value (an array in range mode)
    const expectValue = (value: string | string[]) => {
      cy.get<HTMLInputElement>('@input').should($input => {
        expect($input[0].value).to.deep.equal(value);
      });
      cy.get<sinon.SinonStub>('@onInput').should(onInput => {
        expect(onInput.lastCall.args[0]).to.deep.equal(value);
      });
    };

    it('should accept an existing date', () => {
      addDatePicker();
      typeDate('29022024');
      expectValue('2024-02-29');
    });

    it('should not accept an impossible date', () => {
      addDatePicker();
      typeDate('31022026');
      expectValue('');
    });

    it('should keep the value in sync when typing over an existing date', () => {
      addDatePicker();
      typeDate('12122025');
      expectValue('2025-12-12');

      cy.get('@input').blur();
      typeDate('12122026');
      expectValue('2026-12-12');
    });

    it('should not accept a date after "max", when "max" is set later', () => {
      addDatePicker();
      setProperty('max', '2026-12-31');
      typeDate('12122027');
      expectValue('');
    });

    it('should not accept a date before "min", when "min" is set later', () => {
      addDatePicker();
      setProperty('min', '2026-01-01');
      typeDate('12122025');
      expectValue('');
    });

    it('should keep a date entered before "max" was set', () => {
      addDatePicker();
      typeDate('12122027');
      setProperty('max', '2026-12-31');
      cy.get('@input').blur();
      expectValue('2027-12-12');
    });

    it('should stay empty when an impossible date is set from code', () => {
      addDatePicker();
      cy.get('@input').then($input => {
        ($input[0] as HTMLInputElement).value = '2026-02-31';
      });
      cy.get('@input').should('have.value', '');
    });

    it('should not accept a date after "max", when "max" is set from the start', () => {
      addDatePicker({ max: '2026-12-31' });
      typeDate('12122027');
      expectValue('');
    });

    it('should keep a date after "max" when it is set from code', () => {
      addDatePicker({ max: '2026-12-31' });
      cy.get('@input').then($input => {
        ($input[0] as HTMLInputElement).value = '2027-05-05';
      });
      cy.get('@input').should('have.value', '2027-05-05');
    });

    it('should accept a new date when a date on the way is outside of "min" and "max"', () => {
      addDatePicker({ min: '2026-01-01', max: '2026-12-20' });
      typeDate('12122026');
      cy.get('@input').blur();
      // The first digit gives 22.12.2026
      typeDate('25102026');
      expectValue('2026-10-25');
    });

    it('should accept a new date when a date on the way does not exist', () => {
      addDatePicker();
      typeDate('30042026');
      cy.get('@input').blur();
      // The second digit gives 31.04.2026
      typeDate('31052026');
      expectValue('2026-05-31');
    });

    it('should let the user correct a date after "max"', () => {
      addDatePicker({ max: '2026-12-31' });
      cy.get('@input').then($input => {
        ($input[0] as HTMLInputElement).value = '2027-05-05';
      });
      typeDate('10112026');
      expectValue('2026-11-10');
    });

    it('should clear a date outside of "min" and "max" when the field loses focus', () => {
      addDatePicker({ min: '2026-01-01', max: '2026-12-20' });
      typeDate('12122026');
      cy.get('@input').blur();
      typeDate('2');
      cy.get('@input').blur();
      expectValue('');
    });

    it('should not accept an end date after "max" in a range', () => {
      addDatePicker({ max: '2026-12-31', range: '' });
      typeDate('1012202612122027');
      expectValue(['2026-12-10']);
    });

    it('should not accept an end date after "max" that is equal to the start date', () => {
      addDatePicker({ range: '' });
      typeDate('12122027');
      setProperty('max', '2026-12-31');
      cy.realType('12122027');
      expectValue(['2027-12-12']);
    });

    it('should keep a start date after "max" when the dates are in the wrong order', () => {
      addDatePicker({ range: '' });
      typeDate('12122027');
      setProperty('max', '2026-12-31');
      cy.realType('10122026');
      cy.get('@input').blur();
      expectValue(['2026-12-10', '2027-12-12']);
    });
  });

  describe('inline with a value', () => {
    const CELL_SELECTOR = '.air-datepicker-cell';

    beforeEach(() => {
      cy.visit(`/iframe.html?id=${DATEPICKER_ID}--inline&args=value:2026-03-10`, {
        onBeforeLoad(win) {
          cy.spy(win.HTMLElement.prototype, 'focus').as('focus');
        },
      });
      cy.get('post-date-picker[data-hydrated]', { timeout: 30000 }).as('date-picker');
      cy.get('@date-picker')
        .find('.air-datepicker-cell.-selected-')
        .should('have.attr', 'data-iso-date', '2026-03-10');

      // Let the picker finish reacting to its initial value
      cy.wait(500);
    });

    it('should not move focus into the grid when the value is set from code in another month', () => {
      cy.get<sinon.SinonSpy>('@focus').invoke('resetHistory');

      cy.get('@date-picker').then($datePicker => {
        const doc = $datePicker[0].ownerDocument;
        const heading = doc.createElement('h2');
        heading.id = 'step-heading';
        heading.tabIndex = -1;
        heading.textContent = 'Step 2';
        doc.body.prepend(heading);
        heading.focus();

        // April is not the month shown for the initial value, so the grid is redrawn
        $datePicker[0].querySelector('input').value = '2026-04-15';
      });

      cy.get('@date-picker')
        .find('.air-datepicker-cell.-selected-')
        .should('have.attr', 'data-iso-date', '2026-04-15')
        .and('have.attr', 'aria-selected', 'true');

      // Whether a focus call lands depends on timing, so check that no cell is ever focused
      cy.wait(500);
      cy.get<sinon.SinonSpy>('@focus').then(focusSpy => {
        const cellFocusCalls = focusSpy
          .getCalls()
          .filter(call => (call.thisValue as HTMLElement).matches(CELL_SELECTOR));
        expect(cellFocusCalls).to.have.length(0);
      });
      cy.focused().should('have.id', 'step-heading');
    });
  });

  describe('i18n', () => {
    const START_DAY = 1;
    const END_DAY = 10;

    const s = new Date();
    const e = new Date();
    const ltrSeparator = DATE_FORMAT_RANGE_SEPARATOR;
    const rtlSeparator = `${UNICODE_BIDI.rtl}${DATE_FORMAT_RANGE_SEPARATOR}${UNICODE_BIDI.pop}`;

    s.setDate(START_DAY);
    e.setDate(END_DAY);

    beforeEach(() => {
      cy.visit(`/iframe.html?id=${DATEPICKER_ID}--default&args=floatingLabel:false`);
      cy.get('post-date-picker[data-hydrated]', { timeout: 30000 }).as('date-picker');
      cy.get('@date-picker').find('input').as('input');
      cy.get('@date-picker').shadow().find('button[aria-haspopup="true"]').as('toggle');
      cy.get('@date-picker').shadow().find('.datepicker-container').as('container');
    });

    it('should apply correct mask & date format based on the "locale" property', () => {
      cy.get('@date-picker').invoke('attr', 'locale', 'ar');
      cy.get('@date-picker').shadow().find('[dir]').should('have.attr', 'dir', 'rtl');
      cy.get('@date-picker').invoke('attr', 'locale', 'de');
      cy.get('@date-picker').shadow().find('[dir]').should('have.attr', 'dir', 'ltr');
      cy.get('@date-picker').invoke('attr', 'locale', 'ar');
      cy.get('@date-picker').shadow().find('[dir]').should('have.attr', 'dir', 'rtl');
    });

    LOCALES_MAP.forEach(i18n => {
      function haveDisplayValue(expected: string) {
        return ($el: JQuery<HTMLElement>) => {
          const nativeValue = Object.getOwnPropertyDescriptor(
            HTMLInputElement.prototype,
            'value',
          )!.get!.call($el[0]);
          expect(nativeValue).to.equal(expected);
        };
      }

      describe(`Locales: ${i18n.locales.join(', ')}`, () => {
        it('should apply correct mask & date format based on the "locale" property', () => {
          const expectedStartDate = s.toLocaleDateString(i18n.locale, DATE_FORMAT_STRING_OPTIONS);
          const expectedEndDate = e.toLocaleDateString(i18n.locale, DATE_FORMAT_STRING_OPTIONS);
          const separator = i18n.dir === 'rtl' ? rtlSeparator : ltrSeparator;

          cy.get('@date-picker').invoke('attr', 'locale', i18n.locale);
          cy.get('@input').should(haveDisplayValue(i18n.mask));

          cy.get('@toggle').click();
          cy.get(POPOVER_OPEN_SELECTOR).should('exist');
          cy.get('@container').find(`[data-date="${START_DAY}"]`).first().click();
          cy.get('@input').should(haveDisplayValue(expectedStartDate));

          cy.get('@date-picker').invoke('attr', 'range', true);
          cy.get('@toggle').click();
          cy.get(POPOVER_OPEN_SELECTOR).should('exist');
          cy.get('@container').find(`[data-date="${END_DAY}"]`).first().click();

          cy.get('@input').should(
            haveDisplayValue(`${expectedStartDate}${separator}${expectedEndDate}`),
          );
        });
      });
    });
  });

  describe('inline', () => {
    beforeEach(() => {
      cy.getComponent('date-picker', DATEPICKER_ID, 'inline');
      cy.get('@date-picker').shadow().find('.datepicker-container').as('container');
    });

    it('should render', () => {
      cy.get('@date-picker').should('exist');
      cy.get('@container').should('exist');
    });
  });

  describe('inline range', () => {
    beforeEach(() => {
      cy.getComponent('date-picker', DATEPICKER_ID, 'inline-range');
    });

    it('should render', () => {
      cy.get('@date-picker').should('exist');
    });
  });

  describe('range', () => {
    beforeEach(() => {
      cy.getComponent('date-picker', DATEPICKER_ID, 'range');
    });

    it('should render', () => {
      cy.get('@date-picker').should('exist');
    });
  });
});
