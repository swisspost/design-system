import { getSlottedElement, repeatOnLongPress } from '@/utils';
import { EffectManager } from '@/utils/effect-manager';
import { version } from '@root/package.json';
import { Component, Element, h, Host, State } from '@stencil/core';

function parseNumber(input: HTMLInputElement, key: 'value' | 'min' | 'max'): number | undefined {
  const value = Number.parseFloat(input[key]);
  return Number.isNaN(value) ? undefined : value;
}

function compare(
  value: number | undefined,
  bound: number | undefined,
  comparator: (value: number, bound: number) => boolean,
): boolean {
  return value !== undefined && bound !== undefined && comparator(value, bound);
}

/**
 * @slot - Slot for placing the native number `<input>` element.
 */
@Component({
  tag: 'post-number-input',
  styleUrl: 'post-number-input.scss',
  shadow: true,
})
export class PostNumberInput {
  @Element() host: HTMLPostNumberInputElement;

  @State() isDisabled = false;
  @State() isIncrementDisabled = false;
  @State() isDecrementDisabled = false;
  @State() small = false;
  @State() input: HTMLInputElement | null;

  private readonly effects = new EffectManager(this);
  private readonly debouncedSetupInput = this.effects.debounce(this.setupInput, 50);
  private readonly inputObserver = this.effects.createMutationObserver(this.updateStepButtonState);
  private wasDisconnected = false;

  get value(): number | undefined {
    return parseNumber(this.input, 'value');
  }

  get min(): number | undefined {
    return parseNumber(this.input, 'min');
  }

  get max(): number | undefined {
    return parseNumber(this.input, 'max');
  }

  get isAtMin(): boolean {
    return compare(this.value, this.min, (v, m) => v === m);
  }

  get isAtMax(): boolean {
    return compare(this.value, this.max, (v, m) => v === m);
  }

  get isBelowMin(): boolean {
    return compare(this.value, this.min, (v, m) => v < m);
  }

  get isAboveMax(): boolean {
    return compare(this.value, this.max, (v, m) => v > m);
  }

  connectedCallback() {
    // The slotchange event does not fire again when the component is moved in the DOM
    if (this.wasDisconnected) this.debouncedSetupInput();
  }

  disconnectedCallback() {
    this.effects.disconnect();
    this.wasDisconnected = true;
  }

  private setupInput() {
    this.input = this.input ?? getSlottedElement(this.host, 'input[type="number"]');

    if (!this.input) return;

    this.isDisabled = this.input.disabled;
    this.small = this.input.classList.contains('form-control-sm');

    // step buttons may be disabled when the input loads
    this.updateStepButtonState();

    // step buttons may become disabled after the value is changed via keyboard / typing
    this.effects.addEventListener(this.input, 'input', this.updateStepButtonState);

    // step buttons may become disabled after the input attributes change
    this.inputObserver.observe(this.input, {
      attributes: true,
      attributeFilter: ['min', 'max', 'disabled'],
    });
  }

  private step(direction: 'up' | 'down') {
    const isIncrementing = direction === 'up';

    repeatOnLongPress(() => {
      const isAtBound = isIncrementing ? this.isAtMax : this.isAtMin;
      if (isAtBound) return;

      const needsClamp = isIncrementing ? this.isBelowMin : this.isAboveMax;

      if (needsClamp) {
        this.input.value = isIncrementing ? this.input.min : this.input.max;
      } else {
        const stepFn = isIncrementing ? this.input.stepUp : this.input.stepDown;
        stepFn.call(this.input);
      }

      this.input.dispatchEvent(new Event('input', { bubbles: true }));

      this.updateStepButtonState();
    });
  }

  private updateStepButtonState() {
    const hasInvalidRange = this.min && this.max && this.min > this.max;

    if (this.input.disabled || hasInvalidRange) {
      this.isIncrementDisabled = this.isDecrementDisabled = true;
    } else {
      this.isIncrementDisabled = this.isAtMax || this.isAboveMax;
      this.isDecrementDisabled = this.isAtMin || this.isBelowMin;
    }
  }

  render() {
    const areButtonsShown = !!this.input;

    return (
      <Host
        data-version={version}
        class={{
          'number-input-sm': this.small,
          'disabled': this.isDisabled,
        }}
      >
        {areButtonsShown && (
          <div
            aria-hidden="true"
            onPointerDown={() => this.step('down')}
            class={{ 'step-button': true, 'disabled': this.isDecrementDisabled }}
          >
            <post-icon name="minus"></post-icon>
          </div>
        )}
        <div class="input-container">
          <slot onSlotchange={() => this.debouncedSetupInput()}></slot>
        </div>
        {areButtonsShown && (
          <div
            aria-hidden="true"
            onPointerDown={() => this.step('up')}
            class={{ 'step-button': true, 'disabled': this.isIncrementDisabled }}
          >
            <post-icon name="plus"></post-icon>
          </div>
        )}
      </Host>
    );
  }
}
