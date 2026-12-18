/**
 * Components that still cause a hydration error on `/ssr`, with the issue that tracks the fix.
 * They only show up as a warning. Every other hydration error fails the test, and so does an entry
 * here that no longer causes an error, so this list can only shrink.
 */
export const KNOWN_HYDRATION_ERRORS: Record<string, string> = {
  'post-banner': '#0',
  'post-autocomplete': '#9134',
  'post-collapsible-trigger': '#9132',
  'post-date-picker': '#9133',
  'post-language-menu-item': '#9135',
  'post-menu-item': '#9137',
  'post-menu-trigger': '#9136',
  'post-popover-trigger': '#9138',
  'post-side-navigation-trigger': '#9131',
  'post-tooltip-trigger': '#9139',
};
