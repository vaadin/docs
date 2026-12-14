package com.vaadin.demo.component.pdfviewer;

import com.vaadin.demo.DemoExporter; // hidden-source-line
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.component.pdfviewer.PdfViewer;
import com.vaadin.flow.router.Route;
import com.vaadin.flow.server.streams.DownloadHandler;

@Route("pdf-viewer-sidebar")
public class PdfViewerSidebar extends Div {

    public PdfViewerSidebar() {
        PdfViewer viewer = new PdfViewer(DownloadHandler.forClassResource(
                getClass(), "/documents/user-guide.pdf", "user-guide.pdf"));
        viewer.setHeight("500px");
        // tag::snippet[]
        viewer.setSidebarOpened(true);
        // end::snippet[]

        add(viewer);
    }

    public static class Exporter extends DemoExporter<PdfViewerSidebar> { // hidden-source-line
    } // hidden-source-line
}
