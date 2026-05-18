package com.smartspend.backend.service;

import com.smartspend.backend.dto.DashboardSummaryResponse;
import com.smartspend.backend.entity.Budget;
import com.smartspend.backend.entity.Expense;
import com.smartspend.backend.entity.Subscription;
import com.smartspend.backend.repository.BudgetRepository;
import com.smartspend.backend.repository.ExpenseRepository;
import com.smartspend.backend.repository.SubscriptionRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class DashboardService {

    private final ExpenseRepository expenseRepository;
    private final SubscriptionRepository subscriptionRepository;
    private final BudgetRepository budgetRepository;

    public DashboardService(
            ExpenseRepository expenseRepository,
            SubscriptionRepository subscriptionRepository,
            BudgetRepository budgetRepository) {
        this.expenseRepository = expenseRepository;
        this.subscriptionRepository = subscriptionRepository;
        this.budgetRepository = budgetRepository;
    }

    public DashboardSummaryResponse getDashboardSummary(Long userId) {

        List<Expense> expenses = expenseRepository.findByUserId(userId);
        List<Subscription> subscriptions = subscriptionRepository.findByUserId(userId);

        Double totalExpenses = expenses.stream()
                .mapToDouble(Expense::getAmount)
                .sum();

        Double totalSubscriptionCost = subscriptions.stream()
                .mapToDouble(Subscription::getCost)
                .sum();

        LocalDate today = LocalDate.now();
        String currentMonth = today.getMonth().name();
        Integer currentYear = today.getYear();

        Optional<Budget> budgetOptional = budgetRepository
                .findByUserIdAndMonthAndYear(userId, currentMonth, currentYear);

        Double monthlyBudget = budgetOptional
                .map(Budget::getMonthlyLimit)
                .orElse(0.0);

        Double remainingBudget = monthlyBudget - totalExpenses;

        Integer wasteAlertCount = 0;

        return new DashboardSummaryResponse(
                totalExpenses,
                totalSubscriptionCost,
                monthlyBudget,
                remainingBudget,
                wasteAlertCount);
    }
}
