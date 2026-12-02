/**
 * Keeps the controls of a docs page in sync with the stories it renders in an iframe.
 *
 * Stories with `docs.story.inline: false` are rendered in their own `iframe.html` inside the docs page.
 * Storybook only sends the control changes to the docs page itself, so the story in the iframe never updates.
 *
 * This helper connects the two windows with `postMessage`:
 * - the docs page sends the current args of a story to every iframe rendering that story,
 * - the iframe applies the received args to its story and asks for the current args once the story is ready,
 *   so iframes that load late or reload still show the current state of the controls.
 *
 * The args only flow from the docs page to the iframe.
 * Storybook forwards every event of the iframe channel to the docs page, so when the controls change quickly
 * (e.g. while typing) these events arrive after newer values. To keep them from overwriting the newer values:
 * - the iframe applies the args with its preview directly, instead of emitting `UPDATE_STORY_ARGS`,
 * - the docs page always sends the args of its own story store, not the args of the event it receives.
 */
import type { Args } from '@storybook/web-components-vite';
import type { Channel } from 'storybook/internal/channels';
import { STORY_ARGS_UPDATED, STORY_PREPARED } from 'storybook/internal/core-events';
import { addons } from 'storybook/preview-api';

const ARGS_UPDATE = 'post-docs:story-args-update';
const ARGS_REQUEST = 'post-docs:story-args-request';

interface TransferableArgs {
  args: Args;
  // Keys that cannot be sent with postMessage (e.g. actions), the child must keep its own values
  omittedKeys: string[];
}

interface ArgsUpdateMessage extends TransferableArgs {
  type: typeof ARGS_UPDATE;
  storyId: string;
}

interface ArgsRequestMessage {
  type: typeof ARGS_REQUEST;
  storyId: string;
}

// The parts of the Storybook preview (`window.__STORYBOOK_PREVIEW__`) used by this helper
interface StorybookPreview {
  storyStoreValue?: { args: { get(storyId: string): Args } };
  onUpdateArgs(update: { storyId: string; updatedArgs: Args }): Promise<void>;
}

// Key of the args last sent for each story, so the same args are not sent twice
const sentArgsKeys = new Map<string, string>();

function isMessage<T extends ArgsUpdateMessage | ArgsRequestMessage>(
  data: unknown,
  type: T['type'],
): data is T {
  const message = data as T | null;
  return message?.type === type && typeof message.storyId === 'string';
}

function getViewMode(win: Window): string | null {
  try {
    return new URLSearchParams(win.location.search).get('viewMode');
  } catch {
    // The window belongs to another origin
    return null;
  }
}

function getPreview(): StorybookPreview | undefined {
  return (window as Window & { __STORYBOOK_PREVIEW__?: StorybookPreview }).__STORYBOOK_PREVIEW__;
}

// The args currently stored for a story, read synchronously so they are never outdated
function getStoredArgs(storyId: string): Args | undefined {
  try {
    return getPreview()?.storyStoreValue?.args.get(storyId);
  } catch {
    // The story is not loaded yet
    return undefined;
  }
}

function toTransferableArgs(args: Args): TransferableArgs {
  const transferable: TransferableArgs = { args: {}, omittedKeys: [] };

  Object.entries(args).forEach(([key, value]) => {
    try {
      structuredClone(value);
      transferable.args[key] = value;
    } catch {
      transferable.omittedKeys.push(key);
    }
  });

  return transferable;
}

// Sorted keys, so that the same args always produce the same key
function toKey(args: Args): string {
  return JSON.stringify(args, (_, value: unknown) => {
    if (value === undefined) return '__undefined__';
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      const entries = Object.entries(value as Record<string, unknown>);
      entries.sort(([a], [b]) => a.localeCompare(b));
      return Object.fromEntries(entries);
    }
    return value;
  });
}

function getStoryIframes(storyId: string): HTMLIFrameElement[] {
  return Array.from(document.querySelectorAll('iframe')).filter(iframe => {
    try {
      return new URL(iframe.src, window.location.href).searchParams.get('id') === storyId;
    } catch {
      return false;
    }
  });
}

function postArgs(target: Window | null, storyId: string, { args, omittedKeys }: TransferableArgs) {
  if (!target) return;

  const message: ArgsUpdateMessage = { type: ARGS_UPDATE, storyId, args, omittedKeys };
  try {
    target.postMessage(message, window.location.origin);
  } catch (error) {
    console.warn(`Unable to send the args of the story "${storyId}" to its iframe.`, error);
  }
}

// Runs in the docs page
function setupParent(channel: Channel) {
  channel.on(STORY_ARGS_UPDATED, ({ storyId }: { storyId: string }) => {
    if (getViewMode(window) !== 'docs') return;

    // The event can also come from an iframe and contain outdated args, the store is always up to date
    const args = getStoredArgs(storyId);
    if (!args) return;

    const transferable = toTransferableArgs(args);
    const key = toKey(transferable.args);
    if (sentArgsKeys.get(storyId) === key) return;

    sentArgsKeys.set(storyId, key);
    getStoryIframes(storyId).forEach(iframe =>
      postArgs(iframe.contentWindow, storyId, transferable),
    );
  });

  window.addEventListener('message', (event: MessageEvent) => {
    if (event.origin !== window.location.origin) return;
    if (!isMessage<ArgsRequestMessage>(event.data, ARGS_REQUEST)) return;

    const { storyId } = event.data;
    const isStoryIframe = getStoryIframes(storyId).some(
      iframe => iframe.contentWindow === event.source,
    );
    const args = getStoredArgs(storyId);

    if (isStoryIframe && args) postArgs(event.source as Window, storyId, toTransferableArgs(args));
  });
}

// Runs in the story iframe
function setupChild(channel: Channel) {
  // `window.parent === window` is not checked on purpose, Cypress rewrites this comparison in tests
  const params = new URLSearchParams(window.location.search);
  const storyId = params.get('id');
  if (!storyId || params.get('viewMode') !== 'story') return;

  window.addEventListener('message', (event: MessageEvent) => {
    if (event.source !== window.parent || event.origin !== window.location.origin) return;
    if (!isMessage<ArgsUpdateMessage>(event.data, ARGS_UPDATE)) return;
    if (event.data.storyId !== storyId) return;

    // The args are requested again once the story is prepared, so early messages can be ignored
    const currentArgs = getStoredArgs(storyId);
    if (!currentArgs) return;

    const { args, omittedKeys } = event.data;
    const updatedArgs: Args = { ...args };

    // Storybook deletes args set to `undefined`, so a reset arg is missing instead of undefined
    Object.keys(currentArgs)
      .filter(key => !(key in args) && !omittedKeys.includes(key))
      .forEach(key => (updatedArgs[key] = undefined));

    const unchanged = Object.keys(updatedArgs).every(
      key => toKey({ value: updatedArgs[key] }) === toKey({ value: currentArgs[key] }),
    );
    if (unchanged) return;

    // Emitting `UPDATE_STORY_ARGS` would also send the args to the docs page and overwrite newer values there
    getPreview()
      ?.onUpdateArgs({ storyId, updatedArgs })
      .catch((error: unknown) => {
        console.warn(`Unable to update the args of the story "${storyId}".`, error);
      });
  });

  channel.on(STORY_PREPARED, ({ id }: { id: string }) => {
    if (id !== storyId || getViewMode(window.parent) !== 'docs') return;

    const message: ArgsRequestMessage = { type: ARGS_REQUEST, storyId };
    window.parent.postMessage(message, window.location.origin);
  });
}

addons.ready().then(channel => {
  setupParent(channel);
  setupChild(channel);
});
