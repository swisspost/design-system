let cachedNativeValueDescriptor: PropertyDescriptor | undefined;

function nativeValueDescriptor(): PropertyDescriptor {
  cachedNativeValueDescriptor ??= Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    'value',
  );
  return cachedNativeValueDescriptor;
}

export function createNativeValueProxy(input: HTMLInputElement): HTMLInputElement {
  return new Proxy(input, {
    get(target, property) {
      if (property === 'value') return nativeValueDescriptor().get.call(target);

      const value = Reflect.get(target, property, target);
      return typeof value === 'function' ? value.bind(target) : value;
    },
    set(target, property, value) {
      if (property === 'value') {
        nativeValueDescriptor().set.call(target, value);
        return true;
      }

      return Reflect.set(target, property, value, target);
    },
  });
}

export function getNativeValue(input: HTMLInputElement): string {
  return nativeValueDescriptor().get.call(input);
}

export function setNativeValue(input: HTMLInputElement, val: string): void {
  nativeValueDescriptor().set.call(input, val);
}
