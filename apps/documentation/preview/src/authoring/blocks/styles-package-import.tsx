import { useSyncExternalStore } from 'react';
import { Source } from '@storybook/addon-docs/blocks';
import { PostIcon } from '@swisspost/design-system-components-react';
import { globalsHost } from '@preview/integration/globals/globals-host';

type RequiredImportName = 'icon-button' | 'form-hint' | 'validation' | 'signal-icons';

interface RequiredImport {
  name: RequiredImportName;
  label: string;
  files: string[];
}

interface Props {
  components: string[];
  importText?: string;
  required?: Partial<Record<RequiredImportName, boolean>>;
  componentsCss?: boolean;
}

const REQUIRED_IMPORTS: RequiredImport[] = [
  {
    name: 'icon-button',
    label: 'required if you use icon-only buttons',
    files: ['components/icon-button'],
  },
  {
    name: 'form-hint',
    label: 'required if you use form hints',
    files: ['components/form-hint'],
  },
  {
    name: 'validation',
    label: 'required if you use validation feedbacks',
    files: ['components/validation', 'icons/signal-icons'],
  },
  {
    name: 'signal-icons',
    label: 'required for the status icons (info, success, warning, error)',
    files: ['icons/signal-icons'],
  },
];

const COMPONENTS_STYLES_IMPORT = `// global component styles (web-, react- and angular-components)
@use '@swisspost/design-system-components/post-components.css';`;

function getAllStylesImports(props: Props, stylesheet: string): string {
  const imports = [getStyleImport(stylesheet)];
  if (props.componentsCss) imports.push(COMPONENTS_STYLES_IMPORT);

  return imports.join('\n');
}

function getComponentStyleImports(props: Props, tokens: string): string {
  const general = [getStyleImport(tokens), getStyleImport('basics')];
  if (props.componentsCss) general.push(COMPONENTS_STYLES_IMPORT);

  const specific = props.components.map(component => getStyleImport(`components/${component}`));
  for (const requiredImport of REQUIRED_IMPORTS) {
    if (!props.required?.[requiredImport.name]) continue;

    specific.push(`// ${requiredImport.label}`, ...requiredImport.files.map(getStyleImport));
  }

  if (specific.length === 0) return general.join('\n');

  return [...general, '', '// component specific imports', ...specific].join('\n');
}

function getStyleImport(path: string): string {
  return `@use '@swisspost/design-system-styles/${path}.scss';`;
}

function subscribeGlobals(onChange: VoidFunction): VoidFunction {
  globalsHost.addEventListener('globals-change', onChange);
  return () => globalsHost.removeEventListener('globals-change', onChange);
}

export default function StylesPackageImport(props: Props) {
  const { theme, appearance } = useSyncExternalStore(subscribeGlobals, () => globalsHost.current);
  const allStylesImports = getAllStylesImports(props, `${theme}-${appearance}`);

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
        <Source key={allStylesImports} code={allStylesImports} language="css" />
      </div>
      <p>{props.importText ?? 'To import only the styles required for this component:'}</p>
      <Source
        code={getComponentStyleImports(props, `${theme}-tokens-${appearance}`)}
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
