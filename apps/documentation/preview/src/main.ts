import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import type { StorybookConfig } from '@storybook/web-components-vite';
import type { InlineConfig } from 'vite';
import { mergeConfig } from 'vite';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import { NODE_MODULES, PUBLIC_DIR } from '../../paths';

const require = createRequire(import.meta.url);

const config: StorybookConfig = {
  logLevel: 'info',

  core: {
    disableTelemetry: true,
  },

  framework: {
    name: getAbsolutePath('@storybook/web-components-vite'),
    options: {},
  },

  // MDX files inside `content-tabs/` folders are tab panel partials imported by a docs page, so they must not be indexed.
  stories: [
    './stories/*.mdx',
    './stories/**/!(content-tabs)/*.mdx',
    './stories/**/*.stories.@(ts|tsx)',
  ],

  addons: [
    {
      name: getAbsolutePath('@storybook/addon-docs'),
      options: {
        mdxPluginOptions: {
          mdxCompileOptions: {
            remarkPlugins: [remarkGfm],
            remarkRehypeOptions: {
              footnoteLabelTagName: 'span',
              footnoteLabelProperties: { className: ['visually-hidden'] },
            },
            rehypePlugins: [
              footnoteStyles,
              rehypeSlug,
              [
                rehypeAutolinkHeadings,
                {
                  content: {
                    type: 'element',
                    tagName: 'post-icon',
                    properties: { name: 'link' },
                  },
                  headingProperties: { className: 'post-docs-heading-link' },
                  behavior: 'wrap',
                },
              ],
            ],
          },
        },
      },
    },
    getAbsolutePath('@storybook/addon-links'),
    getAbsolutePath('@kurbar/storybook-addon-docs-stencil'),
  ],

  staticDirs: [
    {
      from: join(PUBLIC_DIR, 'assets'),
      to: '/assets',
    },
    {
      from: join(NODE_MODULES, '@swisspost/design-system-styles'),
      to: '/styles',
    },
    {
      from: join(NODE_MODULES, '@swisspost/design-system-icons/public/post-icons'),
      to: '/post-icons',
    },
  ],

  async viteFinal(config: InlineConfig) {
    return mergeConfig(config, {
      css: {
        devSourcemap: true,
        preprocessorOptions: {
          scss: {
            loadPaths: [NODE_MODULES],
          },
        },
      },
    });
  },

  features: {
    actions: false,
    backgrounds: false,
    highlight: false,
    outline: false,
    measure: false,
    viewport: false,
  },
};

export default config;

/** Applies the existing small-text utility to generated footnotes. */
function footnoteStyles() {
  return (tree: {
    children: Array<{
      type: string;
      tagName?: string;
      properties?: { dataFootnotes?: unknown; className?: string[] };
    }>;
  }) => {
    const footnotes = tree.children.find(
      node =>
        node.type === 'element' &&
        node.tagName === 'section' &&
        node.properties?.dataFootnotes !== undefined,
    );
    if (footnotes?.properties) {
      (footnotes.properties.className ??= []).push('small');
    }
  };
}

function getAbsolutePath(value: string): string {
  return dirname(require.resolve(join(value, 'package.json')));
}
