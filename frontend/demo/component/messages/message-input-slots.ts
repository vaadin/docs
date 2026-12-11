import 'Frontend/demo/init'; // hidden-source-line
import '@vaadin/badge';
import '@vaadin/button';
import '@vaadin/icon';
import '@vaadin/icons';
import '@vaadin/message-input';
import { html, LitElement } from 'lit';
import { customElement } from 'lit/decorators.js';
import { applyTheme } from 'Frontend/demo/theme';

@customElement('message-input-slots')
export class Example extends LitElement {
  protected override createRenderRoot() {
    const root = super.createRenderRoot();
    applyTheme(root);
    return root;
  }

  protected override render() {
    return html`
      <!-- tag::snippet[] -->
      <vaadin-message-input>
        <vaadin-button slot="prefix" theme="tertiary" aria-label="Attach file">
          <vaadin-icon icon="vaadin:paperclip"></vaadin-icon>
        </vaadin-button>

        <div slot="header">
          <vaadin-badge>
            <vaadin-icon icon="vaadin:file-text-o" slot="icon"></vaadin-icon>
            report.pdf
          </vaadin-badge>
        </div>

        <span slot="footer" style="color: var(--vaadin-text-color-secondary)">
          Visible to all members of the channel
        </span>
      </vaadin-message-input>
      <!-- end::snippet[] -->
    `;
  }
}
