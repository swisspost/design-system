/** Request header the proxy passes the `?exclude=` components on in. */
export const EXCLUDED_COMPONENTS_HEADER = 'x-excluded-components';

const TAG_NAME = /^post-[a-z0-9-]+$/;

/**
 * Tag names of the components to leave out of the page, from the values of `?exclude=post-a,post-b`
 * and/or repeated `?exclude=post-a&exclude=post-b`. Anything that is not a `post-` tag name is ignored.
 */
export function getExcludedComponents(excludeParams: string | readonly string[] = []): string[] {
  return [excludeParams]
    .flat()
    .flatMap(value => value.split(','))
    .map(value => value.trim().toLowerCase())
    .filter(value => TAG_NAME.test(value));
}

export const serializeExcludedComponents = (tags: readonly string[]) => tags.join(',');

export const deserializeExcludedComponents = (value: string | null | undefined): string[] =>
  (value ?? '').split(',').filter(value => TAG_NAME.test(value));
