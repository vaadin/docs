package com.vaadin.demo.component.sidenav;

import com.vaadin.flow.component.badge.Badge;
import com.vaadin.flow.component.badge.BadgeVariant;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.component.icon.VaadinIcon;
import com.vaadin.flow.component.sidenav.SideNav;
import com.vaadin.flow.component.sidenav.SideNavItem;
import com.vaadin.flow.router.Route;
import com.vaadin.demo.DemoExporter; // hidden-source-line
import com.vaadin.demo.component.sidenav.views.CalendarView;
import com.vaadin.demo.component.sidenav.views.InboxView;
import com.vaadin.demo.component.sidenav.views.MessagesView;
import com.vaadin.demo.component.sidenav.views.SentView;
import com.vaadin.demo.component.sidenav.views.TrashView;
import com.vaadin.demo.component.sidenav.views.UsersView;

@Route("side-nav-icon-on-top")
public class SideNavIconOnTop extends Div {

    public SideNavIconOnTop() {
        // tag::snippet[]
        SideNav nav = new SideNav();
        nav.getElement().setProperty("mode", "icon-on-top");

        SideNavItem messagesLink = new SideNavItem("Messages",
                MessagesView.class, VaadinIcon.ENVELOPE.create());
        Badge messagesCounter = new Badge("unread messages", 12);
        messagesCounter.addThemeVariants(BadgeVariant.FILLED,
                BadgeVariant.NUMBER_ONLY);
        messagesLink.setSuffixComponent(messagesCounter);
        messagesLink.addItem(new SideNavItem("Inbox", InboxView.class));
        messagesLink.addItem(new SideNavItem("Sent", SentView.class));
        messagesLink.addItem(new SideNavItem("Trash", TrashView.class));

        SideNavItem calendarLink = new SideNavItem("Calendar",
                CalendarView.class, VaadinIcon.CALENDAR.create());
        SideNavItem usersLink = new SideNavItem("Users", UsersView.class,
                VaadinIcon.GROUP.create());

        nav.addItem(messagesLink, calendarLink, usersLink);
        // end::snippet[]

        Div navWrapper = new Div(nav);
        navWrapper.setWidth("fit-content");
        add(navWrapper);

        nav.getElement().executeJs("window.patchSideNavNavigation(this);"); // hidden-source-line

        this.addClassName("side-nav-sample");
    }

    public static class Exporter extends DemoExporter<SideNavIconOnTop> { // hidden-source-line
    } // hidden-source-line
}
