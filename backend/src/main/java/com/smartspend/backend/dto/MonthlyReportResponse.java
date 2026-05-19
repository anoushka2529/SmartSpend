package com.smartspend.backend.dto;

import java.util.List;

public class MonthlyReportResponse {

    private Double totalExpenses;
    private Double totalSubscriptions;
    private Double monthlyBudget;
    private Double remainingBudget;
    private String topCategory;
    private Double highestExpense;
    private List<CategoryInsightResponse> categoryInsights;

    public MonthlyReportResponse() {
    }

    public MonthlyReportResponse(
            Double totalExpenses,
            Double totalSubscriptions,
            Double monthlyBudget,
            Double remainingBudget,
            String topCategory,
            Double highestExpense,
            List<CategoryInsightResponse> categoryInsights) {
        this.totalExpenses = totalExpenses;
        this.totalSubscriptions = totalSubscriptions;
        this.monthlyBudget = monthlyBudget;
        this.remainingBudget = remainingBudget;
        this.topCategory = topCategory;
        this.highestExpense = highestExpense;
        this.categoryInsights = categoryInsights;
    }

    public Double getTotalExpenses() {
        return totalExpenses;
    }

    public Double getTotalSubscriptions() {
        return totalSubscriptions;
    }

    public Double getMonthlyBudget() {
        return monthlyBudget;
    }

    public Double getRemainingBudget() {
        return remainingBudget;
    }

    public String getTopCategory() {
        return topCategory;
    }

    public Double getHighestExpense() {
        return highestExpense;
    }

    public List<CategoryInsightResponse> getCategoryInsights() {
        return categoryInsights;
    }
}
