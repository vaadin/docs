package com.vaadin.demo.component.contextmenu;

import java.util.Arrays;

import com.vaadin.demo.DemoExporter; // hidden-source-line
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.contextmenu.ContextMenu;
import com.vaadin.flow.component.contextmenu.ContextMenuPosition;
import com.vaadin.flow.component.orderedlayout.VerticalLayout;
import com.vaadin.flow.component.select.Select;
import com.vaadin.flow.router.Route;

@Route("context-menu-positioning")
public class ContextMenuPositioning extends VerticalLayout {

    public ContextMenuPositioning() {
        setPadding(true);
        setSpacing(true);
        setAlignItems(Alignment.CENTER);

        Button button = new Button("Open");
        button.getStyle().set("margin-top", "1rem");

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
        ContextMenu menu = new ContextMenu(button);
        menu.setOpenOnClick(true);
        menu.setPosition(ContextMenuPosition.BOTTOM_START);
        menu.addItem("View");
        menu.addItem("Edit");
        menu.addItem("Delete");

        select.addValueChangeListener(
                event -> menu.setPosition(event.getValue()));
        // end::snippet[]

        add(button, select);
    }

    public static class Exporter extends DemoExporter<ContextMenuPositioning> { // hidden-source-line
    } // hidden-source-line
}
