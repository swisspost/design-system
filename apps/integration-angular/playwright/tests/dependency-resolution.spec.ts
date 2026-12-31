import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { test, expect } from '@playwright/test';

const app = createRequire(resolve('package.json'));

for (const [library, major] of [
  ['primeng', 21],
  ['@openng/optimus-ui', 22],
] as const) {
  test(`${library} resolves its compatible CDK with the app's Angular`, () => {
    const libraryRequire = createRequire(app.resolve(`${library}/package.json`));
    const cdk = createRequire(libraryRequire.resolve('@angular/cdk/package.json'));
    expect(Number(cdk('@angular/cdk/package.json').version.split('.')[0])).toBe(major);
    expect(cdk.resolve('@angular/core')).toBe(app.resolve('@angular/core'));
  });
}
