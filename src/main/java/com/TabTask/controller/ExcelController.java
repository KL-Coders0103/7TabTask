package com.TabTask.controller;

import com.TabTask.service.ExcelService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import javax.servlet.http.HttpServletResponse;

@RestController
@RequestMapping("/excel")
public class ExcelController {

    @Autowired
    private ExcelService excelService;

    @GetMapping("/export")
    public void exportExcel(
            @RequestParam(required = false) String type,
            HttpServletResponse response) throws Exception {

        if ("template".equalsIgnoreCase(type)) {
            excelService.exportTemplate(response);
        } else {
            excelService.exportExcel(response);
        }
    }

    @PostMapping("/upload")
    public String uploadExcel(@RequestParam("file") MultipartFile file)
            throws Exception {

        excelService.importExcel(file);
        return "Upload Success";
    }
}
