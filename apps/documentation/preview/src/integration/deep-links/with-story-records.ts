import type { Decorator } from '@storybook/web-components-vite';
import { recordStory } from './story-records';

/**
 * Records the current args of each story, for the canvas actions and deep
 * links.
 */
export const withStoryRecords: Decorator = (story, context) => {
  recordStory(context.id, {
    name: context.name,
    args: context.allArgs,
    initialArgs: context.initialArgs,
    argTypes: context.argTypes,
  });

  return story();
};
