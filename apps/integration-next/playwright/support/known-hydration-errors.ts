/**
 * Components that still cause a hydration error on `/ssr`, with the issue that tracks the fix.
 * They only show up as a warning. Every other hydration error fails the test, and so does an entry
 * here that no longer causes an error, so this list can only shrink.
 */
export const KNOWN_HYDRATION_ERRORS: Record<string, string> = {
  'post-autocomplete': '#8162',
  'post-collapsible-trigger': '#8162',
  'post-date-picker': '#8162',
  'post-language-menu-item': '#8162',
  'post-menu-item': '#8162',
  'post-menu-trigger': '#8162',
  'post-popover-trigger': '#8162',
  'post-side-navigation-trigger': '#8162',
  'post-tooltip-trigger': '#8162',
};
