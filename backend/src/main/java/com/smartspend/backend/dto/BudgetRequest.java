package com.smartspend.backend.dto;

public class BudgetRequest {

    private Double monthlyLimit;
    private String month;
    private Integer year;
    private Long userId;

    public BudgetRequest() {
    }

    public Double getMonthlyLimit() {
        return monthlyLimit;
    }

    public String getMonth() {
        return month;
    }

    public Integer getYear() {
        return year;
    }

    public Long getUserId() {
        return userId;
    }

    public void setMonthlyLimit(Double monthlyLimit) {
        this.monthlyLimit = monthlyLimit;
    }

    public void setMonth(String month) {
        this.month = month;
    }

    public void setYear(Integer year) {
        this.year = year;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }
}
