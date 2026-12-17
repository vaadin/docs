import '@vaadin/icons';
import { reactExample } from 'Frontend/demo/react-example'; // hidden-source-line
import React from 'react';
import { Badge } from '@vaadin/react-components/Badge.js';
import { Icon } from '@vaadin/react-components/Icon.js';
import { SideNav } from '@vaadin/react-components/SideNav.js';
import { SideNavItem } from '@vaadin/react-components/SideNavItem.js';
import { patchSideNavNavigation } from './side-nav-helper'; // hidden-source-line

function Example() {
  return (
    <div className="side-nav-sample">
      <div style={{ width: 'fit-content' }}>
        {/* tag::snippet[] */}
        <SideNav
          mode="icon-on-top"
          ref={patchSideNavNavigation} // hidden-source-line
        >
          <SideNavItem path="/messages">
            <Icon icon="vaadin:envelope" slot="prefix" />
            Messages
            <Badge number={12} theme="filled number-only" slot="suffix">
              unread messages
            </Badge>
            <SideNavItem path="/inbox" slot="children">
              Inbox
            </SideNavItem>
            <SideNavItem path="/sent" slot="children">
              Sent
            </SideNavItem>
            <SideNavItem path="/trash" slot="children">
              Trash
            </SideNavItem>
          </SideNavItem>
          <SideNavItem path="/calendar">
            <Icon icon="vaadin:calendar" slot="prefix" />
            Calendar
          </SideNavItem>
          <SideNavItem path="/users">
            <Icon icon="vaadin:group" slot="prefix" />
            Users
          </SideNavItem>
        </SideNav>
        {/* end::snippet[] */}
      </div>
    </div>
  );
}

export default reactExample(Example); // hidden-source-line
