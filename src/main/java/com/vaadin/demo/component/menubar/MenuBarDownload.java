package com.vaadin.demo.component.menubar;

import java.io.ByteArrayInputStream;
import java.nio.charset.StandardCharsets;

import com.vaadin.flow.component.contextmenu.SubMenu;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.component.menubar.MenuBar;
import com.vaadin.flow.router.Route;
import com.vaadin.flow.server.streams.DownloadHandler;
import com.vaadin.flow.server.streams.DownloadResponse;
import com.vaadin.demo.DemoExporter; // hidden-source-line

@Route("menu-bar-download")
public class MenuBarDownload extends Div {
    public MenuBarDownload() {
        // tag::snippet[]
        MenuBar menuBar = new MenuBar();

        SubMenu exportSubMenu = menuBar.addItem("Export").getSubMenu();
        exportSubMenu.addItem("CSV")
                .setDownloadHandler(DownloadHandler.fromInputStream(
                        event -> createReport("report.csv", "text/csv")));
        exportSubMenu.addItem("Plain Text")
                .setDownloadHandler(DownloadHandler.fromInputStream(
                        event -> createReport("report.txt", "text/plain")));
        // end::snippet[]

        add(menuBar);
    }

    private static DownloadResponse createReport(String fileName,
            String contentType) {
        byte[] content = "Month,Sales\nJanuary,1200\nFebruary,1350\n"
                .getBytes(StandardCharsets.UTF_8);
        return new DownloadResponse(new ByteArrayInputStream(content), fileName,
                contentType, content.length);
    }

    public static class Exporter extends DemoExporter<MenuBarDownload> { // hidden-source-line
    } // hidden-source-line
}
