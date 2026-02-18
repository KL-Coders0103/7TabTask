package com.TabTask.service;

import com.TabTask.dao.PrefixDAO;
import com.TabTask.model.Prefix;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import javax.servlet.http.HttpServletResponse;
import java.util.List;

@Service
@Transactional
public class ExcelService {

    @Autowired
    private PrefixDAO dao;

    public void exportExcel(HttpServletResponse response) throws Exception {

        List<Prefix> list = dao.getAll();

        Workbook wb = new XSSFWorkbook();
        Sheet sheet = wb.createSheet("Prefix Data");

        Row h = sheet.createRow(0);
        h.createCell(0).setCellValue("Prefix");
        h.createCell(1).setCellValue("Gender");
        h.createCell(2).setCellValue("Prefix Of");

        int row = 1;

        for (Prefix p : list) {
            Row r = sheet.createRow(row++);
            r.createCell(0).setCellValue(p.getPrefix());
            r.createCell(1).setCellValue(p.getGender());
            r.createCell(2).setCellValue(p.getPrefOf());
        }

        response.setContentType(
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader(
                "Content-Disposition", "attachment; filename=prefix.xlsx");

        wb.write(response.getOutputStream());
        wb.close();
    }

    public void exportTemplate(HttpServletResponse response) throws Exception {

        Workbook wb = new XSSFWorkbook();
        Sheet sheet = wb.createSheet("Template");

        Row h = sheet.createRow(0);
        h.createCell(0).setCellValue("Prefix");
        h.createCell(1).setCellValue("Gender");
        h.createCell(2).setCellValue("Prefix Of");

        response.setContentType(
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader(
                "Content-Disposition", "attachment; filename=template.xlsx");

        wb.write(response.getOutputStream());
        wb.close();
    }

    public void importExcel(MultipartFile file) throws Exception {

        Workbook wb = new XSSFWorkbook(file.getInputStream());
        Sheet sheet = wb.getSheetAt(0);

        for (int i = 1; i <= sheet.getLastRowNum(); i++) {

            Row row = sheet.getRow(i);
            if (row == null) continue;

            Prefix p = new Prefix();

            p.setPrefix(row.getCell(0).getStringCellValue());
            p.setGender(row.getCell(1).getStringCellValue());
            p.setPrefOf(row.getCell(2).getStringCellValue());

            dao.save(p);
        }

        wb.close();
    }
}
