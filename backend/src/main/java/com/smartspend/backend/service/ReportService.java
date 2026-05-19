package com.smartspend.backend.service;

import com.smartspend.backend.dto.CategoryInsightResponse;
import com.smartspend.backend.dto.MonthlyReportResponse;
import com.smartspend.backend.entity.Budget;
import com.smartspend.backend.entity.Expense;
import com.smartspend.backend.entity.Subscription;
import com.smartspend.backend.repository.BudgetRepository;
import com.smartspend.backend.repository.ExpenseRepository;
import com.smartspend.backend.repository.SubscriptionRepository;

import com.lowagie.text.Document;
import com.lowagie.text.Font;
import com.lowagie.text.FontFactory;
import com.lowagie.text.Paragraph;
import com.lowagie.text.pdf.PdfWriter;

import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.time.LocalDate;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class ReportService {

    private final ExpenseRepository expenseRepository;
    private final SubscriptionRepository subscriptionRepository;
    private final BudgetRepository budgetRepository;

    public byte[] generateMonthlyPdf(Long userId) {

        MonthlyReportResponse report = getMonthlyReport(userId);

        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();

        Document document = new Document();

        try {
            PdfWriter.getInstance(document, outputStream);

            document.open();

            Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 20);
            Font headingFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 14);
            Font normalFont = FontFactory.getFont(FontFactory.HELVETICA, 12);

            document.add(new Paragraph("SmartSpend Monthly Financial Report", titleFont));
            document.add(new Paragraph(" "));

            document.add(new Paragraph("Summary", headingFont));
            document.add(new Paragraph("Total Expenses: Rs. " + report.getTotalExpenses(), normalFont));
            document.add(new Paragraph("Total Subscriptions: Rs. " + report.getTotalSubscriptions(), normalFont));
            document.add(new Paragraph("Monthly Budget: Rs. " + report.getMonthlyBudget(), normalFont));
            document.add(new Paragraph("Remaining Budget: Rs. " + report.getRemainingBudget(), normalFont));
            document.add(new Paragraph("Top Spending Category: " + report.getTopCategory(), normalFont));
            document.add(new Paragraph("Highest Expense: Rs. " + report.getHighestExpense(), normalFont));

            document.add(new Paragraph(" "));
            document.add(new Paragraph("Category Insights", headingFont));

            for (CategoryInsightResponse insight : report.getCategoryInsights()) {
                document.add(new Paragraph(
                        insight.getCategory() + " - Rs. " + insight.getAmount()
                                + " (" + insight.getPercentage() + "%)",
                        normalFont));
            }

            document.close();

        } catch (Exception e) {
            e.printStackTrace();
        }

        return outputStream.toByteArray();
    }

    public ReportService(
            ExpenseRepository expenseRepository,
            SubscriptionRepository subscriptionRepository,
            BudgetRepository budgetRepository) {
        this.expenseRepository = expenseRepository;
        this.subscriptionRepository = subscriptionRepository;
        this.budgetRepository = budgetRepository;
    }

    public MonthlyReportResponse getMonthlyReport(Long userId) {

        List<Expense> expenses = expenseRepository.findByUserId(userId);
        List<Subscription> subscriptions = subscriptionRepository.findByUserId(userId);

        Double totalExpenses = expenses.stream()
                .mapToDouble(Expense::getAmount)
                .sum();

        Double totalSubscriptions = subscriptions.stream()
                .mapToDouble(Subscription::getCost)
                .sum();

        Double highestExpense = expenses.stream()
                .mapToDouble(Expense::getAmount)
                .max()
                .orElse(0.0);

        Map<String, Double> categoryMap = new HashMap<>();

        for (Expense expense : expenses) {
            categoryMap.put(
                    expense.getCategory(),
                    categoryMap.getOrDefault(expense.getCategory(), 0.0) + expense.getAmount());
        }

        String topCategory = "None";
        Double topAmount = 0.0;

        for (String category : categoryMap.keySet()) {
            if (categoryMap.get(category) > topAmount) {
                topAmount = categoryMap.get(category);
                topCategory = category;
            }
        }

        List<CategoryInsightResponse> insights = new ArrayList<>();

        for (String category : categoryMap.keySet()) {
            Double amount = categoryMap.get(category);
            Double percentage = totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0.0;

            insights.add(new CategoryInsightResponse(
                    category,
                    amount,
                    Math.round(percentage * 10.0) / 10.0));
        }

        LocalDate today = LocalDate.now();

        Optional<Budget> budgetOptional = budgetRepository.findByUserIdAndMonthAndYear(
                userId,
                today.getMonth().name(),
                today.getYear());

        Double monthlyBudget = budgetOptional
                .map(Budget::getMonthlyLimit)
                .orElse(0.0);

        Double remainingBudget = monthlyBudget - totalExpenses;

        return new MonthlyReportResponse(
                totalExpenses,
                totalSubscriptions,
                monthlyBudget,
                remainingBudget,
                topCategory,
                highestExpense,
                insights);
    }

    public String generateExpensesCsv(Long userId) {

        List<Expense> expenses = expenseRepository.findByUserId(userId);

        StringBuilder csv = new StringBuilder();
        csv.append("Category,Amount,Date,Payment Method,Notes\n");

        for (Expense expense : expenses) {
            csv.append(expense.getCategory()).append(",");
            csv.append(expense.getAmount()).append(",");
            csv.append(expense.getExpenseDate()).append(",");
            csv.append(expense.getPaymentMethod()).append(",");
            csv.append(expense.getNotes()).append("\n");
        }

        return csv.toString();
    }

    public String generateSubscriptionsCsv(Long userId) {

        List<Subscription> subscriptions = subscriptionRepository.findByUserId(userId);

        StringBuilder csv = new StringBuilder();
        csv.append("Subscription Name,Cost,Billing Cycle,Renewal Date,Category\n");

        for (Subscription subscription : subscriptions) {
            csv.append(subscription.getSubscriptionName()).append(",");
            csv.append(subscription.getCost()).append(",");
            csv.append(subscription.getBillingCycle()).append(",");
            csv.append(subscription.getRenewalDate()).append(",");
            csv.append(subscription.getCategory()).append("\n");
        }

        return csv.toString();
    }
}