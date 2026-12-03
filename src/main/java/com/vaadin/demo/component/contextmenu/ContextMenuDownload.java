package com.vaadin.demo.component.contextmenu;

import java.io.ByteArrayInputStream;
import java.nio.charset.StandardCharsets;

import com.vaadin.demo.DemoExporter; // hidden-source-line
import com.vaadin.flow.component.contextmenu.ContextMenu;
import com.vaadin.flow.component.contextmenu.MenuItem;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.component.html.Paragraph;
import com.vaadin.flow.router.Route;
import com.vaadin.flow.server.streams.DownloadHandler;
import com.vaadin.flow.server.streams.DownloadResponse;

@Route("context-menu-download")
public class ContextMenuDownload extends Div {

    public ContextMenuDownload() {
        Paragraph paragraph = new Paragraph(
                "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.");
        add(paragraph);

        ContextMenu menu = new ContextMenu(paragraph);
        // tag::snippet[]
        // The handler runs without the session lock, so read the text here
        String text = paragraph.getText();
        MenuItem export = menu.addItem("Export as Text");
        export.setDownloadHandler(DownloadHandler.fromInputStream(event -> {
            byte[] content = text.getBytes(StandardCharsets.UTF_8);
            return new DownloadResponse(new ByteArrayInputStream(content),
                    "paragraph.txt", "text/plain", content.length);
        }));
        // end::snippet[]
    }

    public static class Exporter // hidden-source-line
            extends DemoExporter<ContextMenuDownload> { // hidden-source-line
    } // hidden-source-line
}
