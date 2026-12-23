package com.vaadin.demo.component.switchcomponent;

import com.vaadin.flow.component.checkbox.Switch;
import com.vaadin.flow.component.checkbox.SwitchVariant;
import com.vaadin.flow.component.orderedlayout.VerticalLayout;
import com.vaadin.flow.router.Route;
import com.vaadin.demo.DemoExporter; // hidden-source-line

@Route("switch-styles")
public class SwitchStyles extends VerticalLayout {

    public SwitchStyles() {
        setPadding(false);

        // tag::snippet[]
        Switch icon = new Switch("Icon");
        icon.addThemeVariants(SwitchVariant.ICON);
        icon.setValue(true);

        Switch small = new Switch("Small");
        // Only for Aura
        small.addThemeVariants(SwitchVariant.AURA_SMALL);

        Switch reverse = new Switch("Reverse");
        // Only for Aura
        reverse.addThemeVariants(SwitchVariant.AURA_REVERSE);
        // end::snippet[]

        add(icon, small, reverse);
    }

    public static class Exporter extends DemoExporter<SwitchStyles> { // hidden-source-line
    } // hidden-source-line
}
