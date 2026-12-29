import {
  createNativeValueProxy,
  getNativeValue,
  setNativeValue,
} from '@/components/post-date-picker/native-input-value';
import {
  BUDDHIST_CALENDAR_LOCALES,
  BUDDHIST_CALENDAR_YEAR_OFFSET,
  DateValue,
  FALLBACK_LANGUAGE_CODE,
  getFocusableChildren,
  getLocaleTextDirection,
  IsoDate,
  isValidLocale,
  Required,
  Type,
  UNICODE_BIDI,
} from '@/utils';
import { version } from '@root/package.json';
import { Build, Component, Element, h, Host, Method, Prop, State, Watch } from '@stencil/core';
import AirDatepicker, { AirDatepickerOptions, AirDatepickerViews } from 'air-datepicker';
import {
  Maskito,
  maskitoTransform,
  type MaskitoOptions,
  type MaskitoPostprocessor,
  type MaskitoPreprocessor,
} from '@maskito/core';
import {
  maskitoDate,
  maskitoDateRange,
  maskitoWithPlaceholder,
  type MaskitoDateMode,
} from '@maskito/kit';
import { mergeRenderCellResults, renderCellAccessibility } from './accessibility-utils';
import { airDatepickerLocales } from './air-locales';
import { DATE_FORMAT_RANGE_SEPARATOR } from './constants';
import {
  dateToIso,
  dateToString,
  getDateFormat,
  getMonthRowCount,
  isoToDate,
  isValidDate,
  stringToDate,
} from './date-utils';

/**
 * @slot - Slot for placing the native date `<input>` element.
 */
@Component({
  tag: 'post-date-picker',
  styleUrl: 'post-date-picker.scss',
  shadow: true,
})
export class PostDatePicker {
  @Element() host: HTMLPostDatePickerElement;

  /**
   * The date pickers locale (e.g. "it", "it-CH", etc.), which specifies the date format and language.
   * <span class="inline-notification inline-notification-info">If not set, it defaults to either the closest ancestor with a `lang` attribute (e.g. \<html lang="de"\>), or falls back to English.</span>
   */
  @Prop() locale?: string = this.systemLocale;
  @Watch('locale')
  validateLocale() {
    if (!isValidLocale(this.locale)) {
      console.error(
        'The prop `locale` of the `post-date-picker` component must be a valid localeCode (e.g. `en`, `en-GB`, etc.), based on <a href="https://www.rfc-editor.org/info/bcp47">BCP 47 (RFC 5646)</a> standard.',
      );
    }
  }
  @Watch('locale')
  async updateLocale() {
    const locale = await this.airLocale();
    this.dpInstance?.update({
      locale: locale,
      dateFormat: locale.dateFormat,
      firstDay: locale.firstDay,
    });

    this.updateMask();
  }

  /**
   * Whether the date picker expects a range selection or a single date selection.
   *
   */
  @Prop() range?: boolean = false;
  @Watch('range')
  updateRange() {
    this.dpInstance?.update({ range: this.range });
    this.updateMask();

    if (this.range && this.dpInstance?.selectedDates.length > 0) {
      const startDate = this.dpInstance.selectedDates[0];
      this.dpInstance.clear();
      this.dpInstance.selectDate(startDate);
    } else {
      this.syncInputToDp();
    }
  }

  /**
   * Minimum possible date to select. Must be a valid date in ISO 8601 format (YYYY-MM-DD).
   */
  @Prop()
  @DateValue()
  @IsoDate()
  min?: string;
  @Watch('min')
  updateMin() {
    this.dpInstance?.update({ minDate: this.min ? isoToDate(this.min) : false });
    this.updateMask(true);
  }

  /**
   * Maximum possible date to select. Must be a valid date in ISO 8601 format (YYYY-MM-DD).
   */
  @Prop()
  @DateValue()
  @IsoDate()
  max?: string;
  @Watch('max')
  updateMax() {
    this.dpInstance?.update({ maxDate: this.max ? isoToDate(this.max) : false });
    this.updateMask(true);
  }

  /**
   * A callback to customize individual calendar cells, e.g. to disable specific dates or add CSS classes.
   */
  @Prop() cellConfig?: (
    date: Date,
    cellType: 'day' | 'month' | 'year',
  ) => { disabled?: boolean; classes?: string } | void;

  /**
   * Whether the calendar is inline in the page (not showing in a popover when input clicked).
   */
  @Prop() inline = false;
  @Watch('inline')
  validateInline() {
    if (!this.dpInput) {
      console.error('The date picker must contain one input element');
    }
  }

  /**
   * Label for "Next month" button.
   */
  @Prop({ reflect: true })
  @Required()
  @Type('string')
  textNextMonth!: string;

  /**
   * Label for "Next year" button.
   */
  @Prop({ reflect: true })
  @Required()
  @Type('string')
  textNextYear!: string;

  /**
   * Label for "Next decade" button.
   */
  @Prop({ reflect: true })
  @Required()
  @Type('string')
  textNextDecade!: string;

  /**
   * Label for "Previous month" button.
   */
  @Prop({ reflect: true })
  @Required()
  @Type('string')
  textPreviousMonth!: string;

  /**
   * Label for "Previous year" button.
   */
  @Prop({ reflect: true })
  @Required()
  @Type('string')
  textPreviousYear!: string;

  /**
   * Label for "Previous decade" button.
   */
  @Prop({ reflect: true })
  @Required()
  @Type('string')
  textPreviousDecade!: string;

  /**
   * Label for the "Switch to year view" title button.
   */
  @Prop({ reflect: true })
  @Required()
  @Type('string')
  textSwitchYear!: string;

  /**
   * Label for the toggle button that opens the calendar.
   * It is only needed when the calendar is not inline.
   */
  @Prop()
  @Required({ when: 'inline', truthy: false })
  @Type('string')
  textToggleCalendar?: string;

  @State() inputDisabled = false;

  @State() calendarReady = false;
  @State() skeletonRows = 5;
  // The calendar itself is browser only (see componentDidLoad), the server only uses the dates to size the skeleton
  /* eslint-disable no-restricted-syntax */
  @State() today = new Date();
  @State() startDate = new Date();
  /* eslint-enable no-restricted-syntax */

  /**
   * Displays the popover calendar, focusing the first calendar item.
   */
  @Method()
  async show() {
    if (this.popoverRef) {
      this.dpInstance?.setCurrentView('days');
      await this.popoverRef.show(this.dpInput);
      this.enhanceAccessibility();
      this.host.shadowRoot.removeEventListener('keydown', this.handleTab, true); // remove before adding
      this.host.shadowRoot.addEventListener('keydown', this.handleTab, true);
    } else {
      console.error('show: popoverRef is null or undefined');
    }
  }

