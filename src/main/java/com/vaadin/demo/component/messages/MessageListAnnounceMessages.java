package com.vaadin.demo.component.messages;

import com.vaadin.demo.DemoExporter; // hidden-source-line
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.component.messages.MessageInput;
import com.vaadin.flow.component.messages.MessageList;
import com.vaadin.flow.component.messages.MessageListItem;
import com.vaadin.flow.router.Route;

@Route("message-list-announce-messages")
public class MessageListAnnounceMessages extends Div {

    public MessageListAnnounceMessages() {
        // tag::snippet[]
        MessageList list = new MessageList(new MessageListItem(
                "Hi! Type a message and send it.", "Matt Mambo"));
        list.setAnnounceMessages(true);

        MessageInput input = new MessageInput();
        input.addSubmitListener(event -> list.addItem(
                new MessageListItem(event.getValue(), "Linsey Listy")));
        // end::snippet[]

        add(list, input);
    }

    public static class Exporter // hidden-source-line
            extends DemoExporter<MessageListAnnounceMessages> { // hidden-source-line
    } // hidden-source-line
}
