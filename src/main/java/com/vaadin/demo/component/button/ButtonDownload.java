package com.vaadin.demo.component.button;

import java.io.ByteArrayInputStream;
import java.nio.charset.StandardCharsets;

import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.download.DownloadTarget;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.component.orderedlayout.HorizontalLayout;
import com.vaadin.flow.router.Route;
import com.vaadin.flow.server.streams.DownloadHandler;
import com.vaadin.flow.server.streams.DownloadResponse;
import com.vaadin.demo.DemoExporter; // hidden-source-line

@Route("button-download")
public class ButtonDownload extends Div {
    public ButtonDownload() {
        // tag::snippet[]
        Button export = new Button("Export");
        export.setDownloadHandler(DownloadHandler.fromInputStream(
                event -> createReport("report.csv", "text/csv")));

        Button view = new Button("View Report");
        view.setDownloadHandler(DownloadHandler.fromInputStream(
                event -> createReport("report.txt", "text/plain")));
        view.setDownloadTarget(DownloadTarget.NEW_TAB);
        // end::snippet[]

        HorizontalLayout layout = new HorizontalLayout(export, view);
        add(layout);
    }

    private static DownloadResponse createReport(String fileName,
            String contentType) {
        byte[] content = "Month,Sales\nJanuary,1200\nFebruary,1350\n"
                .getBytes(StandardCharsets.UTF_8);
        return new DownloadResponse(new ByteArrayInputStream(content), fileName,
                contentType, content.length);
    }

    public static class Exporter extends DemoExporter<ButtonDownload> { // hidden-source-line
    } // hidden-source-line
}