  /**
   * Hides the popover calendar.
   */
  @Method()
  async hide() {
    if (this.popoverRef) {
      await this.popoverRef.hide();
    } else {
      console.error('hide: popoverRef is null or undefined');
    }
  }

  private static readonly FLYOUT_OFFSET: number = 4;

  // Cells per row for each view
  private static readonly COLUMNS_BY_VIEW: Record<AirDatepickerViews, number> = {
    days: 7,
    months: 4,
    years: 4,
  };

  private currentViewMonth: number;
  private currentViewYear: number;
  private currentViewType: AirDatepickerViews = 'days';

  private popoverRef: HTMLPostPopovercontainerElement;
  private dpInput: HTMLInputElement;
  private dpTrigger: HTMLButtonElement;
  private dpInstance: AirDatepicker<HTMLDivElement>;
  private dpContainer: HTMLDivElement;

  private inputMask?: Maskito;
  private maskOptions: MaskitoOptions;
  private allowInputEvents = false;
  private _isInternalUpdate = false;
  private _lastInputValue: string | null = null;

  // Tracks whether the current focus was triggered by a pointer interaction, to avoid
  // overriding the caret position the user clicked on
  private isPointerDownOnInput = false;

  private gridObserver: MutationObserver;
  private navObserver: MutationObserver;
  private inputObserver: MutationObserver;

  /**
   * Get the system locale (e.g.`en`, etc.) from the closest parent with a `lang` attribute,
   * or fallback to a default language code if not found or in server environment.
   */
  private get systemLocale() {
    if (Build.isServer) return FALLBACK_LANGUAGE_CODE;
    const closestLang = this.host.closest('[lang]')?.getAttribute('lang');
    return closestLang ?? navigator.language ?? FALLBACK_LANGUAGE_CODE;
  }

  /**
   * Get the locale code to use for the date picker, ensuring it is valid and applying fallback if necessary.
   * @info Use `this.localeCode` or `this.languageCode`, instead of `this.locale` when you need to get the
   * locale for the date picker, to ensure you get a valid locale code with fallback applied.
   * `this.locale` can still be used when you want to get the exact value of the `locale` prop without fallback or validation.
   */
  private get localeCode() {
    const locale = this.locale ?? FALLBACK_LANGUAGE_CODE;
    return isValidLocale(locale) ? locale : FALLBACK_LANGUAGE_CODE;
  }

  private get languageCode() {
    return this.localeCode.split('-')[0];
  }

  /**
   * Get the date format string for the current locale, by formatting a sample date and replacing the date parts
   * with format keys (y, m, d). For example, it will return "dd.mm.yyyy" for "de-CH" locale and "mm/dd/yyyy" for "en-US" locale.
   */
  get dateFormat() {
    return getDateFormat(this.localeCode, this.isBuddhistCalendar);
  }

  /**
   * Determine the text direction (ltr or rtl) based on the language code, to apply the correct styles and layout to the date picker.
   * Use `new Locale(this.localeCode).getTextInfo().direction` as soon as it becomes baseline:
   * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale/getTextInfo
   */
  private get textDirection() {
    return getLocaleTextDirection(this.localeCode);
  }

  private get dateFormatRangeSeparator() {
    return this.textDirection === 'rtl'
      ? `${UNICODE_BIDI.rtl}${DATE_FORMAT_RANGE_SEPARATOR}${UNICODE_BIDI.pop}`
      : DATE_FORMAT_RANGE_SEPARATOR;
  }

  private get isBuddhistCalendar() {
    return BUDDHIST_CALENDAR_LOCALES.includes(this.localeCode);
  }

  /**
   * Dynamically load the appropriate locale module for the date picker.
   * @returns The locale module for the Air date picker.
   */
  private async airLocale() {
    let localeName = FALLBACK_LANGUAGE_CODE;

    if (airDatepickerLocales[this.languageCode]) {
      localeName = this.languageCode;
    } else {
      console.warn(
        `Post Date Picker: Locale module "${this.localeCode}" not found! Falling back to "${FALLBACK_LANGUAGE_CODE}".`,
      );
    }

    const module = await airDatepickerLocales[localeName]?.();
    return module.default;
  }

  /**
   * Convert a date object to a localized date string, bound to the current locale.
   */
  private dateToString(date: Date) {
    return dateToString(date, this.localeCode);
  }

  /**
   * Convert a localized date string to a date object, bound to the current locale and format.
   */
  private stringToDate(localeDateString: string) {
    return stringToDate(localeDateString, this.dateFormat, this.isBuddhistCalendar);
  }

  private setupInputObserver() {
    if (typeof MutationObserver === 'undefined') return;
    if (!this.dpInput) return;

    if (this.inputObserver) {
      this.inputObserver.disconnect();
    }

    this.inputObserver = new MutationObserver(() => {
      this.syncDatePickerState();
    });

    this.inputObserver.observe(this.dpInput, {
      attributes: true,
      attributeFilter: ['disabled'],
    });
  }

  /**
   * Get all the active cells of the calendar
   */
  private getCells(): HTMLElement[] {
    if (!this.dpContainer) return [];

    let selector = '';
    switch (this.currentViewType) {
      case 'days':
        selector = '.air-datepicker-cell.-day-';
        break;
      case 'months':
        selector = '.air-datepicker-cell.-month-';
        break;
      case 'years':
        selector = '.air-datepicker-cell.-year-';
        break;
    }

    return Array.from(this.dpContainer.querySelectorAll<HTMLElement>(selector));
  }

