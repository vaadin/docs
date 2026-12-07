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

// tag::snippet[]
const sortOptions = [
  { label: 'First name', value: 'firstName' },
  { label: 'Last name', value: 'lastName' },
  { label: 'Profession', value: 'profession' },
];

// The wrapper's padding, unlike a margin, is included in the height of each
// item, which keeps the space between the cards
function personCardRenderer({ item: person }: { item: Person }) {
  return (
    <div style={{ paddingBottom: 'var(--vaadin-gap-s)' }}>
      <Card theme="outlined">
        <Avatar
          slot="header-prefix"
          img={person.pictureUrl}
          name={`${person.firstName} ${person.lastName}`}
        />
        <div slot="title">
          {person.firstName} {person.lastName}
        </div>
        <div slot="subtitle">{person.profession}</div>
        <div>{person.email}</div>
      </Card>
    </div>
  );
}

function Example() {
  useSignals(); // hidden-source-line
  const people = useSignal<Person[]>([]);
  const searchTerm = useSignal('');
  const sortKey = useSignal<SortKey>('lastName');

  const visiblePeople = useComputed(() => {
    const term = searchTerm.value.trim().toLowerCase();
    const key = sortKey.value;
    return people.value
      .filter(
        (person) =>
          `${person.firstName} ${person.lastName}`.toLowerCase().includes(term) ||
          person.profession.toLowerCase().includes(term)
      )
      .sort((a, b) => a[key].localeCompare(b[key]));
  });

  useEffect(() => {
    getPeople().then(({ people: items }) => {
      people.value = items;
    });
  }, []);

  return (
    <VerticalLayout theme="spacing">
      <HorizontalLayout theme="spacing">
        <TextField
          label="Search"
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
      <VirtualList items={visiblePeople.value} renderer={personCardRenderer} />
    </VerticalLayout>
  );
}
// end::snippet[]

export default reactExample(Example); // hidden-source-line
