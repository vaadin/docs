package com.vaadin.demo.component.applayout;

import com.vaadin.flow.component.applayout.AppLayout;
import com.vaadin.flow.component.applayout.DrawerToggle;
import com.vaadin.flow.component.html.H1;
import com.vaadin.flow.component.icon.VaadinIcon;
import com.vaadin.flow.component.sidenav.SideNav;
import com.vaadin.flow.component.sidenav.SideNavItem;
import com.vaadin.flow.router.Route;
import com.vaadin.demo.DemoExporter; // hidden-source-line

@Route("app-layout-drawer-toggle-tooltip")
public class AppLayoutDrawerToggleTooltip extends AppLayout {

    public AppLayoutDrawerToggleTooltip() {
        // tag::snippet[]
        DrawerToggle toggle = new DrawerToggle();
        toggle.setTooltipText("Show or hide the menu");
        // end::snippet[]

        H1 title = new H1("MyApp");
        title.getStyle().set("font-size", "1.125rem").set("margin", "0");

        SideNav nav = new SideNav();
        nav.getElement().executeJs("window.patchSideNavNavigation(this);"); // hidden-source-line
        nav.getStyle().set("margin", "var(--vaadin-gap-s)");
        nav.addItem(
                new SideNavItem("Dashboard", "/dashboard",
                        VaadinIcon.DASHBOARD.create()),
                new SideNavItem("Orders", "/orders", VaadinIcon.CART.create()));

        addToDrawer(nav);
        addToNavbar(toggle, title);
    }

    public static class Exporter // hidden-source-line
            extends DemoExporter<AppLayoutDrawerToggleTooltip> { // hidden-source-line
    } // hidden-source-line
}
