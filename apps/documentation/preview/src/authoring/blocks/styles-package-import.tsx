import { useSyncExternalStore } from 'react';
import { Source } from '@storybook/addon-docs/blocks';
import { PostIcon } from '@swisspost/design-system-components-react';
import { globalsHost } from '@preview/integration/globals/globals-host';

interface Props {
  components: string[];
  importText?: string;
  required?: {
    icons: boolean;
    floatingLabel: boolean;
    formFeedback: boolean;
  };
}

const REQUIRED_LABELS: Record<string, string> = {
  'icons': 'required if you use icons',
  'floating-label': 'required if you use floating labels',
  'validation': 'required if you use validation feedback',
};

function getComponentStyleImports(props: Props): string {
  let imports = `@use '@swisspost/design-system-styles/basics.scss';\n`;

  for (const component of props.components) {
    imports += `${getComponentStyleImport(component)}\n`;
  }

  for (const requirement of Object.keys(props.required ?? {})) {
    imports += `\n// ${REQUIRED_LABELS[requirement]}\n`;
    imports += getComponentStyleImport(requirement);
  }

  return imports;
}

function getComponentStyleImport(name: string): string {
  return `@use '@swisspost/design-system-styles/components/${name}.scss';`;
}

function subscribeGlobals(onChange: VoidFunction): VoidFunction {
  globalsHost.addEventListener('globals-change', onChange);
  return () => globalsHost.removeEventListener('globals-change', onChange);
}

export default function StylesPackageImport(props: Props) {
  const { theme, appearance } = useSyncExternalStore(subscribeGlobals, () => globalsHost.current);
  const stylesheet = `@swisspost/design-system-styles/${theme}-${appearance}.scss`;

  return (
    <>
      <h2 id="style-imports" className="post-docs-autolink">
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
      <div className="docblock-source-all-design">
        <Source key={stylesheet} code={`@use '${stylesheet}';`} language="css" />
      </div>
      <p>{props.importText ?? 'To import only the styles required for this component:'}</p>
      <Source code={getComponentStyleImports(props)} language="css" />
    </>
  );
}
