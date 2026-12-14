const requiredImports = {
  'icon-button': {
    label: 'required if you use icon-only buttons',
    files: ['components/icon-button'],
  },
  'form-hint': {
    label: 'required if you use form hints',
    files: ['components/form-hint'],
  },
  'validation': {
    label: 'required if you use validation feedbacks',
    files: ['components/validation', 'icons/signal-icons'],
  },
  'signal-icons': {
    label: 'required for the status icons (info, success, warning, error)',
    files: ['icons/signal-icons'],
  },
};

export interface Props {
  components: string[];
  required?: Partial<Record<keyof typeof requiredImports, boolean>>;
  importText?: string;
  componentsCss?: boolean;
}

export const COMPONENTS_STYLES_IMPORT = `// global component styles (web-, react- and angular-components)
@use '@swisspost/design-system-components/post-components.css';`;

export function getComponentStyleImports(props: Props, tokens: string) {
  const generateImport = (path: string) => `@use '@swisspost/design-system-styles/${path}.scss';`;
  const components = props.components.map(name => generateImport(`components/${name}`)).join('\n');

  const required = (Object.keys(requiredImports) as Array<keyof typeof requiredImports>)
    .filter(name => props.required?.[name])
    .map(name => {
      const { label, files } = requiredImports[name];
      return `// ${label}\n${files.map(generateImport).join('\n')}`;
    })
    .join('\n');

  const general = [
    generateImport(tokens),
    generateImport('basics'),
    props.componentsCss ? COMPONENTS_STYLES_IMPORT : '',
  ]
    .filter(Boolean)
    .join('\n');

  const specific = [components, required].filter(Boolean).join('\n');

  return specific ? `${general}\n\n// component specific imports\n${specific}` : general;
}

export function getStyleImportsText(props: Props): string {
  return props.importText ?? 'To import only the styles required for this component:';
}
