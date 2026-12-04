import 'Frontend/demo/init'; // hidden-source-line
import '@vaadin/app-layout';
import '@vaadin/app-layout/vaadin-drawer-toggle';
import '@vaadin/icon';
import '@vaadin/icons';
import '@vaadin/side-nav';
import '@vaadin/tooltip';
import { css, html, LitElement } from 'lit';
import { customElement } from 'lit/decorators.js';
import { patchSideNavNavigation } from 'Frontend/demo/component/side-nav/side-nav-helper'; // hidden-source-line
import { applyTheme } from 'Frontend/demo/theme';

@customElement('app-layout-drawer-toggle-tooltip')
export class Example extends LitElement {
  static override styles = css`
    h1 {
      font-size: 1.125rem;
      margin: 0;
    }
  `;

  protected override createRenderRoot() {
    const root = super.createRenderRoot();
    applyTheme(root);
    return root;
  }

  /* prettier-ignore */ protected firstUpdated() { // hidden-source-line
    patchSideNavNavigation(this.shadowRoot!.querySelector('vaadin-side-nav')); // hidden-source-line
  } // hidden-source-line

  protected override render() {
    return html`
      <vaadin-app-layout>
        <!-- tag::snippet[] -->
        <vaadin-drawer-toggle slot="navbar">
          <vaadin-tooltip slot="tooltip" text="Show or hide the menu"></vaadin-tooltip>
        </vaadin-drawer-toggle>
        <!-- end::snippet[] -->
        <h1 slot="navbar">MyApp</h1>
        <vaadin-side-nav slot="drawer" style="margin: var(--vaadin-gap-s)">
          <vaadin-side-nav-item path="/dashboard">
            <vaadin-icon icon="vaadin:dashboard" slot="prefix"></vaadin-icon>
            Dashboard
          </vaadin-side-nav-item>
          <vaadin-side-nav-item path="/orders">
            <vaadin-icon icon="vaadin:cart" slot="prefix"></vaadin-icon>
            Orders
          </vaadin-side-nav-item>
        </vaadin-side-nav>
      </vaadin-app-layout>
    `;
  }
}