  private setActiveCell(date: Date, focusOnDate: boolean = true) {
    const cells = this.getCells();
    if (cells.length === 0) return;

    let target: HTMLElement | undefined;

    // If selected date is visible
    if (this.currentViewType === 'days') {
      target = cells.find(
        cell =>
          Number(cell.dataset.date) === date.getDate() &&
          Number(cell.dataset.month) === date.getMonth() &&
          Number(cell.dataset.year) === date.getFullYear() &&
          !cell.classList.contains('-other-month-'),
      );

      if (!target) {
        const firstOfMonth = new Date(this.currentViewYear, this.currentViewMonth, 1);
        target = cells.find(
          cell =>
            Number(cell.dataset.date) === 1 &&
            Number(cell.dataset.month) === firstOfMonth.getMonth() &&
            Number(cell.dataset.year) === firstOfMonth.getFullYear() &&
            !cell.classList.contains('-other-month-'),
        );
      }
    } else if (this.currentViewType === 'months') {
      target = cells.find(
        cell =>
          Number(cell.dataset.month) === date.getMonth() &&
          Number(cell.dataset.year) === date.getFullYear(),
      );

      if (!target) {
        target = cells.find(cell => !cell.classList.contains('-other-year-'));
      }
    } else {
      target = cells.find(
        cell =>
          Number(cell.dataset.year) === date.getFullYear() &&
          !cell.classList.contains('-other-decade-'),
      );
      if (!target) {
        target = cells.find(cell => !cell.classList.contains('-other-decade-'));
      }
    }

    // fallback
    if (!target) {
      target = cells.at(-1);
    }

    // Make only the target focusable
    cells.forEach(c => (c.tabIndex = -1));
    target.tabIndex = 0;

    if (focusOnDate) {
      target.focus();
    }

    // Update start date to match the active cell
    this.startDate = new Date(
      Number(target.dataset.year),
      Number(target.dataset.month),
      Number(target.dataset.date),
    );
  }

  /**
   * Move title before the previous button in the DOM
   */
  private reorderNavigation() {
    const nav = this.dpContainer?.querySelector('.air-datepicker-nav');
    if (!nav) return;

    const prev = this.host.shadowRoot.querySelector('[data-action="prev"]');
    const title = this.host.shadowRoot.querySelector('.air-datepicker-nav--title');
    if (prev && title) {
      nav.insertBefore(title, prev);
    }
  }

  private get prevBtn() {
    return this.host.shadowRoot.querySelector<HTMLButtonElement>('[data-action="prev"] button');
  }

  private get nextBtn() {
    return this.host.shadowRoot.querySelector<HTMLButtonElement>('[data-action="next"] button');
  }

  private get titleBtn() {
    return this.host.shadowRoot.querySelector<HTMLButtonElement>(
      '.air-datepicker-nav--title button',
    );
  }

  private skipOnSelectCount = 0;
  private skipFocusOnNextRender = false;
  // Date the keyboard is navigating to, used to keep focus correct when the grid redraws
  private pendingFocusDate: Date | null = null;

  private handleInputBlur = () => {
    if (this.range) {
      const parts = getNativeValue(this.dpInput).split(this.dateFormatRangeSeparator);
      const start = this.stringToDate(parts[0]);
      const end = this.stringToDate(parts[1]);

      const startValid = isValidDate(start);
      const endValid = isValidDate(end);

      if (startValid && endValid) {
        // Check if user entered dates in wrong order
        const reversed = start > end;
        this.skipOnSelectCount = reversed ? 0 : 2; // don't skip if reversed
        this.dpInstance.selectDate([start, end]);
        this.dpInstance.setViewDate(start);
      } else if (startValid && !endValid) {
        this.dpInstance.clear();
        this.dpInstance.selectDate(start);
        this.dpInstance.setViewDate(start);
      } else {
        this.resetSelection();
      }
    } else {
      const date = this.stringToDate(getNativeValue(this.dpInput));

      if (isValidDate(date)) {
        this.skipOnSelectCount = 1;
        this.dpInstance.selectDate(date);
        this.dpInstance.setViewDate(date);
      } else {
        this.resetSelection();
      }
    }

    this.emitInputEvents();
  };

  private readonly handleInputPointerDown = () => {
    this.isPointerDownOnInput = true;
  };

  private readonly handleInputFocus = () => {
    // On keyboard focus (e.g. Tab), place the caret at the start instead of the browser default (end),
    // so the date can be typed right away.
    if (!this.isPointerDownOnInput) {
      requestAnimationFrame(() => this.dpInput.setSelectionRange(0, 0));
    }
    this.isPointerDownOnInput = false;
  };

  private hasFloatingLabel(): boolean {
    return !!this.host.classList.contains('form-floating');
  }

  private readonly handlePrevNextClick = () => {
    this.skipFocusOnNextRender = true;
  };

  /**
   * Update previous and next button labels based on the current calendar view
   */
  private updateNavigationButtonLabels() {
    if (this.currentViewType === 'months') {
      this.prevBtn?.setAttribute('aria-label', this.textPreviousYear);
      this.nextBtn?.setAttribute('aria-label', this.textNextYear);
    } else if (this.currentViewType === 'years') {
      this.prevBtn?.setAttribute('aria-label', this.textPreviousDecade);
      this.nextBtn?.setAttribute('aria-label', this.textNextDecade);
    } else {
      this.prevBtn?.setAttribute('aria-label', this.textPreviousMonth);
      this.nextBtn?.setAttribute('aria-label', this.textNextMonth);
    }
  }

  /**
   * Traps focus inside the calendar popover (not used in inline mode) by always taking over Tab handling,
   * so focus can't escape even while a grid cell is briefly untabbable mid-render.
   */
  private handleTab = (e: KeyboardEvent) => {
    if (this.inline || (e.key !== 'Tab' && e.key !== 'Escape')) return;

    // Explicitly close the popover on Escape
    if (e.key === 'Escape') {
      this.popoverRef?.hide();
      this.dpInput.focus();
      return;
    }

    const focusable = getFocusableChildren(this.dpContainer);
    if (focusable.length === 0) return;

    const active = this.host.shadowRoot.activeElement as HTMLElement;
    const activeIndex = focusable.indexOf(active);

    // Focus is outside the tracked elements, let the browser handle it
    if (activeIndex === -1) return;

    e.preventDefault();
    const nextIndex = e.shiftKey
      ? (activeIndex - 1 + focusable.length) % focusable.length
      : (activeIndex + 1) % focusable.length;

    focusable[nextIndex].focus();
  };

