import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { test } from '@playwright/test';

export type KnownHydrationError = { component: string; issue: string };

/**
 * Shows hydration errors we already know about without failing the test. The report annotation is
 * for the HTML report, the file is picked up by the CI workflow to annotate the pull request.
 */
export function reportKnownHydrationErrors(errors: KnownHydrationError[]) {
  if (errors.length === 0) return;

  test.info().annotations.push({
    type: 'Warning',
    description: `Known hydration errors:\n${errors.map(formatError).join('\n')}`,
  });

  const file = path.join(test.info().project.outputDir, 'known-hydration-errors.json');
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(errors, null, 2));

  function formatError(error: KnownHydrationError) {
    return `<${error.component}> ${error.issue}`;
  }
}
