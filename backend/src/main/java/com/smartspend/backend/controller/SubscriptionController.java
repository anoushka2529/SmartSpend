package com.smartspend.backend.controller;

import com.smartspend.backend.dto.SubscriptionRequest;
import com.smartspend.backend.entity.Subscription;
import com.smartspend.backend.service.SubscriptionService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/subscriptions")
@CrossOrigin(origins = "*")
public class SubscriptionController {

    private final SubscriptionService subscriptionService;

    public SubscriptionController(SubscriptionService subscriptionService) {
        this.subscriptionService = subscriptionService;
    }

    @PostMapping("/add")
    public String addSubscription(@RequestBody SubscriptionRequest request) {
        return subscriptionService.addSubscription(request);
    }

    @GetMapping("/user/{userId}")
    public List<Subscription> getSubscriptionsByUser(@PathVariable Long userId) {
        return subscriptionService.getSubscriptionsByUser(userId);
    }
}
