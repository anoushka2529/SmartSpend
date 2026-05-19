package com.smartspend.backend.controller;

import com.smartspend.backend.dto.MonthlyReportResponse;
import com.smartspend.backend.service.ReportService;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/reports")
@CrossOrigin(origins = "*")
public class ReportController {

    private final ReportService reportService;

    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    @GetMapping("/monthly/{userId}")
    public MonthlyReportResponse getMonthlyReport(@PathVariable Long userId) {
        return reportService.getMonthlyReport(userId);
    }

    @GetMapping("/export/expenses/csv/{userId}")
    public ResponseEntity<String> exportExpensesCsv(@PathVariable Long userId) {

        String csv = reportService.generateExpensesCsv(userId);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.TEXT_PLAIN);
        headers.setContentDisposition(
                ContentDisposition.attachment()
                        .filename("expenses_report.csv")
                        .build());

        return new ResponseEntity<>(csv, headers, HttpStatus.OK);
    }

    @GetMapping("/export/subscriptions/csv/{userId}")
    public ResponseEntity<String> exportSubscriptionsCsv(@PathVariable Long userId) {

        String csv = reportService.generateSubscriptionsCsv(userId);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.TEXT_PLAIN);
        headers.setContentDisposition(
                ContentDisposition.attachment()
                        .filename("subscriptions_report.csv")
                        .build());

        return new ResponseEntity<>(csv, headers, HttpStatus.OK);
    }

    @GetMapping("/export/pdf/{userId}")
    public ResponseEntity<byte[]> exportMonthlyPdf(@PathVariable Long userId) {

        byte[] pdfBytes = reportService.generateMonthlyPdf(userId);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_PDF);
        headers.setContentDisposition(
                ContentDisposition.attachment()
                        .filename("smartspend_monthly_report.pdf")
                        .build());

        return new ResponseEntity<>(pdfBytes, headers, HttpStatus.OK);
    }
}
