package com.smartspend.backend.dto;

import java.time.LocalDate;

public class SubscriptionRequest {

    private String subscriptionName;
    private Double cost;
    private String billingCycle;
    private LocalDate renewalDate;
    private String category;
    private Long userId;

    public SubscriptionRequest() {
    }

    public String getSubscriptionName() {
        return subscriptionName;
    }

    public Double getCost() {
        return cost;
    }

    public String getBillingCycle() {
        return billingCycle;
    }

    public LocalDate getRenewalDate() {
        return renewalDate;
    }

    public String getCategory() {
        return category;
    }

    public Long getUserId() {
        return userId;
    }

    public void setSubscriptionName(String subscriptionName) {
        this.subscriptionName = subscriptionName;
    }

    public void setCost(Double cost) {
        this.cost = cost;
    }

    public void setBillingCycle(String billingCycle) {
        this.billingCycle = billingCycle;
    }

    public void setRenewalDate(LocalDate renewalDate) {
        this.renewalDate = renewalDate;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }
}
