type LinkConfig = {
  type: 'mailto' | 'url';
  // Email address for 'mailto', base URL for 'url'.
  target: string;
  // Query parameters, encoded by `createLink`.
  urlProps?: Record<string, string>;
};

function createLink({ type, target, urlProps = {} }: LinkConfig): string {
  const query = Object.entries(urlProps)
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join('&');

  const link = type === 'mailto' ? `mailto:${target}` : target;
  if (!query) return link;

  // A 'url' target can already contain query parameters.
  const separator = link.includes('?') ? '&' : '?';
  return `${link}${separator}${query}`;
}

export const ORDER_ICON_LINK = createLink({
  type: 'mailto',
  target: 'design-system@post.ch',
  urlProps: {
    subject: 'I need an icon',
    body: [
      'I need an icon: Write here if you need a V1 or V2 icon or both',
      'Function of the icon: Describe the function here',
      'Release date: When do you need to go live?',
      'Reference: Upload a reference icon if you have one',
    ].join('\n'),
  },
});

export const ACCESSIBILITY_QUICK_CHECK_LINK = createLink({
  type: 'mailto',
  target: 'design-system@post.ch',
  urlProps: {
    subject: 'Accessibility Quick Check',
    body: [
      'User journeys or pages to check:',
      'Application URL:',
      'Access information:',
      'Report findings to:',
    ].join('\n\n'),
  },
});

export const SUPPORT_CHANNEL_LINK = createLink({
  type: 'url',
  target:
    'https://teams.microsoft.com/l/channel/19%3Ae7fa68fb13eb40b4bf4604edea5f4b3e%40thread.tacv2/%F0%9F%9A%91%20Support',
  urlProps: {
    groupId: '123c7c9e-052a-40e6-98d3-6cc6d46bad0a',
    tenantId: '3ae7c479-0cf1-47f4-8f84-929f364eff67',
  },
});

export const GITHUB_ISSUES_LINK = createLink({
  type: 'url',
  target: 'https://github.com/swisspost/design-system/issues',
});
