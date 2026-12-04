import '@vaadin/icons';
import { reactExample } from 'Frontend/demo/react-example'; // hidden-source-line
import React from 'react';
import {
  AppLayout,
  DrawerToggle,
  Icon,
  SideNav,
  SideNavItem,
  Tooltip,
} from '@vaadin/react-components';
import { patchSideNavNavigation } from '../../side-nav/react/side-nav-helper'; // hidden-source-line

const h1Style = {
  fontSize: '1.125rem',
  margin: 0,
};

function Example() {
  return (
    <AppLayout>
      {/* tag::snippet[] */}
      <DrawerToggle slot="navbar">
        <Tooltip slot="tooltip" text="Show or hide the menu" />
      </DrawerToggle>
      {/* end::snippet[] */}
      <h1 slot="navbar" style={h1Style}>
        MyApp
      </h1>
      <SideNav
        slot="drawer"
        style={{ margin: 'var(--vaadin-gap-s)' }}
        ref={patchSideNavNavigation} // hidden-source-line
      >
        <SideNavItem path="/dashboard">
          <Icon icon="vaadin:dashboard" slot="prefix" />
          Dashboard
        </SideNavItem>
        <SideNavItem path="/orders">
          <Icon icon="vaadin:cart" slot="prefix" />
          Orders
        </SideNavItem>
      </SideNav>
    </AppLayout>
  );
}

export default reactExample(Example); // hidden-source-line
