package com.smartspend.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "budgets")
public class Budget {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Double monthlyLimit;

    private String month;

    private Integer year;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    public Budget() {
    }

    public Budget(Double monthlyLimit, String month, Integer year, User user) {
        this.monthlyLimit = monthlyLimit;
        this.month = month;
        this.year = year;
        this.user = user;
    }

    public Long getId() {
        return id;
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

    public User getUser() {
        return user;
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

    public void setUser(User user) {
        this.user = user;
    }
}