  /**
   * Handle keyboard/arrow navigation within the grid
   */
  private handleGridKeydown = (e: KeyboardEvent) => {
    const key = e.key;
    const current = this.startDate;
    if (!current) return;

    // If user clicks ENTER or Space, trigger click on the cell
    if (key === 'Enter' || key === ' ') {
      e.preventDefault();

      const activeCell = this.getCells().find(c => c.tabIndex === 0);
      if (activeCell) {
        activeCell.click();
      }
      return;
    }

    const newDate = new Date(current);

    const move = {
      ArrowLeft: {
        days: () => newDate.setDate(current.getDate() - 1),
        months: () => newDate.setMonth(current.getMonth() - 1),
        years: () => newDate.setFullYear(current.getFullYear() - 1),
      },
      ArrowRight: {
        days: () => newDate.setDate(current.getDate() + 1),
        months: () => newDate.setMonth(current.getMonth() + 1),
        years: () => newDate.setFullYear(current.getFullYear() + 1),
      },
      // Move up on line
      ArrowUp: {
        days: () => newDate.setDate(current.getDate() - 7),
        months: () => newDate.setMonth(current.getMonth() - 4),
        years: () => newDate.setFullYear(current.getFullYear() - 4),
      },
      // Move down one line
      ArrowDown: {
        days: () => newDate.setDate(current.getDate() + 7),
        months: () => newDate.setMonth(current.getMonth() + 4),
        years: () => newDate.setFullYear(current.getFullYear() + 4),
      },
      // Go to the first element
      Home: {
        days: () => newDate.setDate(1),
        months: () => newDate.setMonth(0),
        years: () => newDate.setFullYear(current.getFullYear() - (current.getFullYear() % 10)),
      },
      // Go to the last element
      End: {
        days: () => newDate.setMonth(current.getMonth() + 1, 0),
        months: () => newDate.setMonth(11),
        years: () => newDate.setFullYear(current.getFullYear() - (current.getFullYear() % 10) + 9),
      },
      // Go to the previous month/year/decade
      PageUp: {
        days: () => newDate.setMonth(current.getMonth() - 1),
        months: () => newDate.setFullYear(current.getFullYear() - 1),
        years: () => newDate.setFullYear(current.getFullYear() - 10),
      },
      // Go to the next month/year/decade
      PageDown: {
        days: () => newDate.setMonth(current.getMonth() + 1),
        months: () => newDate.setFullYear(current.getFullYear() + 1),
        years: () => newDate.setFullYear(current.getFullYear() + 10),
      },
    };

    if (!move[key] || !move[key][this.currentViewType]) return;

    e.preventDefault();
    move[key][this.currentViewType]();

    // If month has changed, update view date
    const monthChanged =
      current.getMonth() !== newDate.getMonth() || current.getFullYear() !== newDate.getFullYear();

    if (monthChanged) {
      this.pendingFocusDate = newDate;
      this.skipFocusOnNextRender = false;
      this.dpInstance.setViewDate(newDate);

      requestAnimationFrame(() => {
        this.setActiveCell(newDate, true);

        // Clear it a frame later, in case the grid redraws itself twice
        requestAnimationFrame(() => {
          if (this.pendingFocusDate === newDate) {
            this.pendingFocusDate = null;
          }
        });
      });
    } else {
      this.setActiveCell(newDate, true);
    }
  };

  // ARIA requires role="grid" to own role="row", and role="row" to own role="gridcell"
  // AirDatepicker renders cells flat, so we wrap them in row divs to satisfy that
  private wrapCellsInRows(body: Element) {
    this.gridObserver?.disconnect();

    body.querySelectorAll(':scope > [role="row"]').forEach(row => {
      while (row.firstChild) body.insertBefore(row.firstChild, row);
      row.remove();
    });

    const cells = Array.from(body.children).filter(el =>
      el.classList.contains('air-datepicker-cell'),
    );
    const columns = PostDatePicker.COLUMNS_BY_VIEW[this.currentViewType];

    for (let i = 0; i < cells.length; i += columns) {
      const row = document.createElement('div');
      row.setAttribute('role', 'row');
      row.classList.add('a11y-row');
      body.insertBefore(row, cells[i]);
      for (let j = i; j < i + columns && j < cells.length; j++) {
        row.append(cells[j]);
      }
    }

    this.gridObserver.observe(body, { childList: true, subtree: false });
  }

  /**
   * Get the cells container of the current view (days, months or years)
   */
  private getGridBody(): Element | null {
    if (!this.dpContainer) return null;

    if (this.currentViewType === 'months') {
      return this.dpContainer.querySelector('.air-datepicker-body--cells.-months-');
    }
    if (this.currentViewType === 'years') {
      return this.dpContainer.querySelector('.air-datepicker-body--cells.-years-');
    }
    return this.dpContainer.querySelector('.air-datepicker-body--cells');
  }

  private enhanceAccessibility(focusOnDate: boolean = true) {
    const body = this.getGridBody();
    if (!body) return;

    body.setAttribute('role', 'grid');
    this.wrapCellsInRows(body);

    this.updateCellsSelectedState();
    this.getCells().forEach(c => {
      if (c.classList.contains('-current-')) {
        c.setAttribute('aria-current', 'date');
      }
    });

    body.removeEventListener('keydown', this.handleGridKeydown);
    body.addEventListener('keydown', this.handleGridKeydown);

    const dates = this.getIsoDates();
    const selectedDate = dates[0] ? isoToDate(dates[0]) : null;
    // Focus the keyboard's target date if there is one, else the selected date, else today
    const dateToFocus = this.pendingFocusDate || selectedDate || this.today;

    this.setActiveCell(dateToFocus, focusOnDate);
  }

