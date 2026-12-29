const FRAME_TIMEOUT = 16;

export function mockAnimationFrame() {
  vi.spyOn(globalThis, 'requestAnimationFrame').mockImplementation(callback =>
    Number(globalThis.setTimeout(() => callback(Date.now()), FRAME_TIMEOUT)),
  );

  vi.spyOn(globalThis, 'cancelAnimationFrame').mockImplementation(id =>
    globalThis.clearTimeout(id),
  );
}
