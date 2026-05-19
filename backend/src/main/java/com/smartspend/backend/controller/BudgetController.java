package com.smartspend.backend.controller;

import com.smartspend.backend.dto.BudgetRequest;
import com.smartspend.backend.entity.Budget;
import com.smartspend.backend.service.BudgetService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/budgets")
@CrossOrigin(origins = "*")
public class BudgetController {

    private final BudgetService budgetService;

    public BudgetController(BudgetService budgetService) {
        this.budgetService = budgetService;
    }

    @PostMapping("/set")
    public String setBudget(@RequestBody BudgetRequest request) {
        return budgetService.setBudget(request);
    }

    @GetMapping("/user/{userId}")
    public List<Budget> getBudgetsByUser(@PathVariable Long userId) {
        return budgetService.getBudgetsByUser(userId);
    }

    @DeleteMapping("/delete/{budgetId}")
    public String deleteBudget(@PathVariable Long budgetId) {
        return budgetService.deleteBudget(budgetId);
    }
}
