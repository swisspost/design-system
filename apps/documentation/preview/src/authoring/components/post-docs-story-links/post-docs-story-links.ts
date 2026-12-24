import { LitElement, nothing, type TemplateResult } from 'lit';
import { html } from 'lit/static-html.js';
import { customElement, property, state } from 'lit/decorators.js';
import { Task } from '@lit/task';
import type { GlobalsChangeEvent } from '@shared/globals';
import type { DesignParameter } from '@preview/authoring/types/storybook';
import { globalsHost } from '@preview/integration/globals/globals-host';
import { getTitleFromPath } from '@preview/authoring/utils/story-titles';

interface StoriesMeta {
  id?: string;
  title?: string;
  parameters?: { design?: DesignParameter };
}

interface StoriesModule {
  default?: StoriesMeta;
}

interface IndexEntry {
  id: string;
  title: string;
  name: string;
  type: 'story' | 'docs';
  importPath: string;
}

const INDEX_PATH = '/index.json';
const SNAPSHOTS_TITLE = 'Snapshots';

let indexEntries: Promise<IndexEntry[]> | null = null;

function getIndexEntries(): Promise<IndexEntry[]> {
  indexEntries ??= fetch(INDEX_PATH)
    .then(response => {
      if (!response.ok) throw new Error(`Unable to load ${INDEX_PATH}: ${response.status}`);
      return response.json();
    })
    .then((index: { entries: Record<string, IndexEntry> }) => Object.values(index.entries))
    .catch((error: unknown) => {
      indexEntries = null;
      throw error;
    });
  return indexEntries;
}

function getDirectory(path: string): string {
  return path.substring(0, path.lastIndexOf('/'));
}

let instanceCount = 0;

@customElement('post-docs-story-links')
export class PostDocsStoryLinks extends LitElement {
  @property({ type: Object }) of: StoriesModule | string = {};

  @state() private devMode = globalsHost.current.mode === 'dev';

  private readonly snapshotsMenuId = `story-links-snapshots-${instanceCount++}`;

  // Snapshot stories live next to the stories they belong to, but their names
  // don't follow a fixed pattern.
  private readonly snapshotsTask = new Task(this, {
    task: async ([devMode, metaId, metaTitle]) => {
      if (!devMode || (!metaId && !metaTitle)) return [];

      const entries = await getIndexEntries();
      const story = entries.find(
        entry =>
          entry.type === 'story' &&
          (metaId ? entry.id.startsWith(`${metaId}--`) : entry.title === metaTitle),
      );
      if (!story) return [];

      const directory = getDirectory(story.importPath);
      return entries.filter(
        entry =>
          entry.type === 'story' &&
          entry.title === SNAPSHOTS_TITLE &&
          getDirectory(entry.importPath) === directory,
      );
    },
    args: () => [this.devMode, this.meta?.id, this.meta?.title] as const,
  });

  private get meta(): StoriesMeta | null {
    const of: StoriesModule = typeof this.of === 'string' ? JSON.parse(this.of) : this.of;
    return of?.default ?? null;
  }

  protected override createRenderRoot() {
    return this;
  }

  public override connectedCallback() {
    super.connectedCallback();
    globalsHost.addEventListener('globals-change', this.handleGlobalsChange);
  }

  public override disconnectedCallback() {
    super.disconnectedCallback();
    globalsHost.removeEventListener('globals-change', this.handleGlobalsChange);
  }

  private readonly handleGlobalsChange = (event: GlobalsChangeEvent) => {
    this.devMode = event.globals.mode === 'dev';
  };

  private renderSnapshotLinks(
    snapshots: readonly IndexEntry[],
    componentName: string,
  ): TemplateResult | typeof nothing {
    const getHref = (snapshot: IndexEntry) => `/iframe.html?id=${snapshot.id}&viewMode=story`;

    if (snapshots.length === 0) return nothing;

    // Show a simple link if there is just one snapshot.
    if (snapshots.length === 1) {
      return html`<a class="btn btn-secondary" href="${getHref(snapshots[0])}">
        <post-icon name="camerapicture"></post-icon>
        Snapshot
        <span class="visually-hidden"> for ${componentName}</span>
        <post-icon name="arrowright"></post-icon>
      </a>`;
    }

    // Otherwise show a menu for all the snapshots.
    return html`
      <post-menu-trigger for="${this.snapshotsMenuId}">
        <button class="btn btn-secondary" type="button">
          Snapshots
          <span class="visually-hidden"> for ${componentName}</span>
        </button>
      </post-menu-trigger>
      <post-menu id="${this.snapshotsMenuId}" label="${componentName} snapshots">
        ${snapshots.map(
          snapshot =>
            html`<post-menu-item
              ><a href="${getHref(snapshot)}">${snapshot.name}</a></post-menu-item
            >`,
        )}
      </post-menu>
    `;
  }

  protected override render(): TemplateResult | typeof nothing {
    const meta = this.meta;
    const designParameter = meta?.parameters?.design;
    const componentName = getTitleFromPath(meta?.title ?? '') ?? '';
    const snapshots = this.snapshotsTask.value ?? [];

    const figmaLink =
      designParameter?.type === 'figma' && designParameter?.url
        ? html`<a class="figma-link btn btn-secondary" href="${designParameter.url}">
            <img src="/assets/images/technologies/logo-figma.svg" aria-hidden="true" />
            <span>
              Figma Design
              <span class="visually-hidden"> for ${componentName} component</span>
            </span>
            <post-icon name="arrowright"></post-icon>
          </a>`
        : nothing;

    const snapshotLinks = this.renderSnapshotLinks(snapshots, componentName);

    return figmaLink === nothing && snapshotLinks === nothing
      ? nothing
      : html`<div class="d-flex flex-wrap gap-8">${figmaLink}${snapshotLinks}</div>`;
  }
}
