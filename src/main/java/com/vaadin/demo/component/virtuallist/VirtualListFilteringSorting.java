package com.vaadin.demo.component.virtuallist;

import com.vaadin.flow.component.avatar.Avatar;
import com.vaadin.flow.component.card.Card;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.component.icon.Icon;
import com.vaadin.flow.component.icon.VaadinIcon;
import com.vaadin.flow.component.orderedlayout.FlexComponent;
import com.vaadin.flow.component.orderedlayout.HorizontalLayout;
import com.vaadin.flow.component.orderedlayout.VerticalLayout;
import com.vaadin.flow.component.select.Select;
import com.vaadin.flow.component.textfield.TextField;
import com.vaadin.flow.component.virtuallist.VirtualList;
import com.vaadin.flow.data.provider.ListDataProvider;
import com.vaadin.flow.data.provider.SortDirection;
import com.vaadin.flow.data.renderer.ComponentRenderer;
import com.vaadin.flow.data.value.ValueChangeMode;
import com.vaadin.flow.function.ValueProvider;
import com.vaadin.flow.router.Route;

import com.vaadin.demo.DemoExporter; // hidden-source-line
import com.vaadin.demo.domain.DataService;
import com.vaadin.demo.domain.Person;

@Route("virtual-list-filtering-sorting")
public class VirtualListFilteringSorting extends VerticalLayout {

    // tag::snippet[]
    public VirtualListFilteringSorting() {
        setPadding(false);

        VirtualList<Person> list = new VirtualList<>();
        list.setWidthFull();
        list.setHeight("400px");
        list.setRenderer(new ComponentRenderer<>(PersonCard::new));
        ListDataProvider<Person> dataProvider = new ListDataProvider<>(
                DataService.getPeople());
        list.setDataProvider(dataProvider);

        TextField searchField = new TextField();
        searchField.setPlaceholder("Search");
        searchField.setPrefixComponent(new Icon(VaadinIcon.SEARCH));
        searchField.setValueChangeMode(ValueChangeMode.EAGER);
        searchField.addValueChangeListener(event -> {
            String searchTerm = event.getValue().trim().toLowerCase();
            dataProvider.setFilter(person -> searchTerm.isEmpty()
                    || matches(person.getFullName(), searchTerm)
                    || matches(person.getEmail(), searchTerm)
                    || matches(person.getProfession(), searchTerm));
        });

        Select<SortOption> sortSelect = new Select<>();
        sortSelect.setLabel("Sort by");
        sortSelect.setItems(SortOption.values());
        sortSelect.setItemLabelGenerator(SortOption::getLabel);
        sortSelect.addValueChangeListener(event -> dataProvider.setSortOrder(
                event.getValue().getSortKey(), SortDirection.ASCENDING));
        sortSelect.setValue(SortOption.FIRST_NAME);

        HorizontalLayout toolbar = new HorizontalLayout(searchField,
                sortSelect);
        toolbar.setWidthFull();
        toolbar.setAlignItems(FlexComponent.Alignment.BASELINE);
        toolbar.setFlexGrow(1, searchField);

        add(toolbar, list);
    }

    private static boolean matches(String value, String searchTerm) {
        return value.toLowerCase().contains(searchTerm);
    }

    private enum SortOption {
        FIRST_NAME("First name", Person::getFirstName),
        LAST_NAME("Last name", Person::getLastName),
        PROFESSION("Profession", Person::getProfession);

        private final String label;
        private final ValueProvider<Person, String> sortKey;

        SortOption(String label, ValueProvider<Person, String> sortKey) {
            this.label = label;
            this.sortKey = sortKey;
        }

        public String getLabel() {
            return label;
        }

        public ValueProvider<Person, String> getSortKey() {
            return sortKey;
        }
    }

    private static class PersonCard extends Div {

        PersonCard(Person person) {
            // Padding instead of margin, so that the space between the
            // cards is included in the measured item height
            getStyle().set("padding-bottom", "var(--vaadin-gap-s)");

            Card card = new Card();
            card.setHeaderPrefix(
                    new Avatar(person.getFullName(), person.getPictureUrl()));
            card.setTitle(new Div(person.getFullName()));
            card.setSubtitle(new Div(person.getProfession()));
            card.add(new Div(person.getEmail()),
                    new Div(person.getAddress().getPhone()));
            add(card);
        }
    }
    // end::snippet[]

    public static class Exporter // hidden-source-line
            extends DemoExporter<VirtualListFilteringSorting> { // hidden-source-line
    } // hidden-source-line
}
