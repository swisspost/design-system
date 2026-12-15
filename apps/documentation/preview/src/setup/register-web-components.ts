import '@swisspost/design-system-components';
import { defineCustomElements as defineHeader } from '@swisspost/internet-header/loader/index.es2017.js';
import { setStencilDocJson } from '@kurbar/storybook-addon-docs-stencil';
import { StencilJsonDocs } from '@kurbar/storybook-addon-docs-stencil/dist/types';
import postComponentsDocJson from '@swisspost/design-system-components/dist/docs.json';
import internetHeaderDocJson from '@swisspost/internet-header/dist/docs.json';
import '@preview/authoring/components/post-docs-story-links/post-docs-story-links';
import '@preview/authoring/components/post-docs-tile/post-docs-tile';
import '@preview/authoring/demo-components/demo-button';
import '@preview/authoring/demo-components/demo-input';
import '@preview/authoring/demo-components/demo-label';
import '@preview/authoring/demo-components/demo-list';
import '@preview/authoring/demo-components/demo-list-item';
import '@preview/authoring/demo-components/demo-list-item-group';
import '@preview/authoring/demo-components/demo-span';

defineHeader();

if (postComponentsDocJson && internetHeaderDocJson) {
  const { components, ...docJsonMetaData } = postComponentsDocJson as unknown as StencilJsonDocs;

  // add the internet header components to the post component list
  const allComponents = components.concat(
    (internetHeaderDocJson as unknown as StencilJsonDocs).components,
  );

  // parse the component properties to show a deprecation message necessary
  allComponents.forEach(component => {
    component.props.forEach(prop => {
      if (prop.deprecation) {
        const deprecationAlert = `<div class="inline-notification inline-notification-warning">**Deprecated:** ${prop.deprecation}</div>`;
        prop.docs = `${prop.deprecation ? deprecationAlert : ''}${prop.docs}`;
      }
    });
  });

  // Stencil registers the default slot with an empty name, but our stories use `slots-default`
  allComponents.forEach(component => {
    component.slots?.forEach(slot => {
      if (slot.name === '') slot.name = 'default';
    });
  });

  const stencilJsonDocs: StencilJsonDocs = {
    ...docJsonMetaData,
    components: allComponents,
  };

  setStencilDocJson(stencilJsonDocs);
}
