import 'Frontend/demo/init'; // hidden-source-line
import '@vaadin/avatar';
import '@vaadin/card';
import '@vaadin/horizontal-layout';
import '@vaadin/icon';
import '@vaadin/icons';
import '@vaadin/select';
import '@vaadin/text-field';
import '@vaadin/vertical-layout';
import '@vaadin/virtual-list';
import { css, html, LitElement } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import type { SelectValueChangedEvent } from '@vaadin/select';
import type { TextFieldValueChangedEvent } from '@vaadin/text-field';
import type { VirtualListLitRenderer } from '@vaadin/virtual-list/lit.js';
import { virtualListRenderer } from '@vaadin/virtual-list/lit.js';
import { getPeople } from 'Frontend/demo/domain/DataService';
import { applyTheme } from 'Frontend/demo/theme';
import type Person from 'Frontend/generated/com/vaadin/demo/domain/Person';

type SortKey = 'firstName' | 'lastName' | 'profession';

@customElement('virtual-list-filtering-sorting')
export class Example extends LitElement {
  static override styles = css`
    .person-card {
      padding-bottom: var(--vaadin-gap-s);
    }
  `;

  protected override createRenderRoot() {
    const root = super.createRenderRoot();
    applyTheme(root);
    return root;
  }

  // tag::snippet[]
  private sortOptions = [
    { label: 'First name', value: 'firstName' },
    { label: 'Last name', value: 'lastName' },
    { label: 'Profession', value: 'profession' },
  ];

  @state()
  private people: Person[] = [];

  @state()
  private searchTerm = '';

  @state()
  private sortKey: SortKey = 'lastName';

  protected override async firstUpdated() {
    const { people } = await getPeople();
    this.people = people;
  }

  private get visiblePeople(): Person[] {
    const searchTerm = this.searchTerm.trim().toLowerCase();
    return this.people
      .filter(
        (person) =>
          `${person.firstName} ${person.lastName}`.toLowerCase().includes(searchTerm) ||
          person.profession.toLowerCase().includes(searchTerm)
      )
      .sort((a, b) => a[this.sortKey].localeCompare(b[this.sortKey]));
  }

  protected override render() {
    return html`
      <vaadin-vertical-layout theme="spacing">
        <vaadin-horizontal-layout theme="spacing">
          <vaadin-text-field
            label="Search"
            @value-changed="${(e: TextFieldValueChangedEvent) => {
              this.searchTerm = e.detail.value;
            }}"
          >
            <vaadin-icon slot="prefix" icon="vaadin:search"></vaadin-icon>
          </vaadin-text-field>
          <vaadin-select
            label="Sort by"
            .items="${this.sortOptions}"
            .value="${this.sortKey}"
            @value-changed="${(e: SelectValueChangedEvent) => {
              this.sortKey = e.detail.value as SortKey;
            }}"
          ></vaadin-select>
        </vaadin-horizontal-layout>
        <vaadin-virtual-list
          .items="${this.visiblePeople}"
          ${virtualListRenderer(this.personCardRenderer, [])}
        ></vaadin-virtual-list>
      </vaadin-vertical-layout>
    `;
  }

  // The wrapper's padding, unlike a margin, is included in the height of each
  // item, which keeps the space between the cards
  private personCardRenderer: VirtualListLitRenderer<Person> = (person) => html`
    <div class="person-card">
      <vaadin-card theme="outlined">
        <vaadin-avatar
          slot="header-prefix"
          .img="${person.pictureUrl}"
          .name="${`${person.firstName} ${person.lastName}`}"
        ></vaadin-avatar>
        <div slot="title">${person.firstName} ${person.lastName}</div>
        <div slot="subtitle">${person.profession}</div>
        <div>${person.email}</div>
      </vaadin-card>
    </div>
  `;
  // end::snippet[]
}
