package com.smartspend.backend.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "subscriptions")
public class Subscription {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String subscriptionName;

    private Double cost;

    private String billingCycle;

    private LocalDate renewalDate;

    private String category;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    public Subscription() {
    }

    public Subscription(
            String subscriptionName,
            Double cost,
            String billingCycle,
            LocalDate renewalDate,
            String category,
            User user) {
        this.subscriptionName = subscriptionName;
        this.cost = cost;
        this.billingCycle = billingCycle;
        this.renewalDate = renewalDate;
        this.category = category;
        this.user = user;
    }

    public Long getId() {
        return id;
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

    public User getUser() {
        return user;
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

    public void setUser(User user) {
        this.user = user;
    }
}