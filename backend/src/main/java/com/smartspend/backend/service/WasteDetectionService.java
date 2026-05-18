package com.smartspend.backend.service;

import com.smartspend.backend.dto.WasteAlertResponse;
import com.smartspend.backend.entity.Subscription;
import com.smartspend.backend.repository.SubscriptionRepository;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class WasteDetectionService {

    private final SubscriptionRepository subscriptionRepository;

    public WasteDetectionService(SubscriptionRepository subscriptionRepository) {
        this.subscriptionRepository = subscriptionRepository;
    }

    public List<WasteAlertResponse> getWasteAlerts(Long userId) {

        List<Subscription> subscriptions = subscriptionRepository.findByUserId(userId);
        List<WasteAlertResponse> alerts = new ArrayList<>();

        Map<String, Integer> subscriptionCount = new HashMap<>();

        for (Subscription subscription : subscriptions) {
            String name = subscription.getSubscriptionName().toLowerCase();

            subscriptionCount.put(name, subscriptionCount.getOrDefault(name, 0) + 1);
        }

        for (String name : subscriptionCount.keySet()) {
            if (subscriptionCount.get(name) > 1) {
                alerts.add(new WasteAlertResponse(
                        "Duplicate Subscription",
                        "You have multiple active subscriptions for " + name,
                        "High"));
            }
        }

        for (Subscription subscription : subscriptions) {
            if (subscription.getCost() > 1000) {
                alerts.add(new WasteAlertResponse(
                        "High Recurring Expense",
                        subscription.getSubscriptionName() + " costs ₹" + subscription.getCost() + " per cycle.",
                        "Medium"));
            }
        }

        return alerts;
    }
}
