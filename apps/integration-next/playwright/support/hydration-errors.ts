import type { Browser, Page } from '@playwright/test';
import { blockKlpPlatform } from './klp-platform';

export type HydrationOffenders = {
  /** Tag names of the `post-` components the hydration diff points at. */
  components: string[];
  /** Whether the diff holds changes that no `post-` component is responsible for. */
  hasUnattributedChanges: boolean;
};

type DiffLine = { changed: boolean; indent: number; text: string };

/**
 * Reads the component tree diff React puts in a hydration error. Lines starting with `-` or `+`
 * are the mismatches; the closest `<post-*>` element around such a line is the component to blame.
 */
export function findHydrationOffenders(message: string): HydrationOffenders {
  const lines = message.split('\n');
  const diffStart = lines.findIndex(line => line.includes('react.dev/link/hydration-mismatch'));

  const diff = lines
    .slice(diffStart + 1)
    .filter(line => /^[ +-] *\S/.test(line))
    .map<DiffLine>(line => ({
      changed: line[0] !== ' ',
      indent: line.length - line.slice(1).trimStart().length - 1,
      text: line.slice(1).trim(),
    }));

  const components = new Set<string>();
  let hasUnattributedChanges = diffStart < 0 || diff.every(line => !line.changed);

  diff.forEach((line, index) => {
    if (!line.changed) return;

    const tag = findClosestComponent(diff, index);
    if (tag) components.add(tag);
    else hasUnattributedChanges = true;
  });

  return { components: [...components], hasUnattributedChanges };
}

function findClosestComponent(diff: DiffLine[], index: number): string | undefined {
  const getTag = (text: string) => /^<(post-[a-z0-9-]+)/.exec(text)?.[1];

  // A whole element that is only there on one side
  const own = getTag(diff[index].text);
  if (own) return own;

  // Otherwise walk up through the parents
  let indent = diff[index].indent;
  for (let i = index - 1; i >= 0; i--) {
    if (diff[i].indent >= indent) continue;
    indent = diff[i].indent;

    const tag = getTag(diff[i].text);
    if (tag) return tag;
  }

  return undefined;
}

/**
 * Loads the page in a fresh browser context and returns the hydration errors React reports for it.
 * A fresh context, because some errors only occur with a cold cache (the components upgrade
 * before React hydrates). Resolves as soon as the page has been hydrated, no fixed waiting needed.
 */
export async function loadAndCollectHydrationErrors(
  browser: Browser,
  baseURL: string | undefined,
  url: string,
): Promise<string[]> {
  const context = await browser.newContext({ baseURL });
  const page = await context.newPage();
  const errors: string[] = [];

  // React throws when elements differ, and only logs when attributes of matching elements differ.
  const isHydrationError = (message: string) =>
    /^(Hydration failed|A tree hydrated but some attributes)/.test(message);
  page.on('pageerror', error => {
    if (error.name === 'Error' && isHydrationError(error.message)) errors.push(error.message);
  });
  page.on('console', message => {
    if (message.type() === 'error' && isHydrationError(message.text())) errors.push(message.text());
  });

  try {
    await blockKlpPlatform(page);
    await trackReactCommits(page);
    await page.goto(url);
    // React reports hydration errors while committing, so the first commit is the earliest safe point.
    await page.waitForFunction(() => (window as HydrationWindow).__reactCommits?.length);
    await page.waitForLoadState('networkidle');
  } finally {
    await context.close();
  }

  return errors;
}

type HydrationWindow = Window & { __reactCommits?: number[] };

/** Makes React announce its commits. Has to be called before the first navigation. */
async function trackReactCommits(page: Page) {
  await page.addInitScript(() => {
    const commits: number[] = [];
    (window as HydrationWindow).__reactCommits = commits;

    // The same hook the React DevTools use.
    Object.assign(window, {
      __REACT_DEVTOOLS_GLOBAL_HOOK__: {
        supportsFiber: true,
        renderers: new Map(),
        inject: () => 1,
        checkDCE: () => undefined,
        onScheduleFiberRoot: () => undefined,
        onCommitFiberRoot: () => commits.push(performance.now()),
        onCommitFiberUnmount: () => undefined,
        onPostCommitFiberRoot: () => undefined,
      },
    });
  });
}
