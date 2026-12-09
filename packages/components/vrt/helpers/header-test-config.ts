import { Page } from '@playwright/test';
import {
  openBurgerMenu,
  openMegadropdown,
  closeMegadropdown,
  openLanguageMenu,
  openUserMenu,
  scrollPageDown,
  scrollMainNavToEnd,
  hoverMegadropdownTitleLink,
  focusMegadropdownLink,
  scrollMegadropdownInner,
  focusLanguageListItem,
  openSideNav,
} from './header-test-helpers';

/**
 * Breakpoints for visual tests
 */
export const TEST_BREAKPOINTS = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'tablet', width: 780, height: 1024 },
  { name: 'mobile', width: 375, height: 667 },
] as const;

export type BreakpointName = (typeof TEST_BREAKPOINTS)[number]['name'];

/**
 * Handler type definitions
 */
export type StateHandler = (page: Page) => Promise<void>;

/**
 * State handlers
 */
export const STATE_HANDLERS = {
  'megadropdown-open': async (page: Page) => {
    await openMegadropdown(page, 'letters');
  },

  'language-open': async (page: Page) => {
    await openLanguageMenu(page);
  },

  'user-menu-open': async (page: Page) => {
    await openUserMenu(page);
  },

  'first-level-opened': async (page: Page) => {
    await openBurgerMenu(page);
  },

  'second-level-opened': async (page: Page) => {
    await openBurgerMenu(page);
    await openMegadropdown(page, 'letters');
  },

  'scrolled': async (page: Page) => {
    await scrollPageDown(page);
  },

  'scrolled-megadropdown-open': async (page: Page) => {
    await scrollPageDown(page);
    await openMegadropdown(page, 'letters');
  },

  'scrolled-first-level-opened': async (page: Page) => {
    await scrollPageDown(page);
    await openBurgerMenu(page);
  },

  'scrolled-second-level-opened': async (page: Page) => {
    await scrollPageDown(page);
    await openBurgerMenu(page);
    await openMegadropdown(page, 'letters');
  },

  'mainnav-overflow-scrolled': async (page: Page) => {
    await scrollMainNavToEnd(page);
  },

  'megadropdown-title-hover': async (page: Page) => {
    await openMegadropdown(page, 'letters');
    await hoverMegadropdownTitleLink(page, 'letters');
  },

  'megadropdown-link-focus': async (page: Page) => {
    await openMegadropdown(page, 'letters');
    await focusMegadropdownLink(page, 'letters');
  },

  'megadropdown-inner-scrolled': async (page: Page) => {
    await openBurgerMenu(page);
    await openMegadropdown(page, 'letters');
    await scrollMegadropdownInner(page, 'letters');
  },

  // The language menu only uses the list variant inside the burger menu
  'language-list-focus': async (page: Page) => {
    await openBurgerMenu(page);
    await focusLanguageListItem(page);
  },

  'side-nav-open': async (page: Page) => {
    await openSideNav(page);
  },
} satisfies Record<string, StateHandler>;

/**
 * Union of all defined state names, derived from the handlers above so the
 * test matrix below can only reference states that actually have a handler.
 */
export type StateName = keyof typeof STATE_HANDLERS;

/**
 * Cleanup handlers for interactions that need closing
 */
const closeLettersMegadropdown = (page: Page) => closeMegadropdown(page, 'letters');

export const CLEANUP_HANDLERS: Partial<Record<StateName, StateHandler>> = {
  'megadropdown-open': closeLettersMegadropdown,
  'second-level-opened': closeLettersMegadropdown,
  'scrolled-megadropdown-open': closeLettersMegadropdown,
  'scrolled-second-level-opened': closeLettersMegadropdown,
  'megadropdown-title-hover': closeLettersMegadropdown,
  'megadropdown-link-focus': closeLettersMegadropdown,
  'megadropdown-inner-scrolled': closeLettersMegadropdown,
};

/**
 * Configuration interfaces
 */
interface BreakpointConfig {
  states: readonly StateName[];
}

interface VariantConfig {
  desktop: BreakpointConfig;
  tablet: BreakpointConfig;
  mobile: BreakpointConfig;
}

/**
 * Shared state groups
 */
const LOGGED_IN_STATES = ['user-menu-open'] as const;

const SCROLLED_ONLY_STATES = ['scrolled'] as const;

