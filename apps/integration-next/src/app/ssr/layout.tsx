import { headers } from 'next/headers';
import {
  deserializeExcludedComponents,
  EXCLUDED_COMPONENTS_HEADER,
} from '../excluded-components-params';
import { KLP_INITIAL_STATE_HEADER } from '../klp-mock';
import { PageLayout } from './page-layout';

// Layouts get no search params, so `src/proxy.ts` reads `?session=` and passes the result on as a header.
export default async function Layout({ children }: { readonly children: React.ReactNode }) {
  const requestHeaders = await headers();
  const klpInitialState =
    requestHeaders.get(KLP_INITIAL_STATE_HEADER) === 'authenticated'
      ? 'authenticated'
      : 'anonymous';
  const excludedComponents = deserializeExcludedComponents(
    requestHeaders.get(EXCLUDED_COMPONENTS_HEADER),
  );

  return (
    <PageLayout klpInitialState={klpInitialState} excludedComponents={excludedComponents}>
      {children}
    </PageLayout>
  );
}
