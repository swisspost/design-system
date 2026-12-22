import { html, LitElement, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import './migration-version-4-5-manual-list';

@customElement('migration-version-4-5')
export class MigrationV45Component extends LitElement {
  @property({ type: Number }) currentVersion?: number;
  @property({ type: String }) environment?: string;
  @property({ type: Boolean }) angular?: boolean;

  createRenderRoot() {
    /**
     * Render template without shadow DOM.
     */
    return this;
  }

  render() {
    if (!this.currentVersion || this.currentVersion > 4) return nothing;

    return html`
      <div class="palette palette-alternate">
        <div class="container py-40">
          <h2 id="migration-from-v4-to-v5" class="post-docs-heading-link">
            <a href="/bookmark?page=c23b1d0b-76b3-4e38-aa76-b10c29bb873f#migration-from-v4-to-v5">
              Migration from v4 to v5
              <post-icon name="link"></post-icon>
            </a>
          </h2>
          <section>
            <post-accordion heading-level="3">
              <post-accordion-item>
                <span slot="header">1. Clean Start 🧹</span>
                <p>
                  Create a branch and commit all changes to have a clean, reversible starting point.
                  If you like to upgrade from a Design System version lower than 4.0.0, it might be
                  necessary to upgrade to v4 first.
                </p>
              </post-accordion-item>

              <post-accordion-item>
                <span slot="header">2. Old Package Uninstallation 🗑️</span>
                <p>
                  Uninstall the old styles
                  ${this._isIntranet() ? html`<span>and the old intranet header</span>` : nothing}
                  package${this._isIntranet() ? html`<span>s</span>` : nothing}.
                </p>
                <code-block
                  code=${
                    this._isIntranet()
                      ? 'npm uninstall @******/common-web-frontend @******/common-web-frontend-intranet-header'
                      : 'npm uninstall @******/common-web-frontend'
                  }
                ></code-block>
              </post-accordion-item>

              <post-accordion-item>
                <span slot="header">3. New Package Installation 📦</span>
                <code-block
                  code=${
                    this._isIntranet()
                      ? 'npm install @swisspost/design-system-styles@5 @swisspost/design-system-intranet-header@3'
                      : 'npm install @swisspost/design-system-styles@5'
                  }
                ></code-block>
              </post-accordion-item>
              <post-accordion-item>
                <span slot="header">4. Package Update 🩺</span>
                ${
                  this.angular
                    ? html`
                        <ol>
                          <li>
                            If your Angular version is lower than 13, use
                            <a href="https://update.angular.io/">Angular Update Guide</a>
                            to update Angular step by step to version 13.
                          </li>
                          <li>${this._templateBootstrapInstructions()}</li>
                        </ol>
                      `
                    : nothing
                }
                ${!this.angular ? html` <p>${this._templateBootstrapInstructions()}</p> ` : nothing}
              </post-accordion-item>
              ${
                this.angular
                  ? html`
                      <post-accordion-item>
                        <span slot="header">5. Automatic Migration ⚙️</span>
                        <p>
                          If you are migrating an Angular application, you can take advantage of our
                          migration schematics.
                        </p>
                        <ol>
                          <li>Commit all the changes you have made so far</li>
                          <li>Make sure you are running on a node version >= 16</li>
                          <li>
                            You should now be able to run the following command to apply all
                            automatic migrations to your application:

                            <code-block
                              code=${`npm install @swisspost/design-system-migrations
      npx ng update @swisspost/design-system-migrations --from=4 --to=5 --migrate-only --allow-dirty
      npm uninstall @swisspost/design-system-migrations`}
                            ></code-block>
                          </li>
                        </ol>
                      </post-accordion-item>
                    `
                  : nothing
              }
              <post-accordion-item>
                <span slot="header"
                  >${this.angular ? html`6` : html`5`}. Component Migration 🤓</span
                >
                ${
                  this.angular
                    ? html`
                        <p class="info">
                          Changes flagged with the ⚙️ symbol should be automatically migrated with
                          our migration tool.
                        </p>
                      `
                    : nothing
                }
                <h4>Deprecations</h4>
                <ul class="mt-8 mb-16">
                  <li>
                    <p>
                      <strong>Dropped jQuery dependency</strong>
                      <br />
                      <span class="info">
                        Replace all jQuery components with the given one or integrate jQuery by your
                        own (not recommended).
                      </span>
                    </p>
                  </li>
                  <li>
                    <p>
                      The
                      <em>Custom-Select</em>
                      component has been marked as deprecated.
                      <span class="info">
                        For the moment there is only the alternative to use the
                        <em>Form-Select</em>
                        component instead. An alternative is being implemented.
                      </span>
                    </p>
                  </li>
                </ul>

                <h4>Migrations list</h4>
                <p>
                  Some changes cannot be migrated automatically.
                  <br />
                  Check the list of changes below and apply the transformations manually if your
                  application is affected.
                </p>

                <migration-version-4-5-manual-list
                  .angular="${this.angular}"
                  .environment="${this.environment}"
                ></migration-version-4-5-manual-list>
              </post-accordion-item>
            </post-accordion>
          </section>
        </div>
      </div>
    `;
  }

  private _templateBootstrapInstructions() {
    return html`
      <div>
        Update Bootstrap to version
        5.1.x${this.angular ? html` and ng-bootstrap to version 12.x.x` : nothing}:
        <code-block
          code=${
            this.angular
              ? 'npm install bootstrap@5.1 @ng-bootstrap/ng-bootstrap@12'
              : 'npm install bootstrap@5.1'
          }
        ></code-block>
      </div>

      <div class="mt-2">
        See the
        <a
          href="https://getbootstrap.com/docs/5.1/migration"
          target="_blank"
          rel="noopener noreferrer"
          >Bootstrap 5.1.x migration guide<span class="visually-hidden"
            >(opens in a new tab)</span
          ></a
        >
        ${
          this.angular
            ? html`
                and
                <a
                  href="https://github.com/ng-bootstrap/ng-bootstrap/blob/master/CHANGELOG.md#1400-2022-12-07"
                  target="_blank"
                  rel="noopener noreferrer"
                  >ng-bootstrap 12.x.x changelog<span class="visually-hidden"
                    >(opens in a new tab)</span
                  ></a
                >
              `
            : nothing
        }
        for more details.
      </div>
    `;
  }

  private _isIntranet() {
    return this.environment === 'intranet';
  }
}
