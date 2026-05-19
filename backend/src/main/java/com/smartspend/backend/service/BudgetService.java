package com.smartspend.backend.service;

import com.smartspend.backend.dto.BudgetRequest;
import com.smartspend.backend.entity.Budget;
import com.smartspend.backend.entity.User;
import com.smartspend.backend.repository.BudgetRepository;
import com.smartspend.backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class BudgetService {

    private final BudgetRepository budgetRepository;
    private final UserRepository userRepository;

    public BudgetService(BudgetRepository budgetRepository, UserRepository userRepository) {
        this.budgetRepository = budgetRepository;
        this.userRepository = userRepository;
    }
    public String deleteBudget(Long budgetId) {

    Budget budget = budgetRepository.findById(budgetId)
            .orElse(null);

    if (budget == null) {
        return "Budget not found";
    }

    budgetRepository.delete(budget);

    return "Budget deleted successfully";
}
    

    public String setBudget(BudgetRequest request) {

        User user = userRepository.findById(request.getUserId()).orElse(null);

        if (user == null) {
            return "User not found";
        }

        String normalizedMonth = request.getMonth().trim().toUpperCase();

        Optional<Budget> existingBudget = budgetRepository
                .findByUserIdAndMonthAndYear(
                        request.getUserId(),
                        normalizedMonth,
                        request.getYear());

        if (existingBudget.isPresent()) {
            Budget budget = existingBudget.get();
            budget.setMonthlyLimit(request.getMonthlyLimit());
            budgetRepository.save(budget);
            return "Budget updated successfully";
        }

        Budget budget = new Budget(
                request.getMonthlyLimit(),
                normalizedMonth,
                request.getYear(),
                user);

        budgetRepository.save(budget);

        return "Budget set successfully";
    }

    public List<Budget> getBudgetsByUser(Long userId) {
        return budgetRepository.findByUserId(userId);
    }
}