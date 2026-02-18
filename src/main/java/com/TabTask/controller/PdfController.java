package com.TabTask.controller;

import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpServletResponse;
import java.io.*;

@RestController
@RequestMapping("/pdf")
public class PdfController {

    @GetMapping("/export")
    public void exportPdf(HttpServletResponse response) throws Exception {

        String projectPath = "C:\\Users\\loves\\IdeaProjects\\Oakland\\7TabTaskNew";
        String scriptPath  = projectPath + "\\generatePdf.js";

        ProcessBuilder pb = new ProcessBuilder(
                "cmd.exe", "/c",
                "node \"" + scriptPath + "\""
        );

        pb.directory(new File(projectPath));
        pb.redirectErrorStream(true);

        Process process = pb.start();
        BufferedReader reader = new BufferedReader(
                new InputStreamReader(process.getInputStream()));

        String line;
        while ((line = reader.readLine()) != null) {
            System.out.println(line);
        }

        process.waitFor();

        File pdfFile = new File(projectPath + "\\report.pdf");

        if (!pdfFile.exists()) {
            throw new RuntimeException("PDF not generated!");
        }

        response.setContentType("application/pdf");
        response.setHeader("Content-Disposition",
                "attachment; filename=report.pdf");

        try (InputStream is = new FileInputStream(pdfFile);
             OutputStream os = response.getOutputStream()) {

            byte[] buffer = new byte[1024];
            int bytesRead;

            while ((bytesRead = is.read(buffer)) != -1) {
                os.write(buffer, 0, bytesRead);
            }
        }
    }
}
