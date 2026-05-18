package com.smartspend.backend.dto;

import com.smartspend.backend.entity.Expense;
import com.smartspend.backend.entity.Subscription;

import java.util.List;

public class MlWasteRequest {

    private List<Expense> expenses;
    private List<Subscription> subscriptions;

    public MlWasteRequest() {
    }

    public MlWasteRequest(List<Expense> expenses, List<Subscription> subscriptions) {
        this.expenses = expenses;
        this.subscriptions = subscriptions;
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
}
