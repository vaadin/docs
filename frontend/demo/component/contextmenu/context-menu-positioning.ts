import 'Frontend/demo/init'; // hidden-source-line
import '@vaadin/card';
import '@vaadin/context-menu';
import '@vaadin/select';
import '@vaadin/vertical-layout';
import { html, LitElement } from 'lit';
import { customElement, query, state } from 'lit/decorators.js';
import type { ContextMenu, ContextMenuPosition } from '@vaadin/context-menu';
import type { SelectChangeEvent } from '@vaadin/select';
import { applyTheme } from 'Frontend/demo/theme';

@customElement('context-menu-positioning')
export class Example extends LitElement {
  protected override createRenderRoot() {
    const root = super.createRenderRoot();
    applyTheme(root);
    return root;
  }

  @state()
  private positions = [
    { label: 'Top Start', value: 'top-start' },
    { label: 'Top', value: 'top' },
    { label: 'Top End', value: 'top-end' },
    { label: 'Bottom Start', value: 'bottom-start' },
    { label: 'Bottom', value: 'bottom' },
    { label: 'Bottom End', value: 'bottom-end' },
    { label: 'Start Top', value: 'start-top' },
    { label: 'Start', value: 'start' },
    { label: 'Start Bottom', value: 'start-bottom' },
    { label: 'End Top', value: 'end-top' },
    { label: 'End', value: 'end' },
    { label: 'End Bottom', value: 'end-bottom' },
  ];

  // tag::snippet[]
  @state()
  private items = [{ text: 'Open' }, { text: 'Rename' }, { text: 'Delete' }];

  @state()
  private position: ContextMenuPosition = 'bottom-start';

  @query('vaadin-context-menu')
  private menu!: ContextMenu;

  @query('#target')
  private target!: HTMLElement;

  protected override firstUpdated() {
    this.menu.listenOn = this.target;
  }
  // end::snippet[]

  protected override render() {
    return html`
      <vaadin-vertical-layout theme="padding spacing" style="align-items: center">
        <!-- tag::snippethtml[] -->
        <vaadin-context-menu open-on="click" .items="${this.items}" .position="${this.position}">
          <vaadin-card id="target" card-title="Quarterly report" theme="outlined">
            <div>Click the card to open the menu.</div>
          </vaadin-card>
        </vaadin-context-menu>
        <!-- end::snippethtml[] -->
        <vaadin-select
          label="Position"
          .items="${this.positions}"
          .value="${this.position}"
          @change="${this.onPositionChange}"
        ></vaadin-select>
      </vaadin-vertical-layout>
    `;
  }

  onPositionChange(event: SelectChangeEvent) {
    this.position = event.target.value as ContextMenuPosition;
  }
}
