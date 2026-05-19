package com.smartspend.backend.service;

import com.smartspend.backend.dto.ExpenseRequest;
import com.smartspend.backend.entity.Expense;
import com.smartspend.backend.entity.User;
import com.smartspend.backend.repository.ExpenseRepository;
import com.smartspend.backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ExpenseService {

    private final ExpenseRepository expenseRepository;
    private final UserRepository userRepository;

    public ExpenseService(
            ExpenseRepository expenseRepository,
            UserRepository userRepository) {
        this.expenseRepository = expenseRepository;
        this.userRepository = userRepository;
    }

    public String deleteExpense(Long expenseId) {
        Expense expense = expenseRepository.findById(expenseId).orElse(null);

        if (expense == null) {
            return "Expense not found";
        }

        expenseRepository.delete(expense);
        return "Expense deleted successfully";
    }

    public String updateExpense(Long expenseId, ExpenseRequest request) {

        Expense expense = expenseRepository.findById(expenseId)
                .orElse(null);

        if (expense == null) {
            return "Expense not found";
        }

        expense.setAmount(request.getAmount());
        expense.setCategory(request.getCategory());
        expense.setExpenseDate(request.getExpenseDate());
        expense.setPaymentMethod(request.getPaymentMethod());
        expense.setNotes(request.getNotes());

        expenseRepository.save(expense);

        return "Expense updated successfully";
    }

    public String addExpense(ExpenseRequest request) {

        User user = userRepository.findById(request.getUserId())
                .orElse(null);

        if (user == null) {
            return "User not found";
        }

        Expense expense = new Expense(
                request.getAmount(),
                request.getCategory(),
                request.getExpenseDate(),
                request.getPaymentMethod(),
                request.getNotes(),
                user);

        expenseRepository.save(expense);

        return "Expense added successfully";
    }

    public List<Expense> getExpensesByUser(Long userId) {
        return expenseRepository.findByUserId(userId);
    }
}
