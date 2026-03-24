package com.lms.repository;

import com.lms.entity.Leaderboard;
import com.lms.entity.enums.LeaderboardPeriod;
import com.lms.entity.enums.LeaderboardScopeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface LeaderboardRepository extends JpaRepository<Leaderboard, Long> {
    Optional<Leaderboard> findByScopeTypeAndScopeIdAndPeriodAndUser_UserId(LeaderboardScopeType scopeType, String scopeId, LeaderboardPeriod period, UUID userId);
}
