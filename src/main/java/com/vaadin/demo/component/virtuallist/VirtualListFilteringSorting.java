package com.vaadin.demo.component.virtuallist;

import com.vaadin.flow.component.avatar.Avatar;
import com.vaadin.flow.component.card.Card;
import com.vaadin.flow.component.card.CardVariant;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.component.icon.VaadinIcon;
import com.vaadin.flow.component.orderedlayout.HorizontalLayout;
import com.vaadin.flow.component.orderedlayout.VerticalLayout;
import com.vaadin.flow.component.select.Select;
import com.vaadin.flow.component.textfield.TextField;
import com.vaadin.flow.component.virtuallist.VirtualList;
import com.vaadin.flow.data.provider.ListDataProvider;
import com.vaadin.flow.data.renderer.ComponentRenderer;
import com.vaadin.flow.data.value.ValueChangeMode;
import com.vaadin.flow.router.Route;

import java.util.Comparator;

import com.vaadin.demo.DemoExporter; // hidden-source-line
import com.vaadin.demo.domain.DataService;
import com.vaadin.demo.domain.Person;

@Route("virtual-list-filtering-sorting")
public class VirtualListFilteringSorting extends Div {

    // tag::snippet[]
    private enum SortOption {
        FIRST_NAME("First name", Comparator.comparing(Person::getFirstName)),
        LAST_NAME("Last name", Comparator.comparing(Person::getLastName)),
        PROFESSION("Profession", Comparator.comparing(Person::getProfession));

        private final String label;
        private final Comparator<Person> comparator;

        SortOption(String label, Comparator<Person> comparator) {
            this.label = label;
            this.comparator = comparator;
        }
    }

    public VirtualListFilteringSorting() {
        VirtualList<Person> list = new VirtualList<>();
        list.setRenderer(new ComponentRenderer<>(this::createPersonCard));
        ListDataProvider<Person> dataProvider = new ListDataProvider<>(
                DataService.getPeople());
        list.setDataProvider(dataProvider);

        TextField searchField = new TextField("Search");
        searchField.setPrefixComponent(VaadinIcon.SEARCH.create());
        searchField.setValueChangeMode(ValueChangeMode.EAGER);
        searchField.addValueChangeListener(event -> {
            String searchTerm = event.getValue().trim().toLowerCase();
            dataProvider.setFilter(person -> person.getFullName().toLowerCase()
                    .contains(searchTerm)
                    || person.getProfession().toLowerCase()
                            .contains(searchTerm));
        });

        Select<SortOption> sortSelect = new Select<>();
        sortSelect.setLabel("Sort by");
        sortSelect.setItems(SortOption.values());
        sortSelect.setItemLabelGenerator(option -> option.label);
        sortSelect.addValueChangeListener(event -> dataProvider
                .setSortComparator(event.getValue().comparator::compare));
        sortSelect.setValue(SortOption.LAST_NAME);
        // end::snippet[]

        HorizontalLayout toolbar = new HorizontalLayout(searchField,
                sortSelect);

        VerticalLayout layout = new VerticalLayout(toolbar, list);
        layout.setPadding(false);
        add(layout);
    }

    private Div createPersonCard(Person person) {
        Card card = new Card();
        card.addThemeVariants(CardVariant.OUTLINED);
        card.setHeaderPrefix(
                new Avatar(person.getFullName(), person.getPictureUrl()));
        card.setTitle(person.getFullName());
        card.setSubtitle(person.getProfession());
        card.add(new Div(person.getEmail()));

        // Padding instead of margin, so that the virtual list includes the
        // space between the cards in the height of each item
        Div wrapper = new Div(card);
        wrapper.getStyle().setPaddingBottom("var(--vaadin-gap-s)");
        return wrapper;
    }

    public static class Exporter // hidden-source-line
            extends DemoExporter<VirtualListFilteringSorting> { // hidden-source-line
    } // hidden-source-line
}