  /**
   * Set up the masks on the inputs to reflect the date pickers
   */
  private setUpMask() {
    const dateSegments = [...this.dateFormat.matchAll(/[dmy]+/g)];
    const toMaskSegment = (segment: string) => segment[0].repeat(segment[0] === 'y' ? 4 : 2);
    const yearSegmentIndex = dateSegments.findIndex(([segment]) => segment[0] === 'y');
    const isBuddhistCalendar = this.isBuddhistCalendar;
    const rangeSeparator = this.dateFormatRangeSeparator;
    const adjustBuddhistYear = (value: string, offset: number) => {
      if (!isBuddhistCalendar) return value;

      return value
        .split(rangeSeparator)
        .map(date => {
          const parts = date.split('/');
          const yearPart = parts[yearSegmentIndex];
          const yearMatch = yearPart?.match(/\d{4}/);
          if (!yearMatch) return date;

          const year = Math.max(1000, Number(yearMatch[0]) + offset);
          parts[yearSegmentIndex] = yearPart.replace(
            yearMatch[0],
            year.toString().padStart(4, '0'),
          );
          return parts.join('/');
        })
        .join(rangeSeparator);
    };
    const mode = dateSegments
      .map(([segment]) => toMaskSegment(segment))
      .join('/') as MaskitoDateMode;
    const dateSeparators = dateSegments.slice(1).map((segment, index) => {
      const previous = dateSegments[index];
      return this.dateFormat.slice(previous.index + previous[0].length, segment.index);
    });
    const lastSegment = dateSegments.at(-1);
    const dateSuffix = this.dateFormat.slice(lastSegment.index + lastSegment[0].length);
    const maskRangeSeparator = `${dateSuffix}${this.dateFormatRangeSeparator}`;
    const minDate = this.min ? isoToDate(this.min) : new Date(1000, 0, 1);
    const maxDate = this.max ? isoToDate(this.max) : new Date(9999, 11, 31);

    if (minDate.getFullYear() < 1000) minDate.setFullYear(1000, 0, 1);

    const maskOptions = this.range
      ? maskitoDateRange({
          mode,
          dateSeparator: '/',
          rangeSeparator: maskRangeSeparator,
          min: minDate,
          max: maxDate,
        })
      : maskitoDate({
          mode,
          separator: '/',
          min: minDate,
          max: maxDate,
        });
    const dateMaskPlaceholder = this.dateFormat.replaceAll(/[dmy]+/g, toMaskSegment);
    const maskPlaceholder = this.range
      ? `${dateMaskPlaceholder}${this.dateFormatRangeSeparator}${dateMaskPlaceholder}`
      : dateMaskPlaceholder;
    const placeholderOptions = maskitoWithPlaceholder(maskPlaceholder, this.hasFloatingLabel());

    const normalizeDatePart = (value: string) => {
      const hasSuffix = Boolean(dateSuffix) && value.endsWith(dateSuffix);
      const content = hasSuffix ? value.slice(0, -dateSuffix.length) : value;
      const replacements: { start: number; end: number }[] = [];
      let cursor = 0;

      for (const separator of dateSeparators) {
        const start = content.indexOf(separator, cursor);
        if (start === -1 || !separator) continue;

        replacements.push({ start, end: start + separator.length });
        cursor = start + separator.length;
      }

      let normalized = '';
      cursor = 0;
      for (const replacement of replacements) {
        normalized += `${content.slice(cursor, replacement.start)}/`;
        cursor = replacement.end;
      }
      normalized += content.slice(cursor);

      return {
        value: `${normalized}${hasSuffix ? dateSuffix : ''}`,
        mapOffset(offset: number) {
          let adjustment = 0;
          for (const replacement of replacements) {
            if (offset <= replacement.start) break;
            if (offset < replacement.end) {
              return replacement.start - adjustment + 1;
            }
            adjustment += replacement.end - replacement.start - 1;
          }
          return offset - adjustment;
        },
      };
    };

    const normalizeSeparators: MaskitoPreprocessor = ({ elementState, data }) => {
      const parts = elementState.value.split(this.dateFormatRangeSeparator);
      const normalizedParts = parts.map(normalizeDatePart);
      const value = normalizedParts.map(part => part.value).join(this.dateFormatRangeSeparator);
      const mapOffset = (offset: number) => {
        let inputOffset = 0;
        let outputOffset = 0;

        for (let index = 0; index < parts.length; index++) {
          const part = parts[index];
          const normalizedPart = normalizedParts[index];
          if (offset <= inputOffset + part.length) {
            return outputOffset + normalizedPart.mapOffset(offset - inputOffset);
          }

          inputOffset += part.length;
          outputOffset += normalizedPart.value.length;
          if (index < parts.length - 1) {
            if (offset <= inputOffset + this.dateFormatRangeSeparator.length) {
              return outputOffset + offset - inputOffset;
            }
            inputOffset += this.dateFormatRangeSeparator.length;
            outputOffset += this.dateFormatRangeSeparator.length;
          }
        }

        return outputOffset;
      };

      return {
        elementState: {
          value,
          selection: elementState.selection.map(mapOffset) as [number, number],
        },
        data,
      };
    };

    const convertBuddhistYearToGregorian: MaskitoPreprocessor = ({ elementState, data }) => ({
      elementState: {
        ...elementState,
        value: adjustBuddhistYear(elementState.value, -BUDDHIST_CALENDAR_YEAR_OFFSET),
      },
      data,
    });
    const convertGregorianYearToBuddhist: MaskitoPostprocessor = ({ value, selection }) => ({
      value: adjustBuddhistYear(value, BUDDHIST_CALENDAR_YEAR_OFFSET),
      selection,
    });

    const restoreDatePart = (value: string) => {
      const hasSuffix = Boolean(dateSuffix) && value.endsWith(dateSuffix);
      const content = hasSuffix ? value.slice(0, -dateSuffix.length) : value;
      let separatorIndex = 0;
      const restored = [...content]
        .map(character => {
          if (character !== '/') return character;
          return dateSeparators[separatorIndex++] ?? '/';
        })
        .join('');

      return {
        value: `${restored}${hasSuffix ? dateSuffix : ''}`,
        mapOffset(offset: number) {
          const contentOffset = Math.min(offset, content.length);
          let restoredOffset = 0;
          let currentSeparator = 0;

          for (let index = 0; index < contentOffset; index++) {
            if (content[index] === '/') {
              restoredOffset += (dateSeparators[currentSeparator++] ?? '/').length;
            } else {
              restoredOffset++;
            }
          }

          return restoredOffset + Math.max(0, offset - content.length);
        },
      };
    };

    const restoreSeparators: MaskitoPostprocessor = ({ value, selection }) => {
      const parts = value.split(this.dateFormatRangeSeparator);
      const restoredParts = parts.map(restoreDatePart);
      const restoredValue = restoredParts
        .map(part => part.value)
        .join(this.dateFormatRangeSeparator);
      const mapOffset = (offset: number) => {
        let inputOffset = 0;
        let outputOffset = 0;

        for (let index = 0; index < parts.length; index++) {
          const part = parts[index];
          const restoredPart = restoredParts[index];
          if (offset <= inputOffset + part.length) {
            return outputOffset + restoredPart.mapOffset(offset - inputOffset);
          }

          inputOffset += part.length;
          outputOffset += restoredPart.value.length;
          if (index < parts.length - 1) {
            if (offset <= inputOffset + this.dateFormatRangeSeparator.length) {
              return outputOffset + offset - inputOffset;
            }
            inputOffset += this.dateFormatRangeSeparator.length;
            outputOffset += this.dateFormatRangeSeparator.length;
          }
        }

        return outputOffset;
      };

      return {
        value: restoredValue,
        selection: selection.map(mapOffset) as [number, number],
      };
    };

    this.maskOptions = {
      ...maskOptions,
      plugins: [...maskOptions.plugins, ...placeholderOptions.plugins],
      preprocessors: [
        ...placeholderOptions.preprocessors,
        normalizeSeparators,
        convertBuddhistYearToGregorian,
        ...maskOptions.preprocessors,
      ],
      postprocessors: [
        ...maskOptions.postprocessors,
        convertGregorianYearToBuddhist,
        restoreSeparators,
        ...placeholderOptions.postprocessors,
      ],
    };
    this.inputMask = new Maskito(createNativeValueProxy(this.dpInput), this.maskOptions);

    if (!/\d/.test(getNativeValue(this.dpInput)) && !this.hasFloatingLabel()) {
      setNativeValue(this.dpInput, maskPlaceholder);
    }
  }

