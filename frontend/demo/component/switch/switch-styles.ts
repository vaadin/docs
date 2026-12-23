import 'Frontend/demo/init'; // hidden-source-line
import '@vaadin/switch';
import '@vaadin/vertical-layout';
import { html, LitElement } from 'lit';
import { customElement } from 'lit/decorators.js';
import { applyTheme } from 'Frontend/demo/theme';

@customElement('switch-styles')
export class Example extends LitElement {
  protected override createRenderRoot() {
    const root = super.createRenderRoot();
    applyTheme(root);
    return root;
  }

  protected override render() {
    return html`
      <vaadin-vertical-layout theme="spacing">
        <!-- tag::snippet[] -->
        <vaadin-switch theme="icon" label="Icon" checked></vaadin-switch>
        <!-- Only for Aura -->
        <vaadin-switch theme="small" label="Small"></vaadin-switch>
        <!-- Only for Aura -->
        <vaadin-switch theme="reverse" label="Reverse"></vaadin-switch>
        <!-- end::snippet[] -->
      </vaadin-vertical-layout>
    `;
  }
}
