import { HTMLInputMaskElement, MaskedDate, MaskedPattern } from 'imask';
import type { EventHandlers } from 'imask/esm/controls/mask-element';
import type { AppendFlags } from 'imask/esm/masked/base';

// Resolved lazily so that merely importing this module does not touch the browser-only
// `HTMLInputElement` global. Accessing it at module top-level crashes in Node/SSR
// environments (e.g. Next.js pre-rendering) with `HTMLInputElement is not defined`.
let cachedNativeValueDescriptor: PropertyDescriptor | undefined;
function nativeValueDescriptor(): PropertyDescriptor {
  cachedNativeValueDescriptor ??= Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    'value',
  );
  return cachedNativeValueDescriptor;
}

// iMask adapter that bypasses the instance-level `input.value` override (which returns ISO strings)
// so iMask always works with locale-formatted display text.
export class NativeInputMaskElement extends HTMLInputMaskElement {
  allowEvents = false;

  private _inputEventSuppressor = (e: Event) => {
    if (this.allowEvents) return;
    if (!e.isTrusted) e.stopImmediatePropagation();
  };

  override get value(): string {
    return nativeValueDescriptor().get.call(this.input);
  }

  override set value(val: string) {
    nativeValueDescriptor().set.call(this.input, val);
  }

  override bindEvents(handlers: EventHandlers): void {
    this.input.addEventListener('input', this._inputEventSuppressor, true);
    super.bindEvents(handlers);

    // Let the mask handle the event in the capture phase, before any other listener on the input.
    // Listeners added before this component loads (e.g. by Angular's ngModel) would otherwise read
    // `input.value` while it still contains a character that the mask is about to reject.
    this.input.removeEventListener('input', this._onInput);
    this.input.addEventListener('input', this._onInput, true);
  }

  override unbindEvents(): void {
    this.input.removeEventListener('input', this._inputEventSuppressor, true);
    this.input.removeEventListener('input', this._onInput, true);
    super.unbindEvents();
  }
}

/**
 * Date mask that lets the user type a new date over an existing one.
 * After each typed digit, iMask puts the rest of the old date back behind it (`flags.tail`). On the way from
 * 30.04.2026 to 31.05.2026, this gives 31.04.2026, which does not exist. Such a date must not be rejected,
 * because the user is not done typing. It is checked with the last typed digit or when the field loses focus.
 */
export class OverwritableMaskedDate extends MaskedDate {
  override doValidate(flags: AppendFlags): boolean {
    return flags?.tail
      ? MaskedPattern.prototype.doValidate.call(this, flags)
      : super.doValidate(flags);
  }

  override maskEquals(mask: unknown): boolean {
    return mask === OverwritableMaskedDate || super.maskEquals(mask);
  }
}

export function getNativeValue(input: HTMLInputElement): string {
  return nativeValueDescriptor().get.call(input);
}

export function setNativeValue(input: HTMLInputElement, val: string): void {
  nativeValueDescriptor().set.call(input, val);
}
