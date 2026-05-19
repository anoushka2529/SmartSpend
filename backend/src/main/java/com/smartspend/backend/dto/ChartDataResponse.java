package com.smartspend.backend.dto;

public class ChartDataResponse {

    private String label;
    private Double amount;

    public ChartDataResponse() {
    }

    public ChartDataResponse(String label, Double amount) {
        this.label = label;
        this.amount = amount;
    }

    public String getLabel() {
        return label;
    }

    public Double getAmount() {
        return amount;
    }
}
