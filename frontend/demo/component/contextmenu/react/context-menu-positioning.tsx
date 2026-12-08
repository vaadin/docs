import { reactExample } from 'Frontend/demo/react-example'; // hidden-source-line
import React, { useState } from 'react';
import { useSignals } from '@preact/signals-react/runtime'; // hidden-source-line
import { useSignal } from '@vaadin/hilla-react-signals';
import {
  Card,
  ContextMenu,
  type ContextMenuPosition,
  Select,
  VerticalLayout,
} from '@vaadin/react-components';

function Example() {
  useSignals(); // hidden-source-line
  // tag::snippet1[]
  const position = useSignal<ContextMenuPosition>('bottom-start');
  const [target, setTarget] = useState<HTMLElement | null>(null);
  // end::snippet1[]
  const items = [{ text: 'Open' }, { text: 'Rename' }, { text: 'Delete' }];
  const positions = [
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

  return (
    <VerticalLayout theme="padding spacing" style={{ alignItems: 'center' }}>
      {/* tag::snippet2[] */}
      <ContextMenu
        openOn="click"
        items={items}
        position={position.value}
        listenOn={target ?? undefined}
      >
        <Card ref={setTarget} cardTitle="Quarterly report" theme="outlined">
          <div>Click the card to open the menu.</div>
        </Card>
      </ContextMenu>
      {/* end::snippet2[] */}
      <Select
        label="Position"
        items={positions}
        value={position.value}
        onChange={(e) => {
          position.value = e.target.value as ContextMenuPosition;
        }}
      />
    </VerticalLayout>
  );
}

export default reactExample(Example); // hidden-source-line
