package com.smartspend.backend.dto;

import com.smartspend.backend.entity.Expense;
import com.smartspend.backend.entity.Subscription;

import java.util.List;

public class MlWasteRequest {

    private List<Expense> expenses;
    private List<Subscription> subscriptions;
    private Double monthlyBudget;

    public MlWasteRequest() {
    }

    public MlWasteRequest(List<Expense> expenses, List<Subscription> subscriptions, Double monthlyBudget) {
        this.expenses = expenses;
        this.subscriptions = subscriptions;
        this.monthlyBudget = monthlyBudget;
    }

    public List<Expense> getExpenses() {
        return expenses;
    }

    public List<Subscription> getSubscriptions() {
        return subscriptions;
    }

    public void setExpenses(List<Expense> expenses) {
        this.expenses = expenses;
    }

    public void setSubscriptions(List<Subscription> subscriptions) {
        this.subscriptions = subscriptions;
    }

    public Double getMonthlyBudget() {
        return monthlyBudget;
    }

    public void setMonthlyBudget(Double monthlyBudget) {
        this.monthlyBudget = monthlyBudget;
    }
}
