import { version } from '@root/package.json';
import { Component, h, Host } from '@stencil/core';

/**
 * @slot - The label of the step.
 */
@Component({
  tag: 'post-stepper-item',
  styleUrl: 'post-stepper-item.scss',
  shadow: true,
})
export class PostStepperItem {
  render() {
    return (
      <Host data-version={version} role="listitem">
        <span class="stepper-item-content">
          <span class="step-hidden-label visually-hidden"></span>
          <span class="label">
            <slot></slot>
          </span>
        </span>
      </Host>
    );
  }
}
