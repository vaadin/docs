import 'Frontend/demo/init'; // hidden-source-line
import '@vaadin/message-input';
import '@vaadin/message-list';
import { html, LitElement } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import type { MessageInputSubmitEvent } from '@vaadin/message-input';
import type { MessageListItem } from '@vaadin/message-list';
import { applyTheme } from 'Frontend/demo/theme';

@customElement('message-list-announce-messages')
export class Example extends LitElement {
  protected override createRenderRoot() {
    const root = super.createRenderRoot();
    applyTheme(root);
    return root;
  }

  // tag::snippet[]
  @state()
  private items: MessageListItem[] = [
    { text: 'Hi! Type a message and send it.', userName: 'Matt Mambo' },
  ];

  protected override render() {
    return html`
      <vaadin-message-list .items="${this.items}" announce-messages></vaadin-message-list>
      <vaadin-message-input @submit="${this.handleSubmit}"></vaadin-message-input>
    `;
  }

  private handleSubmit(event: MessageInputSubmitEvent) {
    this.items = [...this.items, { text: event.detail.value, userName: 'Linsey Listy' }];
  }
  // end::snippet[]
}
