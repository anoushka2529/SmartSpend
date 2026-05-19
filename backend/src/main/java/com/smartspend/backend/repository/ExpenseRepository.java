package com.smartspend.backend.repository;

import com.smartspend.backend.entity.Expense;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {

    List<Expense> findByUserId(Long userId);

    List<Expense> findTop5ByUserIdOrderByExpenseDateDesc(Long userId);
}
