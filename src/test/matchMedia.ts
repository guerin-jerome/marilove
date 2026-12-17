import { vi } from 'vitest';

export function installMatchMedia(reducedMotion = false) {
  const query = Object.assign(new EventTarget(), {
    matches: reducedMotion,
    media: '(prefers-reduced-motion: reduce)',
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
  });
  vi.stubGlobal('matchMedia', vi.fn(() => query));
  return {
    change(matches: boolean) {
      query.matches = matches;
      query.dispatchEvent(new Event('change'));
    },
  };
}
