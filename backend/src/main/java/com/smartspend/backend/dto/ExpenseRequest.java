package com.smartspend.backend.dto;

import java.time.LocalDate;

public class ExpenseRequest {

    private Double amount;
    private String category;
    private LocalDate expenseDate;
    private String paymentMethod;
    private String notes;
    private Long userId;

    public ExpenseRequest() {
    }

    public Double getAmount() {
        return amount;
    }

    public String getCategory() {
        return category;
    }

    public LocalDate getExpenseDate() {
        return expenseDate;
    }

    public String getPaymentMethod() {
        return paymentMethod;
    }

    public String getNotes() {
        return notes;
    }

    public Long getUserId() {
        return userId;
    }

    public void setAmount(Double amount) {
        this.amount = amount;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public void setExpenseDate(LocalDate expenseDate) {
        this.expenseDate = expenseDate;
    }

    public void setPaymentMethod(String paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }
}