  private updateMask(preserveInput = false) {
    if (this.dpInput) {
      const wasFocused = document.activeElement === this.dpInput;
      const state = {
        value: getNativeValue(this.dpInput),
        selection: [this.dpInput.selectionStart, this.dpInput.selectionEnd] as [number, number],
      };
      this.inputMask?.destroy();
      this.setUpMask();
      this.setupValueOverride();

      if (preserveInput) {
        setNativeValue(this.dpInput, maskitoTransform(state.value, this.maskOptions));
        this.dpInput.setSelectionRange(...state.selection);
      } else if (this.dpInstance.selectedDates.length > 0) {
        setNativeValue(this.dpInput, this.formatDatesForMask(this.dpInstance.selectedDates));
      }

      // If the input was focused when the mask was recreated, keep the mask visible
      if (wasFocused && this.hasFloatingLabel()) {
        this.dpInput.removeEventListener('focus', this.handleInputFocus);
        this.dpInput.dispatchEvent(new Event('focus'));
        this.dpInput.addEventListener('focus', this.handleInputFocus);
      }
    }
  }

  // Override input.value so external consumers get ISO strings while the mask sees localized text.
  private setupValueOverride() {
    if (!this.dpInput) return;

    Object.defineProperty(this.dpInput, 'value', {
      get: this.getInputIsoValue.bind(this),
      set: this.setInputIsoValue.bind(this),
      configurable: true,
      enumerable: true,
    });
  }

  private getIsoDates(): string[] {
    const nativeVal = getNativeValue(this.dpInput);
    const DIGITS_PER_DATE = 8; // dd(2) + mm(2) + yyyy(4)

    if (!this.range) {
      const digits = nativeVal?.replaceAll(/\D/g, '') ?? '';
      if (digits.length < DIGITS_PER_DATE) return [];

      const date = this.stringToDate(nativeVal);
      return date && isValidDate(date) ? [dateToIso(date)] : [];
    }

    const parts = nativeVal?.split(this.dateFormatRangeSeparator) ?? [];
    const startDigits = parts[0]?.replaceAll(/\D/g, '') ?? '';
    const endDigits = parts[1]?.replaceAll(/\D/g, '') ?? '';

    const start = startDigits.length >= DIGITS_PER_DATE ? this.stringToDate(parts[0]) : null;
    const end = endDigits.length >= DIGITS_PER_DATE ? this.stringToDate(parts[1]) : null;

    const result: string[] = [];
    if (start && isValidDate(start)) result.push(dateToIso(start));
    if (end && isValidDate(end)) result.push(dateToIso(end));
    return result;
  }

  private getInputIsoValue(): string | string[] {
    const dates = this.getIsoDates();
    if (!this.range) {
      return dates[0] ?? '';
    }
    return dates;
  }

  private serializeIsoValue(): string {
    return JSON.stringify(this.getIsoDates());
  }

  private setInputIsoValue(val: string | string[]) {
    if (this._isInternalUpdate) return;
    this._isInternalUpdate = true;

    try {
      let isoValues: string[];
      if (Array.isArray(val)) {
        isoValues = val;
      } else {
        isoValues = val ? val.split(',').map(s => s.trim()) : [];
      }

      const dates = isoValues
        .filter(Boolean)
        .map(iso => isoToDate(iso))
        .filter((d): d is Date => d !== null && isValidDate(d));

      // This value comes from code, not from the user picking a date.
      // `silent: true` keeps AirDatepicker from calling onSelect, which would move focus to the
      // toggle button. Because onSelect is skipped, the cells' aria-selected is updated here.
      if (dates.length === 0) {
        setNativeValue(this.dpInput, '');
        this.dpInstance?.clear({ silent: true });
        this.updateCellsSelectedState();
        return;
      }

      setNativeValue(
        this.dpInput,
        maskitoTransform(this.formatDatesForMask(dates), this.maskOptions),
      );

      if (this.dpInstance) {
        const maskedDates = this.getIsoDates().map(iso => isoToDate(iso));
        this.updateGridWithoutFocus(() => {
          this.dpInstance.clear({ silent: true });
          if (maskedDates.length > 0) {
            this.dpInstance.selectDate(this.range ? maskedDates : maskedDates[0], { silent: true });
            this.dpInstance.setViewDate(maskedDates[0]);
          }
        });
        this.updateCellsSelectedState();
      }
    } finally {
      // Remember the new value without emitting input/change events (like a native input),
      // so the next user change is compared against it
      this._lastInputValue = this.serializeIsoValue();
      this._isInternalUpdate = false;
    }
  }

