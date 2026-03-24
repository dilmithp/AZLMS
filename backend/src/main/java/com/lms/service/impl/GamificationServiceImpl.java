package com.lms.service.impl;

import com.lms.entity.Level;
import com.lms.entity.User;
import com.lms.entity.XPTransaction;
import com.lms.entity.enums.XPSourceType;
import com.lms.repository.UserRepository;
import com.lms.service.GamificationService;
import com.lms.service.BadgeEvaluationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class GamificationServiceImpl implements GamificationService {

    private final UserRepository userRepository;
    private final BadgeEvaluationService badgeEvaluationService;
    private final SimpMessagingTemplate messagingTemplate;

    @Override
    @Transactional
    public void awardXP(UUID userId, XPSourceType sourceType, String sourceId, int baseAmount) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        XPTransaction transaction = XPTransaction.builder()
                .user(user)
                .amount(baseAmount)
                .sourceType(sourceType)
                .sourceId(sourceId)
                .build();
        
        // In reality, save transaction to repo: xpTransactionRepository.save(transaction);
        
        user.setTotalXp(user.getTotalXp() + baseAmount);
        userRepository.save(user);

        checkLevelUp(userId);
        badgeEvaluationService.evaluateBadges(userId);
        
        messagingTemplate.convertAndSend("/topic/user/" + userId + "/notifications", 
                "You earned " + baseAmount + " XP for " + sourceType.name() + "!");
    }

    @Override
    @Transactional
    public void checkLevelUp(UUID userId) {
        User user = userRepository.findById(userId).orElseThrow();
        long currentXp = user.getTotalXp();
        
        // Retrieve level thresholds from repository and determine new level
        // if user.getCurrentLevel() < newLevel => user.setCurrentLevel(newLevel)
        // trigger fireworks on websocket
    }
}
