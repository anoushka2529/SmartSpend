package com.smartspend.backend.service;

import com.smartspend.backend.dto.MlWasteRequest;
import com.smartspend.backend.dto.WasteAlertResponse;
import com.smartspend.backend.entity.Budget;
import com.smartspend.backend.entity.Expense;
import com.smartspend.backend.entity.Subscription;
import com.smartspend.backend.repository.BudgetRepository;
import com.smartspend.backend.repository.ExpenseRepository;
import com.smartspend.backend.repository.SubscriptionRepository;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class WasteDetectionService {

        private final ExpenseRepository expenseRepository;
        private final SubscriptionRepository subscriptionRepository;
        private final BudgetRepository budgetRepository;
        private final RestTemplate restTemplate;

        public WasteDetectionService(
                        ExpenseRepository expenseRepository,
                        SubscriptionRepository subscriptionRepository,
                        BudgetRepository budgetRepository,
                        RestTemplate restTemplate) {
                this.expenseRepository = expenseRepository;
                this.subscriptionRepository = subscriptionRepository;
                this.budgetRepository = budgetRepository;
                this.restTemplate = restTemplate;
        }

        public List<WasteAlertResponse> getWasteAlerts(Long userId) {

                List<Expense> expenses = expenseRepository.findByUserId(userId);
                List<Subscription> subscriptions = subscriptionRepository.findByUserId(userId);

                LocalDate today = LocalDate.now();
                String currentMonth = today.getMonth().name();
                Integer currentYear = today.getYear();

                Optional<Budget> budgetOptional = budgetRepository
                                .findByUserIdAndMonthAndYear(userId, currentMonth, currentYear);

                Double monthlyBudget = budgetOptional
                                .map(Budget::getMonthlyLimit)
                                .orElse(0.0);

                MlWasteRequest requestBody = new MlWasteRequest(
                                expenses,
                                subscriptions,
                                monthlyBudget);

                String flaskUrl = "http://ml-service:5000/ml/analyze-waste";

                try {
                        HttpHeaders headers = new HttpHeaders();
                        headers.setContentType(MediaType.APPLICATION_JSON);

                        HttpEntity<MlWasteRequest> requestEntity = new HttpEntity<>(requestBody, headers);

                        ResponseEntity<List<WasteAlertResponse>> response = restTemplate.exchange(
                                        flaskUrl,
                                        HttpMethod.POST,
                                        requestEntity,
                                        new ParameterizedTypeReference<List<WasteAlertResponse>>() {
                                        });

                        return response.getBody();

                } catch (Exception e) {
                        List<WasteAlertResponse> fallbackAlerts = new ArrayList<>();

                        fallbackAlerts.add(new WasteAlertResponse(
                                        "ML Service Unavailable",
                                        "Unable to connect to Flask ML service. Please make sure it is running.",
                                        "Medium"));

                        return fallbackAlerts;
                }
        }
}