package com.smartspend.backend.repository;

import com.smartspend.backend.entity.Subscription;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface SubscriptionRepository extends JpaRepository<Subscription, Long> {

    List<Subscription> findByUserId(Long userId);

    List<Subscription> findTop5ByUserIdAndRenewalDateGreaterThanEqualOrderByRenewalDateAsc(
            Long userId,
            LocalDate today);
}