  private async configDatePicker() {
    const locale = await this.airLocale();

    this.dpInput = this.host.querySelector('input');

    if (!this.dpInput) {
      console.error('The post-date-picker component requires a slotted <input> element.');
      return;
    }

    // The input of the inline variant is hidden with CSS, because React skips hidden inputs
    // while hydrating, which would throw a hydration error.
    if (!this.inline) {
      this.dpInput.type = 'text';
      this.dpInput.inputMode = 'numeric';
    }

    if (!this.inline && !this.dpInput.hasAttribute('placeholder')) {
      this.dpInput.placeholder = ' ';
    }

    // Capture and clear initial value before mask setup, since it is an ISO string.
    const initialValue = this.dpInput.value;
    this.dpInput.value = '';

    this.setUpMask();
    this.setupValueOverride();

    if (initialValue) {
      this.setInputIsoValue(initialValue);
    }

    this.dpContainer = this.host.shadowRoot.querySelector('.datepicker-container');

    if (this.dpContainer) {
      const options: AirDatepickerOptions<HTMLDivElement> = {
        navTitles: {
          days: `<button><strong>MMMM yyyy</strong><span class="visually-hidden">, ${this.textSwitchYear}</span><post-icon name="chevrondown"></post-icon></button>`,
          months: `<button><strong>yyyy</strong><span class="visually-hidden">, ${this.textSwitchYear}</span><post-icon name="chevrondown"></post-icon></button>`,
        },
        prevHtml: '<button><post-icon name="chevronleft" ></post-icon></button>',
        nextHtml: '<button><post-icon name="chevronright" ></post-icon></button>',
        range: this.range,
        inline: true,
        autoClose: true,
        showOtherYears: true,
        selectOtherYears: true,
        showOtherMonths: false,
        moveToOtherMonthsOnSelect: true,
        startDate: this.startDate,
        minDate: this.min ? isoToDate(this.min) : undefined,
        maxDate: this.max ? isoToDate(this.max) : undefined,
        locale: locale,
        dateFormat: locale.dateFormat,
        firstDay: locale.firstDay,
        view: 'days',
        onChangeView: view => {
          this.currentViewType = view;
          requestAnimationFrame(() => {
            this.enhanceAccessibility();
          });
        },
        onChangeViewDate: ({ month, year }) => {
          this.currentViewYear = year;
          this.currentViewMonth = month;
          this.updateNavigationButtonLabels();
        },
        onSelect: ({ date }) => {
          // Handle deselection (clicking the same date again)
          if (!date || (Array.isArray(date) && date.length === 0)) {
            setNativeValue(this.dpInput, '');
            this.emitInputEvents();
            return;
          }

          this.updateCellsSelectedState();

          // If selected date is added dynamically after user has typed it in the input
          if (this.skipOnSelectCount > 0) {
            this.skipOnSelectCount--;
            return;
          }

          // Values set from code never reach this point: they are selected with `silent: true`

          const dates = Array.isArray(date) ? date : [date];
          const isPartialRange = this.range && dates.length === 1;

          // Update the input mask value and emit events
          setNativeValue(this.dpInput, this.formatDatesForMask(dates));
          this.emitInputEvents();

          // If range & only one date has been selected, user should stay in the DP
          if (isPartialRange) {
            return;
          }

          if (!this.inline) {
            this.popoverRef?.hide();
            requestAnimationFrame(() => this.dpTrigger.focus());
          }
        },
        onShow: () => {
          this.enhanceAccessibility();
        },
        onRenderCell: data => {
          const internal = renderCellAccessibility(data, this.localeCode);
          const custom = this.cellConfig?.(data.date, data.cellType);

          return mergeRenderCellResults(internal, custom);
        },
      };

      this.dpInstance = new AirDatepicker(this.dpContainer, options);
      this.reorderNavigation();

      this.prevBtn?.addEventListener('click', this.handlePrevNextClick);
      this.nextBtn?.addEventListener('click', this.handlePrevNextClick);

      this.syncInputToDp();
    }
  }

  private emitInputEvents() {
    const currentValue = this.serializeIsoValue();
    if (currentValue === this._lastInputValue) {
      return;
    }
    this._lastInputValue = currentValue;

    this.allowInputEvents = true;
    try {
      this.dpInput.dispatchEvent(new InputEvent('input', { bubbles: true }));
      this.dpInput.dispatchEvent(new InputEvent('change', { bubbles: true }));
    } finally {
      this.allowInputEvents = false;
    }
  }

  // Suppress native input events fired while typing when the ISO value hasn't actually changed
  private handleInputEvent = (e: Event) => {
    if (this.allowInputEvents) return;

    const currentValue = this.serializeIsoValue();
    if (currentValue === this._lastInputValue) {
      e.stopImmediatePropagation();
      return;
    }
    this._lastInputValue = currentValue;
  };

  private formatDatesForMask(dates: Date[]): string {
    if (dates.length === 0) return '';
    if (this.range) {
      return dates.map(d => this.dateToString(d)).join(this.dateFormatRangeSeparator);
    }
    return this.dateToString(dates[0]);
  }

  private syncInputToDp() {
    const isoDates = this.getIsoDates();
    if (isoDates.length === 0) return;

    const dates = isoDates
      .map(iso => isoToDate(iso))
      .filter((d): d is Date => d !== null && isValidDate(d));

    if (dates.length > 0) {
      // The date is already in the input (e.g. initial value), the user did not pick it.
      // `silent: true` keeps AirDatepicker from calling onSelect, which would move focus to the
      // toggle button. Because onSelect is skipped, the cells' aria-selected is updated here.
      this.updateGridWithoutFocus(() => {
        this.dpInstance.selectDate(this.range ? dates : dates[0], { silent: true });
        this.dpInstance.setViewDate(dates[0]);
      });
      this.updateCellsSelectedState();
    }
  }

  /**
   * Run a change made from code (select a date, show its month) without moving focus into the calendar.
   * AirDatepicker redraws the grid synchronously when the visible month/year/decade changes,
   * and `selectDate` already switches to the selected date's month (`moveToOtherMonthsOnSelect`),
   * so the whole update is checked, not only `setViewDate`.
   * gridObserver reacts to a redraw by focusing a cell, so it is told to skip focus for this redraw.
   */
  private updateGridWithoutFocus(update: () => void) {
    const body = this.getGridBody();
    const firstChildBefore = body?.firstElementChild;

    update();

    // Only set the flag if the grid really redrew and gridObserver is there to see it (not on first load),
    // otherwise the flag would stay set and skip the focus on the user's next navigation
    if (this.gridObserver && body && body.firstElementChild !== firstChildBefore) {
      this.skipFocusOnNextRender = true;
    }
  }

  private updateCellsSelectedState() {
    this.getCells().forEach(c => {
      c.setAttribute('aria-selected', c.classList.contains('-selected-') ? 'true' : 'false');
    });
  }

  private attachTitleBtnListener() {
    requestAnimationFrame(() => {
      if (!this.titleBtn) return;

      this.titleBtn.onclick = null; // remove inline handler AirDatepicker sets
      this.titleBtn.removeEventListener('click', this.forceTitleClickToYear);
      this.titleBtn.addEventListener('click', this.forceTitleClickToYear, { capture: true });
    });
  }

  // Skip the month view and go directly to year selection
  private forceTitleClickToYear = () => {
    if (this.dpInstance) {
      this.dpInstance.setCurrentView('years');
    }
  };

  private setupNavObserver() {
    if (typeof MutationObserver === 'undefined') return;
    const nav = this.dpContainer.querySelector('.air-datepicker-nav');
    if (!nav) return;

    if (this.navObserver) {
      this.navObserver.disconnect();
    }

    this.updateNavigationButtonLabels();
    this.attachTitleBtnListener();

    this.navObserver = new MutationObserver(() => {
      this.updateNavigationButtonLabels();
      this.attachTitleBtnListener();
    });

    this.navObserver.observe(nav, {
      childList: true,
      subtree: true,
    });
  }

