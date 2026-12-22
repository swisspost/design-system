import { NextResponse, type NextRequest } from 'next/server';
import {
  EXCLUDED_COMPONENTS_HEADER,
  getExcludedComponents,
  serializeExcludedComponents,
} from './app/excluded-components-params';
import { getKlpInitialState, KLP_INITIAL_STATE_HEADER } from './app/klp-mock';

// Always set, so a client can never pass its own values through.
export function proxy(request: NextRequest) {
  const headers = new Headers(request.headers);
  headers.set(KLP_INITIAL_STATE_HEADER, getKlpInitialState(request.nextUrl.searchParams));
  headers.set(
    EXCLUDED_COMPONENTS_HEADER,
    serializeExcludedComponents(
      getExcludedComponents(request.nextUrl.searchParams.getAll('exclude')),
    ),
  );

  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: '/ssr/:path*',
};
