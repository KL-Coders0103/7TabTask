package com.TabTask.service;

import com.TabTask.dao.PrefixDAO;
import com.TabTask.model.Prefix;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.servlet.http.HttpServletResponse;
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.List;

@Service
public class PdfService {

    @Autowired
    private PrefixDAO dao;

    public void exportPdf(HttpServletResponse response) throws Exception {

        List<Prefix> list = dao.getAll();

        StringBuilder html = new StringBuilder();

        html.append("<h1>Prefix Report</h1>");
        html.append("<table border='1'>");

        for (Prefix p : list) {
            html.append("<tr>")
                    .append("<td>").append(p.getId()).append("</td>")
                    .append("<td>").append(p.getPrefix()).append("</td>")
                    .append("<td>").append(p.getGender()).append("</td>")
                    .append("<td>").append(p.getPrefOf()).append("</td>")
                    .append("</tr>");
        }

        html.append("</table>");

        URL url = new URL("http://localhost:3000/generate-pdf");
        HttpURLConnection conn = (HttpURLConnection) url.openConnection();

        conn.setRequestMethod("POST");
        conn.setDoOutput(true);
        conn.setRequestProperty("Content-Type", "application/json");

        String json = "{\"html\":\"" + html.toString().replace("\"","\\\"") + "\"}";

        conn.getOutputStream().write(json.getBytes());

        response.setContentType("application/pdf");
        response.setHeader("Content-Disposition",
                "attachment; filename=prefix.pdf");

        InputStream is = conn.getInputStream();
        OutputStream out = response.getOutputStream();

        byte[] buf = new byte[1024];
        int len;

        while ((len = is.read(buf)) != -1)
            out.write(buf, 0, len);

        is.close();
        out.close();
    }
}
