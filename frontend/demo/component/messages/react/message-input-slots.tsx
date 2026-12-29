import '@vaadin/icons';
import { reactExample } from 'Frontend/demo/react-example'; // hidden-source-line
import React from 'react';
import { Badge } from '@vaadin/react-components/Badge.js';
import { Button } from '@vaadin/react-components/Button.js';
import { Icon } from '@vaadin/react-components/Icon.js';
import { MessageInput } from '@vaadin/react-components/MessageInput.js';

function Example() {
  return (
    // tag::snippet[]
    <MessageInput>
      <Button slot="prefix" theme="tertiary" aria-label="Attach file">
        <Icon icon="vaadin:paperclip" />
      </Button>

      <div slot="header">
        <Badge>
          <Icon icon="vaadin:file-text-o" slot="icon" />
          report.pdf
        </Badge>
      </div>

      <span slot="footer" style={{ color: 'var(--vaadin-text-color-secondary)' }}>
        Visible to all members of the channel
      </span>
    </MessageInput>
    // end::snippet[]
  );
}

export default reactExample(Example); // hidden-source-line
