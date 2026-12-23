import { PACKAGE_TAG_PREFIX, STATUS_TAG_PREFIX } from '@shared/tags';
import { packages } from '@preview/authoring/data/packages';
import { MetaComponent } from '@preview/authoring/types/storybook';
import {
  PostIcon,
  PostTooltip,
  PostTooltipTrigger,
} from '@swisspost/design-system-components-react';

export default function StoryTags({ meta }: { meta: MetaComponent }) {
  const newTag = meta.tags.includes(`${STATUS_TAG_PREFIX}new`) ? (
    <PostTooltipTrigger for="new-badge">
      <span className="tag tag-sm">
        <span aria-hidden>New</span>
        <span className="visually-hidden">New component in v10</span>
      </span>
      <PostTooltip id="new-badge" placement="bottom">
        <p>
          This component has been added to the Design System recently. If you experience any bugs or
          want to give feedback, please{' '}
          <a href="https://github.com/swisspost/design-system/issues">open an issue on GitHub</a>.
        </p>
      </PostTooltip>
    </PostTooltipTrigger>
  ) : null;

  const experimentalTag = meta.tags.includes(`${STATUS_TAG_PREFIX}experimental`) ? (
    <span className="tag tag-sm tag-warning">
      <PostIcon name="labexperiment" aria-hidden="true"></PostIcon>
      Experimental
    </span>
  ) : null;

  const tags = [newTag, experimentalTag];

  for (const tag of meta.tags) {
    if (!tag.startsWith(PACKAGE_TAG_PREFIX)) continue;

    const id = tag.slice(PACKAGE_TAG_PREFIX.length);
    const data = packages[id];

    if (!data) continue;

    tags.push(
      <a
        key={id}
        href={data.links.docs.href}
        className="palette palette-alternate d-inline-flex rounded-4 mt-0 mb-24 text-decoration-none"
        aria-label={data.links.docs.ariaLabel}
      >
        <span className="tag tag-sm">
          <PostIcon name="parcel"></PostIcon>
          {data.npmName}
        </span>
      </a>,
    );
  }

  return tags.length > 1 ? <div className="d-flex gap-8">{tags}</div> : tags;
}
