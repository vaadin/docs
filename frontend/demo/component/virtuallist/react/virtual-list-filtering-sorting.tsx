import '@vaadin/icons';
import { reactExample } from 'Frontend/demo/react-example'; // hidden-source-line
import React, { useEffect } from 'react';
import { useSignals } from '@preact/signals-react/runtime'; // hidden-source-line
import { useComputed, useSignal } from '@vaadin/hilla-react-signals';
import { Avatar } from '@vaadin/react-components/Avatar.js';
import { Card } from '@vaadin/react-components/Card.js';
import { HorizontalLayout } from '@vaadin/react-components/HorizontalLayout.js';
import { Icon } from '@vaadin/react-components/Icon.js';
import { Select } from '@vaadin/react-components/Select.js';
import { TextField } from '@vaadin/react-components/TextField.js';
import { VerticalLayout } from '@vaadin/react-components/VerticalLayout.js';
import { VirtualList } from '@vaadin/react-components/VirtualList.js';
import { getPeople } from 'Frontend/demo/domain/DataService';
import type Person from 'Frontend/generated/com/vaadin/demo/domain/Person';

type SortKey = 'firstName' | 'lastName' | 'profession';

const sortOptions: Array<{ label: string; value: SortKey }> = [
  { label: 'First name', value: 'firstName' },
  { label: 'Last name', value: 'lastName' },
  { label: 'Profession', value: 'profession' },
];

// tag::snippet[]
function personCardRenderer({ item: person }: { item: Person }) {
  const fullName = `${person.firstName} ${person.lastName}`;
  return (
    // Padding instead of margin, so that the space between the cards
    // is included in the measured item height
    <div style={{ paddingBottom: 'var(--vaadin-gap-s)' }}>
      <Card>
        <Avatar slot="header-prefix" img={person.pictureUrl} name={fullName} />
        <div slot="title">{fullName}</div>
        <div slot="subtitle">{person.profession}</div>
        <div>{person.email}</div>
        <div>{person.address.phone}</div>
      </Card>
    </div>
  );
}

function Example() {
  useSignals(); // hidden-source-line
  const people = useSignal<Person[]>([]);
  const searchTerm = useSignal('');
  const sortKey = useSignal<SortKey>('firstName');

  useEffect(() => {
    getPeople().then(({ people: items }) => {
      people.value = items;
    });
  }, []);

  const filteredAndSortedPeople = useComputed(() => {
    const term = searchTerm.value.trim().toLowerCase();
    const matches = (value: string) => value.toLowerCase().includes(term);
    const key = sortKey.value;

    return people.value
      .filter(
        (person) =>
          !term ||
          matches(`${person.firstName} ${person.lastName}`) ||
          matches(person.email) ||
          matches(person.profession)
      )
      .sort((a, b) => a[key].localeCompare(b[key]));
  });

  return (
    <VerticalLayout theme="spacing">
      <HorizontalLayout theme="spacing" style={{ alignItems: 'baseline', width: '100%' }}>
        <TextField
          placeholder="Search"
          style={{ flexGrow: 1 }}
          onValueChanged={(e) => {
            searchTerm.value = e.detail.value;
          }}
        >
          <Icon slot="prefix" icon="vaadin:search" />
        </TextField>
        <Select
          label="Sort by"
          items={sortOptions}
          value={sortKey.value}
          onValueChanged={(e) => {
            sortKey.value = e.detail.value as SortKey;
          }}
        />
      </HorizontalLayout>

      <VirtualList
        items={filteredAndSortedPeople.value}
        renderer={personCardRenderer}
        style={{ height: '400px', width: '100%' }}
      />
    </VerticalLayout>
  );
}
// end::snippet[]

export default reactExample(Example); // hidden-source-line
