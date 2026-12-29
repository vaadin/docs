package com.vaadin.demo.component.messages;

import com.vaadin.demo.DemoExporter; // hidden-source-line
import com.vaadin.flow.component.badge.Badge;
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.button.ButtonVariant;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.component.html.Span;
import com.vaadin.flow.component.icon.VaadinIcon;
import com.vaadin.flow.component.messages.MessageInput;
import com.vaadin.flow.router.Route;

@Route("message-input-slots")
public class MessageInputSlots extends Div {

    public MessageInputSlots() {
        // tag::snippet[]
        MessageInput input = new MessageInput();

        Button attachButton = new Button(VaadinIcon.PAPERCLIP.create());
        attachButton.addThemeVariants(ButtonVariant.TERTIARY);
        attachButton.setAriaLabel("Attach file");
        input.setPrefixComponent(attachButton);

        Badge attachment = new Badge("report.pdf",
                VaadinIcon.FILE_TEXT_O.create());
        input.setHeaderComponent(new Div(attachment));

        Span hint = new Span("Visible to all members of the channel");
        hint.getStyle().set("color", "var(--vaadin-text-color-secondary)");
        input.setFooterComponent(hint);
        // end::snippet[]

        add(input);
    }

    public static class Exporter // hidden-source-line
            extends DemoExporter<MessageInputSlots> { // hidden-source-line
    } // hidden-source-line
}
