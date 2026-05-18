package com.smartspend.backend.dto;

public class DashboardSummaryResponse {

    private Double totalExpenses;
    private Double totalSubscriptionCost;
    private Double monthlyBudget;
    private Double remainingBudget;
    private Integer wasteAlertCount;

    public DashboardSummaryResponse() {
    }

    public DashboardSummaryResponse(Double totalExpenses, Double totalSubscriptionCost, Double monthlyBudget,
            Double remainingBudget, Integer wasteAlertCount) {
        this.totalExpenses = totalExpenses;
        this.totalSubscriptionCost = totalSubscriptionCost;
        this.monthlyBudget = monthlyBudget;
        this.remainingBudget = remainingBudget;
        this.wasteAlertCount = wasteAlertCount;
    }

    public Double getTotalExpenses() {
        return totalExpenses;
    }

    public Double getTotalSubscriptionCost() {
        return totalSubscriptionCost;
    }

    public Double getMonthlyBudget() {
        return monthlyBudget;
    }

    public Double getRemainingBudget() {
        return remainingBudget;
    }

    public Integer getWasteAlertCount() {
        return wasteAlertCount;
    }
}