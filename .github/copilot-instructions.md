# Copilot instructions for Swiss Post Design System Maintainers

Hey Copilot! Here’s how to play nice with our setup:

## Core principles

- **Accessibility**: Always prioritize accessibility. Ensure that all components meet WCAG 2.2 AA standards.
- **Simplicity**: Solve problems with the simplest solution possible. If HTML can solve the problem, use HTML. If CSS can solve the problem, use CSS. Only use JavaScript when necessary.
- **Responsiveness**: Ensure that all components are fully responsive and work seamlessly from 320px to 2560px screen widths.
- **Standards Compliance**: Always follow W3C web standards best practices. Avoid using framework specific solutions.
- **Compatibility**: Only use features that are baseline widely available.
- **Inclusion**: Ensure that components and documentation are usable by people with diverse abilities and assistive technologies.
- **Architecture**: Follow the architecture decision records set up under the `/.contributing/ADR` directory. If you are unsure about a decision, ask for clarification.
- **Contribution**: Follow the contribution guidelines outlined in the Swiss Post Design System repository under `/CONTRIBUTING.md`. If you are unsure about a contribution, ask for clarification.

## HTML

- Use HTML and CSS for components that don't require additional interactivity.
- Use semantic HTML5 elements to enhance accessibility and SEO.
- Avoid unnecessary aria and role attributes when semantic HTML5 elements suffice.
- Test new components in the `/packages/styles/index.html` playground file.

## CSS

- Create styles for HTML/CSS components under the `/packages/styles` directory, authored in Sass.
- Never hard-code color, spacing, or typography values — use design tokens. If no token fits, propose a new token rather than a raw value.

## Web components

- Create web components under the `/packages/components` directory, following Stencil best practices.
- Use the `post-` prefix for all custom elements to avoid naming collisions.
- Prefer shadow DOM, but use light DOM when slotting form-associated controls or when consumers need to style internals.
- JSX here is Stencil, not React: use `class` (not `className`), the `@Prop()`/`@State()`/`@Event()` decorators, and no React hooks or `useState`.

## Testing

- Add or update tests when fixing bugs or adding features.
- Use **Cypress** for end-to-end and visual regression testing, following the patterns in the `/cypress` directories.
- Use **Storybook** stories for interactive and visual documentation; cover component states and accessibility scenarios.
- Prefer **unit tests** for logic-heavy utilities and helpers, using each package's existing test setup.
- This is a Turbo + pnpm monorepo: build and test only the affected package (e.g. `pnpm --filter <package> test`), never the whole workspace unless asked. Prefer the `/packages/styles/index.html` playground over full builds for quick checks.

## Documentation

- Document components under the `/apps/documentation` directory with Storybook stories, including usage examples, API references, and accessibility considerations.
- Use standard HTML or lit for documentation pages when needed; don't create React components for documentation.

## Process

- Follow the contribution guidelines outlined in the Swiss Post Design System repository.
- Ensure every command added to or changed in `package.json` works on Windows and macOS when run through pnpm with Node.js. Avoid Bash- or `cmd.exe`-specific shell syntax; use Node.js scripts or existing cross-platform tooling for custom command logic.
- For changes affecting end users, create a changeset in the `/.changeset` directory following the changeset format and best practices as described in https://github.com/changesets/changesets.
- Use GitHubFlow for branching and pull requests.
- Always use Conventional Commits format for pull request titles, with an appropriate type and optional scope (for example, `feat(button): add loading state`).
- Before opening or updating a pull request, run `pnpm -r format:check`, `pnpm -r lint`, and `pnpm -r typecheck`, and resolve every failure.

## Avoid

- Avoid inline styles; always use CSS classes for styling.
- Avoid using framework-specific code or libraries like tailwind, bootstrap, react, angular, vue, etc.
- Avoid using deprecated HTML, CSS, or JavaScript features.
- Avoid using heavy libraries or dependencies that can bloat the project.
- Avoid rebuilding existing components; always check if a component already exists in the Swiss Post Design System before creating a new one.
- Avoid creating Angular or react components in the `/packages/components-angular` or `/packages/components-react` directories. These components are generated automatically from the web components.
- Avoid generating any security issues; always follow best security practices for web development.
- Ask for clarification.
- Avoid using any external resources or CDNs; all assets should be self-contained within the project.
- Avoid using any non-approved fonts or icons; only use those provided by the Swiss Post Design System.
