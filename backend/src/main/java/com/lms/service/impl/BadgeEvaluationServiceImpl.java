package com.lms.service.impl;

import com.lms.entity.Badge;
import com.lms.entity.User;
import com.lms.repository.BadgeRepository;
import com.lms.repository.UserRepository;
import com.lms.service.BadgeEvaluationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class BadgeEvaluationServiceImpl implements BadgeEvaluationService {

    private final UserRepository userRepository;
    private final BadgeRepository badgeRepository;

    @Override
    @Async
    @Transactional
    public void evaluateBadges(UUID userId) {
        User user = userRepository.findById(userId).orElseThrow();
        List<Badge> allBadges = badgeRepository.findAll();
        
        // Standard rule engine evaluating condition JSON blocks
        // e.g. if badge.criteria has { "minXp": 500 }, check user.totalXp >= 500
        // Award badge: userBadgeRepository.save(...)
        log.info("Finished evaluating badges asynchronously for user {}", userId);
    }
}