const LANGUAGE_AND_SCROLL_STATES = ['language-open', 'scrolled'] as const;

const PORTAL_DESKTOP_LOGGED_OUT_STATES = [
  'megadropdown-open',
  'language-open',
  'scrolled',
  'scrolled-megadropdown-open',
] as const;

const MICROSITE_DESKTOP_LOGGED_OUT_STATES = [
  'megadropdown-open',
  'scrolled',
  'scrolled-megadropdown-open',
] as const;

const BURGER_FLOW_STATES = [
  'first-level-opened',
  'second-level-opened',
  'scrolled',
  'scrolled-first-level-opened',
  'scrolled-second-level-opened',
] as const;

const BURGER_FLOW_NO_SECOND_LEVEL_STATES = [
  'first-level-opened',
  'scrolled',
  'scrolled-first-level-opened',
] as const;

const PORTAL_MAINNAV_OVERFLOW_DESKTOP_STATES = ['mainnav-overflow-scrolled'] as const;

const PORTAL_MEGADROPDOWN_REGRESSION_DESKTOP_STATES = [
  'megadropdown-open',
  'megadropdown-title-hover',
  'megadropdown-link-focus',
] as const;

const PORTAL_BURGER_REGRESSION_TABLET_STATES = [
  'second-level-opened',
  'language-list-focus',
] as const;

// The megadropdown content only overflows on mobile, on tablet it fits without scrolling
const PORTAL_BURGER_REGRESSION_MOBILE_STATES = [
  ...PORTAL_BURGER_REGRESSION_TABLET_STATES,
  'megadropdown-inner-scrolled',
] as const;

const ONLINE_SERVICE_DESKTOP_STATES = ['megadropdown-open', 'user-menu-open'] as const;

const ONLINE_SERVICE_BURGER_STATES = ['first-level-opened', 'user-menu-open'] as const;

const APPLICATION_SIDENAV_STATES = ['side-nav-open'] as const;

/**
 * Helper for composing state configurations across breakpoints
 */
const stateComposeHelper = (
  desktop: readonly StateName[],
  tablet?: readonly StateName[],
  mobile?: readonly StateName[],
) => ({
  desktop: { states: desktop },
  tablet: { states: tablet ?? desktop },
  mobile: { states: mobile ?? tablet ?? desktop },
});

/**
 * Test configuration
 */
export const TEST_MATRIX: Record<string, VariantConfig> = {
  'portal-loggedout': stateComposeHelper(PORTAL_DESKTOP_LOGGED_OUT_STATES, BURGER_FLOW_STATES),
  'portal-loggedin': stateComposeHelper(LOGGED_IN_STATES),
  'microsite-loggedout': stateComposeHelper(
    MICROSITE_DESKTOP_LOGGED_OUT_STATES,
    BURGER_FLOW_STATES,
  ),
  'microsite-loggedin': stateComposeHelper(LOGGED_IN_STATES),
  'jobs-loggedout': stateComposeHelper(SCROLLED_ONLY_STATES, BURGER_FLOW_NO_SECOND_LEVEL_STATES),
  'jobs-loggedin': stateComposeHelper(LOGGED_IN_STATES),
  'onepager': stateComposeHelper(SCROLLED_ONLY_STATES, LANGUAGE_AND_SCROLL_STATES),
  'application-compact': stateComposeHelper(SCROLLED_ONLY_STATES, LANGUAGE_AND_SCROLL_STATES),
  'application-condensed': stateComposeHelper(SCROLLED_ONLY_STATES, LANGUAGE_AND_SCROLL_STATES),
  'portal-overflow': stateComposeHelper(PORTAL_MAINNAV_OVERFLOW_DESKTOP_STATES, [], []),
  'portal-regression': stateComposeHelper(
    PORTAL_MEGADROPDOWN_REGRESSION_DESKTOP_STATES,
    PORTAL_BURGER_REGRESSION_TABLET_STATES,
    PORTAL_BURGER_REGRESSION_MOBILE_STATES,
  ),
  'online-service': stateComposeHelper(ONLINE_SERVICE_DESKTOP_STATES, ONLINE_SERVICE_BURGER_STATES),
  'application-sidenav': stateComposeHelper([], APPLICATION_SIDENAV_STATES),
  'slots-minimal': stateComposeHelper([]),
};
