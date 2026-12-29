import { h, render } from '@stencil/vitest';
import '../../../components/post-klp-login-widget/post-klp-login-widget';

describe('decorated props in spec pages', () => {
  it.each(['first', 'second', 'third'])(
    'reaches the %s render of a component with required props',
    async label => {
      const page = await render(
        h('post-klp-login-widget', {
          'service': label,
          'text-current-user': 'Currently signed in: {user}',
          'text-user-links': 'User links',
        }),
        { waitForReady: false },
      );
      await (
        page.root as HTMLElement & { componentOnReady?: () => Promise<unknown> }
      ).componentOnReady?.();
      await page.waitForChanges();

      if (!page.instance) throw new Error('The rendered widget instance is unavailable.');

      expect(page.instance.service).toBe(label);
    },
  );
});
