package com.smartspend.backend.service;

import com.smartspend.backend.dto.CategoryExpenseResponse;
import com.smartspend.backend.dto.ChartDataResponse;
import com.smartspend.backend.dto.DashboardSummaryResponse;
import com.smartspend.backend.dto.WasteAlertResponse;
import com.smartspend.backend.entity.Budget;
import com.smartspend.backend.entity.Expense;
import com.smartspend.backend.entity.Subscription;
import com.smartspend.backend.repository.BudgetRepository;
import com.smartspend.backend.repository.ExpenseRepository;
import com.smartspend.backend.repository.SubscriptionRepository;

import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.Month;
import java.util.*;

@Service
public class DashboardService {

        private final ExpenseRepository expenseRepository;
        private final SubscriptionRepository subscriptionRepository;
        private final BudgetRepository budgetRepository;
        private final WasteDetectionService wasteDetectionService;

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

                LocalDate today = LocalDate.now();

                String currentMonth = today.getMonth().name();
                Integer currentYear = today.getYear();

                Double totalExpensesTillNow = expenses.stream()
                                .mapToDouble(Expense::getAmount)
                                .sum();

                Double currentMonthExpenses = expenses.stream()
                                .filter(expense -> expense.getExpenseDate().getMonth() == today.getMonth()
                                                &&
                                                expense.getExpenseDate().getYear() == currentYear)
                                .mapToDouble(Expense::getAmount)
                                .sum();

                Double currentMonthSubscriptions = subscriptions.stream()
                                .mapToDouble(Subscription::getCost)
                                .sum();

                Optional<Budget> budgetOptional = budgetRepository.findByUserIdAndMonthAndYear(
                                userId,
                                currentMonth,
                                currentYear);

                Double currentMonthBudget = budgetOptional
                                .map(Budget::getMonthlyLimit)
                                .orElse(0.0);

                List<WasteAlertResponse> alerts = wasteDetectionService.getWasteAlerts(userId);

                Integer currentMonthWasteAlertCount = alerts.size();

                return new DashboardSummaryResponse(
                                totalExpensesTillNow,
                                currentMonthExpenses,
                                currentMonthBudget,
                                currentMonthWasteAlertCount,
                                currentMonthSubscriptions);
        }

        public List<Expense> getRecentExpenses(Long userId) {

                return expenseRepository
                                .findTop5ByUserIdOrderByExpenseDateDesc(userId);
        }

        public List<Subscription> getUpcomingRenewals(Long userId) {

                LocalDate today = LocalDate.now();

                return subscriptionRepository
                                .findTop5ByUserIdAndRenewalDateGreaterThanEqualOrderByRenewalDateAsc(
                                                userId,
                                                today);
        }

        public List<CategoryExpenseResponse> getCategoryWiseExpenses(Long userId) {

                List<Expense> expenses = expenseRepository.findByUserId(userId);

                Map<String, Double> categoryTotals = new HashMap<>();

                for (Expense expense : expenses) {

                        categoryTotals.put(
                                        expense.getCategory(),
                                        categoryTotals.getOrDefault(
                                                        expense.getCategory(),
                                                        0.0) + expense.getAmount());
                }

                List<CategoryExpenseResponse> response = new ArrayList<>();

                for (String category : categoryTotals.keySet()) {

                        response.add(
                                        new CategoryExpenseResponse(
                                                        category,
                                                        categoryTotals.get(category)));
                }

                return response;
        }

        public List<ChartDataResponse> getMonthlyExpenseChart(Long userId) {

                List<Expense> expenses = expenseRepository.findByUserId(userId);

                LocalDate today = LocalDate.now();

                Map<String, Double> weeklyTotals = new LinkedHashMap<>();

                weeklyTotals.put("Week 1", 0.0);
                weeklyTotals.put("Week 2", 0.0);
                weeklyTotals.put("Week 3", 0.0);
                weeklyTotals.put("Week 4", 0.0);

                for (Expense expense : expenses) {

                        LocalDate date = expense.getExpenseDate();

                        if (date.getMonth() == today.getMonth()
                                        &&
                                        date.getYear() == today.getYear()) {

                                int day = date.getDayOfMonth();

                                if (day <= 7)
                                        weeklyTotals.put(
                                                        "Week 1",
                                                        weeklyTotals.get("Week 1") + expense.getAmount());

                                else if (day <= 14)
                                        weeklyTotals.put(
                                                        "Week 2",
                                                        weeklyTotals.get("Week 2") + expense.getAmount());

                                else if (day <= 21)
                                        weeklyTotals.put(
                                                        "Week 3",
                                                        weeklyTotals.get("Week 3") + expense.getAmount());

                                else
                                        weeklyTotals.put(
                                                        "Week 4",
                                                        weeklyTotals.get("Week 4") + expense.getAmount());
                        }
                }

                List<ChartDataResponse> response = new ArrayList<>();

                for (String week : weeklyTotals.keySet()) {

                        response.add(
                                        new ChartDataResponse(
                                                        week,
                                                        weeklyTotals.get(week)));
                }

                return response;
        }

        public List<ChartDataResponse> getSixMonthExpenseChart(Long userId) {

                List<Expense> expenses = expenseRepository.findByUserId(userId);

                LocalDate today = LocalDate.now();

                Map<String, Double> monthlyTotals = new LinkedHashMap<>();

                for (int i = 5; i >= 0; i--) {

                        LocalDate date = today.minusMonths(i);

                        monthlyTotals.put(
                                        date.getMonth().name().substring(0, 3),
                                        0.0);
                }

                for (Expense expense : expenses) {

                        LocalDate date = expense.getExpenseDate();

                        for (int i = 5; i >= 0; i--) {

                                LocalDate monthDate = today.minusMonths(i);

                                if (date.getMonth() == monthDate.getMonth()
                                                &&
                                                date.getYear() == monthDate.getYear()) {

                                        String label = monthDate.getMonth()
                                                        .name()
                                                        .substring(0, 3);

                                        monthlyTotals.put(
                                                        label,
                                                        monthlyTotals.get(label)
                                                                        + expense.getAmount());
                                }
                        }
                }

                List<ChartDataResponse> response = new ArrayList<>();

                for (String month : monthlyTotals.keySet()) {

                        response.add(
                                        new ChartDataResponse(
                                                        month,
                                                        monthlyTotals.get(month)));
                }

                return response;
        }

        public List<ChartDataResponse> getYearlyExpenseChart(Long userId) {

                List<Expense> expenses = expenseRepository.findByUserId(userId);

                Integer currentYear = LocalDate.now().getYear();

                Map<String, Double> totals = new LinkedHashMap<>();

                for (Month month : Month.values()) {

                        totals.put(
                                        month.name().substring(0, 3),
                                        0.0);
                }

                for (Expense expense : expenses) {

                        if (expense.getExpenseDate().getYear() == currentYear) {

                                String label = expense.getExpenseDate()
                                                .getMonth()
                                                .name()
                                                .substring(0, 3);

                                totals.put(
                                                label,
                                                totals.get(label)
                                                                + expense.getAmount());
                        }
                }

                List<ChartDataResponse> response = new ArrayList<>();

                for (String month : totals.keySet()) {

                        response.add(
                                        new ChartDataResponse(
                                                        month,
                                                        totals.get(month)));
                }

                return response;
        }
}