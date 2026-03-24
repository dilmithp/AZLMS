package com.lms.service;

import com.lms.entity.enums.XPSourceType;
import java.util.UUID;

public interface GamificationService {
    void awardXP(UUID userId, XPSourceType sourceType, String sourceId, int baseAmount);
    void checkLevelUp(UUID userId);
}
