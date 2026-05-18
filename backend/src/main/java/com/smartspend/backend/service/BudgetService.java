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

    public String setBudget(BudgetRequest request) {

        User user = userRepository.findById(request.getUserId()).orElse(null);

        if (user == null) {
            return "User not found";
        }

        Optional<Budget> existingBudget = budgetRepository
                .findByUserIdAndMonthAndYear(
                        request.getUserId(),
                        request.getMonth(),
                        request.getYear());

        if (existingBudget.isPresent()) {
            Budget budget = existingBudget.get();
            budget.setMonthlyLimit(request.getMonthlyLimit());
            budgetRepository.save(budget);
            return "Budget updated successfully";
        }

        Budget budget = new Budget(
                request.getMonthlyLimit(),
                request.getMonth(),
                request.getYear(),
                user);

        budgetRepository.save(budget);

        return "Budget set successfully";
    }

    public List<Budget> getBudgetsByUser(Long userId) {
        return budgetRepository.findByUserId(userId);
    }
}