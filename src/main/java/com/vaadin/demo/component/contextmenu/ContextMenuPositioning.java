package com.vaadin.demo.component.contextmenu;

import java.util.Arrays;

import com.vaadin.demo.DemoExporter; // hidden-source-line
import com.vaadin.flow.component.card.Card;
import com.vaadin.flow.component.card.CardVariant;
import com.vaadin.flow.component.contextmenu.ContextMenu;
import com.vaadin.flow.component.contextmenu.ContextMenuPosition;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.component.orderedlayout.VerticalLayout;
import com.vaadin.flow.component.select.Select;
import com.vaadin.flow.router.Route;

@Route("context-menu-positioning")
public class ContextMenuPositioning extends VerticalLayout {

    public ContextMenuPositioning() {
        setPadding(true);
        setSpacing(true);
        setAlignItems(Alignment.CENTER);

        Card card = new Card();
        card.setTitle("Quarterly report");
        card.addThemeVariants(CardVariant.OUTLINED);
        card.add(new Div("Click the card to open the menu."));

        Select<ContextMenuPosition> select = new Select<>();
        select.setLabel("Position");
        select.setItems(Arrays.asList(ContextMenuPosition.values()));
        select.setValue(ContextMenuPosition.BOTTOM_START);
        select.setItemLabelGenerator((item) -> {
            String label = "";
            String[] parts = item.toString().split("_");
            for (String p : parts) {
                label += p.substring(0, 1) + p.substring(1).toLowerCase() + " ";
            }
            return label.trim();
        });

        // tag::snippet[]
        ContextMenu menu = new ContextMenu(card);
        menu.setOpenOnClick(true);
        menu.setPosition(ContextMenuPosition.BOTTOM_START);
        menu.addItem("Open");
        menu.addItem("Rename");
        menu.addItem("Delete");
        // end::snippet[]

        select.addValueChangeListener(
                event -> menu.setPosition(event.getValue()));

        add(card, select);
    }

    public static class Exporter extends DemoExporter<ContextMenuPositioning> { // hidden-source-line
    } // hidden-source-line
}