  private setupGridObserver() {
    if (typeof MutationObserver === 'undefined') return;

    const grid = this.dpContainer.querySelector('.air-datepicker-body--cells');
    if (!grid) return;

    if (this.gridObserver) {
      this.gridObserver.disconnect();
    }

    this.gridObserver = new MutationObserver(mutations => {
      const changed = mutations.some(m => m.type === 'childList');
      if (!changed) return;

      // Wait for AirDatepicker to finish rendering frame
      requestAnimationFrame(() => {
        this.enhanceAccessibility(!this.skipFocusOnNextRender);
        this.skipFocusOnNextRender = false;
      });
    });

    this.gridObserver.observe(grid, {
      childList: true,
      subtree: false,
    });
  }

  private addInputListener() {
    this._lastInputValue = this.serializeIsoValue();
    if (!this.inline) {
      this.dpInput.addEventListener('blur', this.handleInputBlur);
      this.dpInput.addEventListener('focus', this.handleInputFocus);
      this.dpInput.addEventListener('pointerdown', this.handleInputPointerDown);
    }
    this.dpInput.addEventListener('input', this.handleInputEvent);
  }

  private resetSelection() {
    this.skipOnSelectCount = 0;
    this.dpInstance.clear();
    this.dpInstance.setViewDate(this.today);
  }

  private syncDatePickerState() {
    this.inputDisabled = this.dpInput.disabled;
  }

  componentWillLoad() {
    if (!this.inline) return;

    const rowsUpdate = this.updateSkeletonRows();
    // Server output is already shown: wait, so the first render keeps its row count.
    // A new host has nothing to keep, so it renders the placeholder right away and adjusts the rows afterwards.
    if (Build.isServer || this.host.shadowRoot?.hasChildNodes()) return rowsUpdate;
  }

  /**
   * Size the skeleton like the month the calendar will show: the month of the value, else the current month.
   * Without an explicit locale the server only knows the fallback locale, so the first day of the week
   * would be a guess and the default of 5 rows is kept. The same applies without a value, because
   * the current month would make the server output depend on the date.
   */
  private async updateSkeletonRows() {
    if (Build.isServer && (!this.host.hasAttribute('locale') || !this.getValueDate())) return;

    const { firstDay } = await this.airLocale();
    this.skeletonRows = getMonthRowCount(this.getSkeletonMonth(), firstDay);
  }

  private getValueDate() {
    // range values are comma-separated, the calendar opens on the first date
    const value = this.host.querySelector('input')?.getAttribute('value')?.split(',')[0];
    const valueDate = value ? isoToDate(value) : null;
    return valueDate && isValidDate(valueDate) ? valueDate : null;
  }

  private getSkeletonMonth() {
    const valueDate = this.getValueDate();
    if (valueDate) return valueDate;

    const min = this.min ? isoToDate(this.min) : null;
    const max = this.max ? isoToDate(this.max) : null;
    if (min && this.today < min) return min;
    if (max && this.today > max) return max;
    return this.today;
  }

  async componentDidLoad() {
    // the calendar depends on the current date, so it is only created in the browser to keep the server output deterministic
    if (Build.isServer) return;

    await this.configDatePicker();
    this.calendarReady = true;
    this.setupGridObserver();
    this.setupNavObserver();
    this.setupInputObserver();

    this.validateLocale();
    this.validateInline();

    this.addInputListener();
    this.syncDatePickerState();

    if (this.inline) {
      requestAnimationFrame(() => this.enhanceAccessibility(false));
    }
  }

  disconnectedCallback() {
    this.host.shadowRoot?.removeEventListener('keydown', this.handleTab, true);
    this.titleBtn?.removeEventListener('click', this.forceTitleClickToYear);

    const body = this.dpContainer?.querySelector('.air-datepicker-body--cells');
    body?.removeEventListener('keydown', this.handleGridKeydown);

    this.prevBtn?.removeEventListener('click', this.handlePrevNextClick);
    this.nextBtn?.removeEventListener('click', this.handlePrevNextClick);
    this.dpInput?.removeEventListener('focus', this.handleInputFocus);
    this.dpInput?.removeEventListener('blur', this.handleInputBlur);
    this.dpInput?.removeEventListener('pointerdown', this.handleInputPointerDown);
    this.dpInput?.removeEventListener('input', this.handleInputEvent);
    this.inputMask?.destroy();

    this.gridObserver?.disconnect();
    this.navObserver?.disconnect();
    this.inputObserver?.disconnect();

    if (this.dpInstance) {
      this.dpInstance.destroy();
      this.dpInstance = null;
    }
  }

  private renderSkeleton() {
    return (
      <div class="air-datepicker -inline- datepicker-skeleton" aria-hidden="true">
        <div class="air-datepicker--navigation">
          <div class="air-datepicker-nav">
            <span class="datepicker-skeleton-nav"></span>
          </div>
        </div>
        <div class="air-datepicker--content">
          <div class="air-datepicker-body--day-names">
            <div class="air-datepicker-body--day-name"></div>
          </div>
          <div class="air-datepicker-body--cells -days-">
            {Array.from({ length: this.skeletonRows }, (_, i) => (
              <span key={i} class="datepicker-skeleton-row"></span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  render() {
    return (
      <Host data-version={version}>
        {this.inline && (
          <div dir={this.textDirection} class="inline-calendar">
            <slot></slot>
            <div class="datepicker-stack">
              <div class="datepicker-container"></div>
              {!this.calendarReady && this.renderSkeleton()}
            </div>
          </div>
        )}
        {!this.inline && (
          <div dir={this.textDirection}>
            <div
              class={{
                'calendar-input': !this.range,
                'calendar-input-range': this.range,
                'disabled': this.inputDisabled,
              }}
            >
              <slot></slot>
              <button
                onClick={() => this.show()}
                aria-haspopup="true"
                aria-label={this.textToggleCalendar}
                disabled={this.inputDisabled}
                ref={e => (this.dpTrigger = e)}
              >
                <post-icon name="calendar"></post-icon>
              </button>
            </div>
            <post-popovercontainer
              placement="bottom-end"
              offset={PostDatePicker.FLYOUT_OFFSET}
              ref={e => (this.popoverRef = e)}
            >
              <div class="datepicker-container"></div>
            </post-popovercontainer>
          </div>
        )}
      </Host>
    );
  }
}
