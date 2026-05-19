package com.smartspend.backend.dto;

public class DashboardSummaryResponse {

    private Double totalExpensesTillNow;
    private Double currentMonthExpenses;
    private Double currentMonthBudget;
    private Integer currentMonthWasteAlertCount;
    private Double currentMonthSubscriptions;

    public DashboardSummaryResponse() {
    }

    public DashboardSummaryResponse(
            Double totalExpensesTillNow,
            Double currentMonthExpenses,
            Double currentMonthBudget,
            Integer currentMonthWasteAlertCount,
            Double currentMonthSubscriptions) {
        this.totalExpensesTillNow = totalExpensesTillNow;
        this.currentMonthExpenses = currentMonthExpenses;
        this.currentMonthBudget = currentMonthBudget;
        this.currentMonthWasteAlertCount = currentMonthWasteAlertCount;
        this.currentMonthSubscriptions = currentMonthSubscriptions;
    }

    public Double getTotalExpensesTillNow() {
        return totalExpensesTillNow;
    }

    public Double getCurrentMonthExpenses() {
        return currentMonthExpenses;
    }

    public Double getCurrentMonthBudget() {
        return currentMonthBudget;
    }

    public Integer getCurrentMonthWasteAlertCount() {
        return currentMonthWasteAlertCount;
    }

    public Double getCurrentMonthSubscriptions() {
        return currentMonthSubscriptions;
    }
}