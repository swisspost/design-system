import type { ReactNode } from 'react';

interface Props {
  title: string;
  icon: string;
  collapsed?: boolean;
  children: ReactNode;
}

/**
 * A section of a "Usage" tab: an accordion item with an icon and a title.
 * Has to be placed inside a `<post-accordion>`.
 */
export default function UsageSection({ title, icon, collapsed, children }: Props) {
  return (
    <post-accordion-item collapsed={collapsed}>
      <span slot="header" className="d-flex align-items-center gap-16">
        <post-icon name={icon} className="w-32 h-32 flex-shrink-0" aria-hidden="true"></post-icon>
        {title}
      </span>
      {children}
    </post-accordion-item>
  );
}
