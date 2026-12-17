import 'Frontend/demo/init'; // hidden-source-line
import '@vaadin/badge';
import '@vaadin/icon';
import '@vaadin/icons';
import '@vaadin/side-nav';
import { html, LitElement } from 'lit';
import { customElement } from 'lit/decorators.js';
import { patchSideNavNavigation } from 'Frontend/demo/component/side-nav/side-nav-helper'; // hidden-source-line
import { applyTheme } from 'Frontend/demo/theme';

@customElement('side-nav-icon-on-top')
export class Example extends LitElement {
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
      <div class="side-nav-sample">
        <div style="width: fit-content">
          <!-- tag::snippet[] -->
          <vaadin-side-nav mode="icon-on-top">
            <vaadin-side-nav-item path="/messages">
              <vaadin-icon icon="vaadin:envelope" slot="prefix"></vaadin-icon>
              Messages
              <vaadin-badge number="12" theme="filled number-only" slot="suffix">
                unread messages
              </vaadin-badge>
              <vaadin-side-nav-item path="/inbox" slot="children">Inbox</vaadin-side-nav-item>
              <vaadin-side-nav-item path="/sent" slot="children">Sent</vaadin-side-nav-item>
              <vaadin-side-nav-item path="/trash" slot="children">Trash</vaadin-side-nav-item>
            </vaadin-side-nav-item>
            <vaadin-side-nav-item path="/calendar">
              <vaadin-icon icon="vaadin:calendar" slot="prefix"></vaadin-icon>
              Calendar
            </vaadin-side-nav-item>
            <vaadin-side-nav-item path="/users">
              <vaadin-icon icon="vaadin:group" slot="prefix"></vaadin-icon>
              Users
            </vaadin-side-nav-item>
          </vaadin-side-nav>
          <!-- end::snippet[] -->
        </div>
      </div>
    `;
  }
}
