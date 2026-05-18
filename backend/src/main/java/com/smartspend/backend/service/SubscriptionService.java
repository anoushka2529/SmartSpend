package com.smartspend.backend.service;

import com.smartspend.backend.dto.SubscriptionRequest;
import com.smartspend.backend.entity.Subscription;
import com.smartspend.backend.entity.User;
import com.smartspend.backend.repository.SubscriptionRepository;
import com.smartspend.backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SubscriptionService {

    private final SubscriptionRepository subscriptionRepository;
    private final UserRepository userRepository;

    public SubscriptionService(
            SubscriptionRepository subscriptionRepository,
            UserRepository userRepository) {
        this.subscriptionRepository = subscriptionRepository;
        this.userRepository = userRepository;
    }

    public String deleteSubscription(Long subscriptionId) {
        Subscription subscription = subscriptionRepository.findById(subscriptionId).orElse(null);

        if (subscription == null) {
            return "Subscription not found";
        }

        subscriptionRepository.delete(subscription);
        return "Subscription deleted successfully";
    }

    public String updateSubscription(Long subscriptionId, SubscriptionRequest request) {

        Subscription subscription = subscriptionRepository.findById(subscriptionId)
                .orElse(null);

        if (subscription == null) {
            return "Subscription not found";
        }

        subscription.setSubscriptionName(request.getSubscriptionName());
        subscription.setCost(request.getCost());
        subscription.setBillingCycle(request.getBillingCycle());
        subscription.setRenewalDate(request.getRenewalDate());
        subscription.setCategory(request.getCategory());

        subscriptionRepository.save(subscription);

        return "Subscription updated successfully";
    }

    public String addSubscription(SubscriptionRequest request) {

        User user = userRepository.findById(request.getUserId())
                .orElse(null);

        if (user == null) {
            return "User not found";
        }

        Subscription subscription = new Subscription(
                request.getSubscriptionName(),
                request.getCost(),
                request.getBillingCycle(),
                request.getRenewalDate(),
                request.getCategory(),
                user);

        subscriptionRepository.save(subscription);

        return "Subscription added successfully";
    }

    public List<Subscription> getSubscriptionsByUser(Long userId) {
        return subscriptionRepository.findByUserId(userId);
    }
}
