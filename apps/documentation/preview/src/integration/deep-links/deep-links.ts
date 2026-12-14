import type { Args } from '@storybook/web-components-vite';
import type { Channel } from 'storybook/internal/channels';
import type { StrictInputType } from 'storybook/internal/types';
import { DOCS_RENDERED, STORY_RENDERED, UPDATE_STORY_ARGS } from 'storybook/internal/core-events';
import { addons } from 'storybook/preview-api';
import { parseArgs } from './story-urls';
import { getStoryRecord } from './story-records';

export const STORY_ANCHOR_PREFIX = 'story--';

// The story blocks of a docs page. Their id is the anchor `story--<id>`.
const STORY_BLOCK_SELECTOR = `[data-story-block][id^="${STORY_ANCHOR_PREFIX}"]`;

/**
 * Applies the args of a deep link (`?story=<story>&args=<args>`) to the story
 * it names, once its docs page or its story view has rendered.
 */
export function startApplyingDeepLinks(): void {
  const isDocsView = new URLSearchParams(location.search).get('viewMode') === 'docs';

  addons.ready().then(channel => {
    if (isDocsView) {
      channel.on(DOCS_RENDERED, () => applyDeepLink(channel));
      return;
    }

    // Applying the args renders the story again, so they are applied once.
    channel.once(STORY_RENDERED, (storyId: string) => applyStoryViewDeepLink(channel, storyId));
  });
}

/**
 * The story segment of a story id, e.g. `default` for
 * `components-button--default`.
 */
function toStorySlug(storyId: string): string {
  return storyId.split('--').at(-1) ?? storyId;
}

export function getPageStoryIds(root: ParentNode = document): string[] {
  return Array.from(root.querySelectorAll(STORY_BLOCK_SELECTOR), element =>
    element.id.slice(STORY_ANCHOR_PREFIX.length),
  );
}

function applyDeepLink(channel: Channel) {
  const params = new URLSearchParams(location.search);
  const story = params.get('story');
  const args = params.get('args');
  if (!story || !args) return;

  // An exact id wins over a story that merely shares the name of another.
  const storyIds = getPageStoryIds();
  const storyId = storyIds.includes(story) ? story : storyIds.find(id => matchesStory(id, story));
  if (storyId) updateStoryArgs(channel, storyId, parseArgs(args));
}

// Storybook applies the args of a story view's URL itself, but drops those it
// can't map to an arg type: args without controls, and the component props,
// which the docgen types as `other`. So only these are applied here, also
// without `story`, as in the links of "View full screen".
// TODO: Reconsider with Storybook 11, which keeps `other` args. Only args
//   that `controls.include`/`exclude` filter out would still be dropped.
function applyStoryViewDeepLink(channel: Channel, storyId: string) {
  const params = new URLSearchParams(location.search);
  const story = params.get('story');
  const args = params.get('args');
  if (!args || (story && !matchesStory(storyId, story))) return;

  const argTypes = getStoryRecord(storyId)?.argTypes ?? {};
  const droppedArgs = Object.fromEntries(
    Object.entries(parseArgs(args)).filter(([key, value]) =>
      isDroppedByStorybook(value, argTypes[key]),
    ),
  );
  updateStoryArgs(channel, storyId, droppedArgs);
}

const MAPPED_TYPES = new Set(['string', 'number', 'boolean', 'enum', 'array', 'object']);

/**
 * Whether Storybook drops a URL arg, as `mapArgsToTypes` does in
 * `storybook/src/preview-api/modules/store/args.ts` (Storybook 9.1).
 */
function isDroppedByStorybook(value: unknown, argType: StrictInputType | undefined): boolean {
  if (!argType) return true;
  if (value === null || value === undefined || !argType.type || argType.mapping) return false;

  return !MAPPED_TYPES.has(argType.type.name);
}

function updateStoryArgs(channel: Channel, storyId: string, updatedArgs: Args) {
  // The args are updated like the controls do, so that the controls show them
  // and stories rendered in their own iframe receive them too.
  if (Object.keys(updatedArgs).length > 0) {
    channel.emit(UPDATE_STORY_ARGS, { storyId, updatedArgs });
  }
}

// Links name the story by its id. Older links name it by its slug or name,
// e.g. `story=Default`.
function matchesStory(storyId: string, wanted: string): boolean {
  if (storyId === wanted) return true;

  const simplify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, '');
  const target = simplify(wanted);
  const name = getStoryRecord(storyId)?.name;

  return target === simplify(toStorySlug(storyId)) || (!!name && target === simplify(name));
}
