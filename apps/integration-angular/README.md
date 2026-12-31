# Swiss Post Design System - Angular Integration

Angular integration test app for the Swiss Post Design System.

## Development

Run `pnpm start` to start the development server on port 9210.

The default configuration includes the PrimeNG showcase. To run the Optimus UI showcase instead,
use `pnpm exec ng serve --configuration optimus --port 9210`. The libraries run separately because
their component styles use the same selectors.

## Build

Run `pnpm build` to build the app. The build artifacts will be stored in the `dist/` directory.

## Testing

Run `pnpm e2e` to execute end-to-end tests with Playwright. It starts separate PrimeNG and Optimus UI
servers on ports 4200 and 4201.
