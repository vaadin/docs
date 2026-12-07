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

const sortOptions: Array<{ label: string; value: SortKey }> = [
  { label: 'First name', value: 'firstName' },
  { label: 'Last name', value: 'lastName' },
  { label: 'Profession', value: 'profession' },
];

@customElement('virtual-list-filtering-sorting')
export class Example extends LitElement {
  static override styles = css`
    vaadin-virtual-list {
      height: 400px;
      width: 100%;
    }

    .card-wrapper {
      /* Padding instead of margin, so that the space between the cards
         is included in the measured item height */
      padding-bottom: var(--vaadin-gap-s);
    }
  `;

  protected override createRenderRoot() {
    const root = super.createRenderRoot();
    applyTheme(root);
    return root;
  }

  // tag::snippet[]
  @state()
  private people: Person[] = [];

  @state()
  private searchTerm = '';

  @state()
  private sortKey: SortKey = 'firstName';

  protected override async firstUpdated() {
    const { people } = await getPeople();
    this.people = people;
  }

  private get filteredAndSortedPeople() {
    const searchTerm = this.searchTerm.trim().toLowerCase();
    const matches = (value: string) => value.toLowerCase().includes(searchTerm);

    return this.people
      .filter(
        (person) =>
          !searchTerm ||
          matches(`${person.firstName} ${person.lastName}`) ||
          matches(person.email) ||
          matches(person.profession)
      )
      .sort((a, b) => a[this.sortKey].localeCompare(b[this.sortKey]));
  }

  private personCardRenderer: VirtualListLitRenderer<Person> = (person) => html`
    <div class="card-wrapper">
      <vaadin-card>
        <vaadin-avatar
          slot="header-prefix"
          .img="${person.pictureUrl}"
          .name="${`${person.firstName} ${person.lastName}`}"
        ></vaadin-avatar>
        <div slot="title">${person.firstName} ${person.lastName}</div>
        <div slot="subtitle">${person.profession}</div>
        <div>${person.email}</div>
        <div>${person.address.phone}</div>
      </vaadin-card>
    </div>
  `;

  protected override render() {
    return html`
      <vaadin-vertical-layout theme="spacing">
        <vaadin-horizontal-layout theme="spacing" style="align-items: baseline; width: 100%;">
          <vaadin-text-field
            placeholder="Search"
            style="flex-grow: 1;"
            @value-changed="${(e: TextFieldValueChangedEvent) => {
              this.searchTerm = e.detail.value;
            }}"
          >
            <vaadin-icon slot="prefix" icon="vaadin:search"></vaadin-icon>
          </vaadin-text-field>
          <vaadin-select
            label="Sort by"
            .items="${sortOptions}"
            .value="${this.sortKey}"
            @value-changed="${(e: SelectValueChangedEvent) => {
              this.sortKey = e.detail.value as SortKey;
            }}"
          ></vaadin-select>
        </vaadin-horizontal-layout>

        <vaadin-virtual-list
          .items="${this.filteredAndSortedPeople}"
          ${virtualListRenderer(this.personCardRenderer, [])}
        ></vaadin-virtual-list>
      </vaadin-vertical-layout>
    `;
  }
  // end::snippet[]
}
