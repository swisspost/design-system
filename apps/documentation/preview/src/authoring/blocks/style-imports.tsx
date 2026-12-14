import { useSyncExternalStore } from 'react';
import { Source } from '@storybook/addon-docs/blocks';
import { PostIcon } from '@swisspost/design-system-components-react';
import { globalsHost } from '@preview/integration/globals/globals-host';

interface FeatureDefinition {
  description: string;
  stylesheets: string[];
}

const FEATURE_DEFINITIONS = {
  'icon-button': {
    description: 'required if you use icon-only buttons',
    stylesheets: ['components/icon-button'],
  },
  'form-hint': {
    description: 'required if you use form hints',
    stylesheets: ['components/form-hint'],
  },
  'validation': {
    description: 'required if you use validation feedbacks',
    stylesheets: ['components/validation', 'icons/signal-icons'],
  },
  'signal-icons': {
    description: 'required for the status icons (info, success, warning, error)',
    stylesheets: ['icons/signal-icons'],
  },
} satisfies Record<string, FeatureDefinition>;

type Feature = keyof typeof FEATURE_DEFINITIONS;

interface Props {
  stylesheets?: string[];
  features?: Feature[];
  webComponents?: boolean;
  customEntryIntro?: string;
}

// The components package ships its own global styles, which none of the
// styles bundles include.
const WEB_COMPONENTS_IMPORT =
  '// global component styles (web-, react- and angular-components)\n' +
  "@use '@swisspost/design-system-components/post-components.css';";

function getUseRule(stylesheet: string): string {
  return `@use '@swisspost/design-system-styles/${stylesheet}.scss';`;
}

function getBundleImportsSnippet(props: Props, bundle: string): string {
  const lines = [getUseRule(bundle)];
  if (props.webComponents) lines.push(WEB_COMPONENTS_IMPORT);

  return lines.join('\n');
}

function getCustomEntryImportsSnippet(props: Props, tokens: string): string {
  const commonLines = [getUseRule(tokens), getUseRule('basics')];
  const componentSpecificLines = [];

  if (props.webComponents) {
    commonLines.push(WEB_COMPONENTS_IMPORT);
  }

  if (props.stylesheets) {
    for (const stylesheet of props.stylesheets) {
      componentSpecificLines.push(getUseRule(`components/${stylesheet}`));
    }
  }

  if (props.features) {
    for (const feature of props.features) {
      const definition = FEATURE_DEFINITIONS[feature];
      componentSpecificLines.push(`// ${definition.description}`);

      for (const stylesheet of definition.stylesheets) {
        componentSpecificLines.push(getUseRule(stylesheet));
      }
    }
  }

  let snippet = commonLines.join('\n');

  if (componentSpecificLines.length > 0) {
    snippet += '\n\n// component specific imports\n' + componentSpecificLines.join('\n');
  }

  return snippet;
}

function subscribeGlobals(onChange: VoidFunction): VoidFunction {
  globalsHost.addEventListener('globals-change', onChange);
  return () => globalsHost.removeEventListener('globals-change', onChange);
}

export default function StyleImports(props: Props) {
  const { theme, appearance } = useSyncExternalStore(subscribeGlobals, () => globalsHost.current);

  return (
    <>
      <h2 id="style-imports" className="post-docs-heading-link">
        <a href="#style-imports">
          Style Imports
          <PostIcon name="link"></PostIcon>
        </a>
      </h2>
      <p>
        <small>
          <strong>
            Make sure the <code>@swisspost/design-system-styles</code> package is already present in
            your project or follow the&nbsp;
            <a href="/bookmark?page=e53e2de8-0bbf-4f70-babc-074c5466f700">
              installation guidelines
            </a>
            .
          </strong>
        </small>
      </p>
      <p>To import all Design System styles:</p>
      <Source code={getBundleImportsSnippet(props, `${theme}-${appearance}`)} language="css" />
      <p>{props.customEntryIntro ?? 'To import only the styles required for this component:'}</p>
      <Source
        code={getCustomEntryImportsSnippet(props, `${theme}-tokens-${appearance}`)}
        language="css"
      />
      <p>
        <small>
          The <code>basics</code> file does not work on its own. It always needs one of the{' '}
          <code>post-tokens-*.scss</code> or <code>cargo-tokens-*.scss</code> files, which provide
          the design tokens (CSS custom properties) used by all styles.
        </small>
      </p>
    </>
  );
}
