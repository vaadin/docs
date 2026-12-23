import 'Frontend/demo/init'; // hidden-source-line
import '@vaadin/switch';
import '@vaadin/horizontal-layout';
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
      <vaadin-horizontal-layout theme="spacing" style="justify-content: space-around">
        <!-- tag::snippet[] -->
        <vaadin-switch theme="icon" label="Icon" checked></vaadin-switch>
        <vaadin-switch theme="small" label="Small"></vaadin-switch>
        <vaadin-switch theme="reverse" label="Reverse"></vaadin-switch>
        <!-- end::snippet[] -->
      </vaadin-horizontal-layout>
    `;
  }
}
