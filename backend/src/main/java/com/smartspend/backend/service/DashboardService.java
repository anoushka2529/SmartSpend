package com.smartspend.backend.service;

import com.smartspend.backend.dto.DashboardSummaryResponse;
import com.smartspend.backend.dto.WasteAlertResponse;
import com.smartspend.backend.entity.Budget;
import com.smartspend.backend.entity.Expense;
import com.smartspend.backend.entity.Subscription;
import com.smartspend.backend.repository.BudgetRepository;
import com.smartspend.backend.repository.ExpenseRepository;
import com.smartspend.backend.repository.SubscriptionRepository;
import org.springframework.stereotype.Service;
import com.smartspend.backend.dto.CategoryExpenseResponse;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Map;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class DashboardService {

        private final ExpenseRepository expenseRepository;
        private final SubscriptionRepository subscriptionRepository;
        private final BudgetRepository budgetRepository;
        private final WasteDetectionService wasteDetectionService;

        public List<Expense> getRecentExpenses(Long userId) {
                return expenseRepository.findTop5ByUserIdOrderByExpenseDateDesc(userId);
        }

        public List<Subscription> getUpcomingRenewals(Long userId) {
    LocalDate today = LocalDate.now();

    return subscriptionRepository
            .findTop5ByUserIdAndRenewalDateGreaterThanEqualOrderByRenewalDateAsc(
                    userId,
                    today
            );
}

        public List<CategoryExpenseResponse> getCategoryWiseExpenses(Long userId) {

                List<Expense> expenses = expenseRepository.findByUserId(userId);

                Map<String, Double> categoryTotals = new HashMap<>();

                for (Expense expense : expenses) {
                        String category = expense.getCategory();

                        categoryTotals.put(
                                        category,
                                        categoryTotals.getOrDefault(category, 0.0) + expense.getAmount());
                }

                List<CategoryExpenseResponse> response = new ArrayList<>();

                for (String category : categoryTotals.keySet()) {
                        response.add(new CategoryExpenseResponse(
                                        category,
                                        categoryTotals.get(category)));
                }

                return response;
        }

        public DashboardService(
                        ExpenseRepository expenseRepository,
                        SubscriptionRepository subscriptionRepository,
                        BudgetRepository budgetRepository,
                        WasteDetectionService wasteDetectionService) {
                this.expenseRepository = expenseRepository;
                this.subscriptionRepository = subscriptionRepository;
                this.budgetRepository = budgetRepository;
                this.wasteDetectionService = wasteDetectionService;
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

                List<WasteAlertResponse> alerts = wasteDetectionService.getWasteAlerts(userId);
                Integer wasteAlertCount = alerts.size();

                return new DashboardSummaryResponse(
                                totalExpenses,
                                totalSubscriptionCost,
                                monthlyBudget,
                                remainingBudget,
                                wasteAlertCount);
        }
}