import { Build } from '@stencil/core';

export function useBrowser() {
  Build.isBrowser = true;
  Build.isServer = false;
}

export function useServer() {
  Build.isBrowser = false;
  Build.isServer = true;
}
