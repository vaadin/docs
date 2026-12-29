import { reactExample } from 'Frontend/demo/react-example'; // hidden-source-line
import React from 'react';
import { HorizontalLayout } from '@vaadin/react-components/HorizontalLayout.js';
import { Switch } from '@vaadin/react-components/Switch.js';

function Example() {
  return (
    <HorizontalLayout theme="spacing" style={{ justifyContent: 'space-around' }}>
      {/* tag::snippet[] */}
      <Switch theme="icon" label="Icon" checked />
      <Switch theme="small" label="Small" />
      <Switch theme="reverse" label="Reverse" />
      {/* end::snippet[] */}
    </HorizontalLayout>
  );
}

export default reactExample(Example); // hidden-source-line
