package com.smartspend.backend.dto;

public class CategoryInsightResponse {

    private String category;
    private Double amount;
    private Double percentage;

    public CategoryInsightResponse() {
    }

    public CategoryInsightResponse(String category, Double amount, Double percentage) {
        this.category = category;
        this.amount = amount;
        this.percentage = percentage;
    }

    public String getCategory() {
        return category;
    }

    public Double getAmount() {
        return amount;
    }

    public Double getPercentage() {
        return percentage;
    }
}