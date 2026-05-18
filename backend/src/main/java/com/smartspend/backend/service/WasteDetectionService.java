package com.smartspend.backend.service;

import com.smartspend.backend.dto.MlWasteRequest;
import com.smartspend.backend.dto.WasteAlertResponse;
import com.smartspend.backend.entity.Expense;
import com.smartspend.backend.entity.Subscription;
import com.smartspend.backend.repository.ExpenseRepository;
import com.smartspend.backend.repository.SubscriptionRepository;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.List;

@Service
public class WasteDetectionService {

    private final ExpenseRepository expenseRepository;
    private final SubscriptionRepository subscriptionRepository;
    private final RestTemplate restTemplate;

    public WasteDetectionService(
            ExpenseRepository expenseRepository,
            SubscriptionRepository subscriptionRepository,
            RestTemplate restTemplate) {
        this.expenseRepository = expenseRepository;
        this.subscriptionRepository = subscriptionRepository;
        this.restTemplate = restTemplate;
    }

    public List<WasteAlertResponse> getWasteAlerts(Long userId) {

        List<Expense> expenses = expenseRepository.findByUserId(userId);
        List<Subscription> subscriptions = subscriptionRepository.findByUserId(userId);

        MlWasteRequest requestBody = new MlWasteRequest(expenses, subscriptions);

        String flaskUrl = "http://localhost:5000/ml/analyze-waste";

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