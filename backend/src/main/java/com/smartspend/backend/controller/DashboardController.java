package com.smartspend.backend.controller;

import com.smartspend.backend.dto.DashboardSummaryResponse;
import com.smartspend.backend.service.DashboardService;
import org.springframework.web.bind.annotation.*;
import com.smartspend.backend.dto.CategoryExpenseResponse;
import com.smartspend.backend.entity.Expense;
import com.smartspend.backend.entity.Subscription;
import com.smartspend.backend.dto.ChartDataResponse;
import java.util.List;

@RestController
@RequestMapping("/dashboard")
@CrossOrigin(origins = "*")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/recent-expenses/{userId}")
    public List<Expense> getRecentExpenses(@PathVariable Long userId) {
        return dashboardService.getRecentExpenses(userId);
    }

    @GetMapping("/summary/{userId}")
    public DashboardSummaryResponse getDashboardSummary(@PathVariable Long userId) {
        return dashboardService.getDashboardSummary(userId);
    }

    @GetMapping("/category-expenses/{userId}")
    public List<CategoryExpenseResponse> getCategoryWiseExpenses(@PathVariable Long userId) {
        return dashboardService.getCategoryWiseExpenses(userId);
    }

    @GetMapping("/upcoming-renewals/{userId}")
    public List<Subscription> getUpcomingRenewals(@PathVariable Long userId) {
        return dashboardService.getUpcomingRenewals(userId);
    }

    @GetMapping("/chart/month/{userId}")
    public List<ChartDataResponse> getMonthlyExpenseChart(@PathVariable Long userId) {
        return dashboardService.getMonthlyExpenseChart(userId);
    }

    @GetMapping("/chart/six-months/{userId}")
    public List<ChartDataResponse> getSixMonthExpenseChart(@PathVariable Long userId) {
        return dashboardService.getSixMonthExpenseChart(userId);
    }

    @GetMapping("/chart/year/{userId}")
    public List<ChartDataResponse> getYearlyExpenseChart(@PathVariable Long userId) {
        return dashboardService.getYearlyExpenseChart(userId);
    }
}
