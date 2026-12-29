import { reactExample } from 'Frontend/demo/react-example'; // hidden-source-line
import React from 'react';
import { useSignals } from '@preact/signals-react/runtime'; // hidden-source-line
import { useSignal } from '@vaadin/hilla-react-signals';
import { MessageInput } from '@vaadin/react-components/MessageInput.js';
import { MessageList, type MessageListItem } from '@vaadin/react-components/MessageList.js';

function Example() {
  useSignals(); // hidden-source-line
  // tag::snippet[]
  const items = useSignal<MessageListItem[]>([
    { text: 'Hi! Type a message and send it.', userName: 'Matt Mambo' },
  ]);

  return (
    <>
      <MessageList items={items.value} announceMessages />
      <MessageInput
        onSubmit={(e) => {
          items.value = [...items.value, { text: e.detail.value, userName: 'Linsey Listy' }];
        }}
      />
    </>
  );
  // end::snippet[]
}

export default reactExample(Example); // hidden-source-line
